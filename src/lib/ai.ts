import Anthropic from "@anthropic-ai/sdk";
import {
  buildInsightsPrompt,
  buildPostPrompt,
  fallbackPost,
  buildSystemPrompt,
  buildUserPrompt,
  extractReply,
  parseInsights,
  type Insights,
  type ReplySettings,
  type ReviewInput,
} from "./prompt";
import { fallbackReply } from "./reply-engine";

let client: Anthropic | null = null;
let clientKey = "";

export function aiConfigured(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY);
}

/** Modèle utilisé pour les réponses aux avis : le plus fin par défaut, réglable par variable d'environnement. */
export function replyModel(): string {
  return process.env.ANTHROPIC_REPLY_MODEL || process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5";
}

export type ReplyResult = { text: string; source: "ai" | "engine" };

/**
 * Rédige un brouillon de réponse avec Claude : le modèle analyse d'abord l'avis (cas, ressenti, détails,
 * pièges), puis écrit la réponse. Sans clé, ou si l'IA ne répond pas, le moteur interne prend le relais :
 * la réponse reste adaptée à l'avis, jamais un modèle figé.
 */
export async function generateReplyDetailed(review: ReviewInput, settings: ReplySettings): Promise<ReplyResult> {
  const engine = (): ReplyResult => ({ text: fallbackReply(review, settings), source: "engine" });
  if (!aiConfigured()) return engine();
  if (!client || clientKey !== process.env.ANTHROPIC_API_KEY) {
    clientKey = process.env.ANTHROPIC_API_KEY as string;
    client = new Anthropic({ apiKey: clientKey });
  }
  try {
    const message = await client.messages.create({
      model: replyModel(),
      max_tokens: 1200,
      system: buildSystemPrompt(settings),
      messages: [{ role: "user", content: buildUserPrompt(review) }],
    });
    const raw = message.content
      .map((block) => (block.type === "text" ? block.text : ""))
      .join("")
      .trim();
    const text = extractReply(raw);
    return text ? { text, source: "ai" } : engine();
  } catch (err) {
    console.error("[ia] réponse :", err instanceof Error ? err.message : err);
    return engine();
  }
}

export async function generateReply(review: ReviewInput, settings: ReplySettings): Promise<string> {
  return (await generateReplyDetailed(review, settings)).text;
}

export async function generateInsights(
  businessName: string,
  reviews: { rating: number; comment: string | null }[],
): Promise<Insights | null> {
  if (!aiConfigured()) return null;
  if (!client || clientKey !== process.env.ANTHROPIC_API_KEY) {
    clientKey = process.env.ANTHROPIC_API_KEY as string;
    client = new Anthropic({ apiKey: clientKey });
  }
  const message = await client.messages.create({
    model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5",
    max_tokens: 900,
    messages: [{ role: "user", content: buildInsightsPrompt(businessName, reviews) }],
  });
  return parseInsights(message.content.map((block) => (block.type === "text" ? block.text : "")).join(""));
}

/** Publication Google (« Nouveautés ») à partir d'une idée du gérant. */
export async function generatePost(
  settings: Pick<ReplySettings, "business_name" | "sector" | "tone">,
  idea: string,
): Promise<string> {
  if (!aiConfigured()) return fallbackPost(idea);
  if (!client || clientKey !== process.env.ANTHROPIC_API_KEY) {
    clientKey = process.env.ANTHROPIC_API_KEY as string;
    client = new Anthropic({ apiKey: clientKey });
  }
  const message = await client.messages.create({
    model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5",
    max_tokens: 400,
    messages: [{ role: "user", content: buildPostPrompt(settings, idea) }],
  });
  const text = message.content.map((b) => (b.type === "text" ? b.text : "")).join("").trim();
  return text || fallbackPost(idea);
}

/** Client mystère : avis franc d'un client qui compare les fiches. Null sans clé d'IA. */
export async function generateMystery(prompt: string): Promise<string | null> {
  if (!aiConfigured()) return null;
  if (!client || clientKey !== process.env.ANTHROPIC_API_KEY) {
    clientKey = process.env.ANTHROPIC_API_KEY as string;
    client = new Anthropic({ apiKey: clientKey });
  }
  const message = await client.messages.create({
    model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5",
    max_tokens: 500,
    messages: [{ role: "user", content: prompt }],
  });
  const text = message.content.map((b) => (b.type === "text" ? b.text : "")).join("").trim();
  return text || null;
}
