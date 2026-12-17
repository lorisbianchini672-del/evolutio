"use server";

import { redirect } from "next/navigation";
import { sendSignup, type SignupInput } from "@/lib/bot";
import { CONTACT_EMAIL, supportWhatsappUrl } from "@/lib/config";

export type SignupState = {
  error?: string;
  fields?: Partial<Record<keyof SignupInput | "consent", string>>;
  fallbackUrl?: string;
  values?: Partial<SignupInput>;
};

const text = (form: FormData, key: string, max = 200) => String(form.get(key) ?? "").replace(/\s+/g, " ").trim().slice(0, max);

export async function submitSignup(_prev: SignupState, form: FormData): Promise<SignupState> {
  // Champ piège invisible : un robot le remplit, un humain non.
  if (text(form, "site")) return { error: "Inscription refusée." };

  const values: SignupInput = {
    businessName: text(form, "businessName", 120),
    businessType: text(form, "businessType", 60),
    city: text(form, "city", 80),
    ownerName: text(form, "ownerName", 120),
    ownerPhone: text(form, "ownerPhone", 40),
    email: text(form, "email", 160),
    mapsUrl: text(form, "mapsUrl", 500),
    addressForm: form.get("addressForm") === "tu" ? "tu" : "vous",
    signature: text(form, "signature", 120),
    negativeContact: text(form, "negativeContact", 200),
    notes: text(form, "notes", 1000),
  };

  const fields: SignupState["fields"] = {};
  if (values.businessName.length < 2) fields.businessName = "Indiquez le nom de votre établissement.";
  if (values.ownerName.length < 2) fields.ownerName = "Indiquez votre prénom et votre nom.";
  const digits = values.ownerPhone.replace(/[^\d]/g, "");
  if (digits.length < 9 || digits.length > 15) fields.ownerPhone = "Indiquez le numéro WhatsApp sur lequel vous recevrez les avis.";
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) fields.email = "Cette adresse e-mail ne semble pas valide.";
  if (values.mapsUrl && !/^https:\/\//.test(values.mapsUrl)) fields.mapsUrl = "Collez le lien complet, qui commence par https://";
  if (form.get("consent") !== "on") fields.consent = "Cochez la case pour que nous puissions vous écrire sur WhatsApp.";
  if (Object.keys(fields).length) return { error: "Quelques champs sont à corriger.", fields, values };

  const sent = await sendSignup(values);
  if (sent.ok) {
    redirect(`/commencer/merci?n=${encodeURIComponent(values.businessName)}`);
  }
  if (sent.reason === "invalid") {
    return { error: "Vérifiez le nom de l'établissement et le numéro WhatsApp.", values };
  }

  // Le bot n'est pas joignable : on propose d'envoyer la même demande sur WhatsApp ou par e-mail.
  const summary = [
    "Bonjour, je souhaite m'inscrire à Evolutio.",
    `Établissement : ${values.businessName}${values.city ? `, ${values.city}` : ""}${values.businessType ? ` (${values.businessType})` : ""}`,
    `Nom : ${values.ownerName}`,
    `WhatsApp : ${values.ownerPhone}`,
    values.email ? `E-mail : ${values.email}` : "",
    values.mapsUrl ? `Fiche Google : ${values.mapsUrl}` : "",
    `Avec mes clients : ${values.addressForm === "tu" ? "tutoiement" : "vouvoiement"}${values.signature ? `, signature « ${values.signature} »` : ""}`,
    values.negativeContact ? `Contact après un avis négatif : ${values.negativeContact}` : "",
    values.notes ? `Remarque : ${values.notes}` : "",
  ].filter(Boolean).join("\n");
  const wa = supportWhatsappUrl(summary);
  const mail = CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Inscription Evolutio")}&body=${encodeURIComponent(summary)}` : undefined;
  return {
    error: "L'inscription en ligne est momentanément indisponible. Envoyez-nous votre demande en un clic, elle est déjà rédigée.",
    fallbackUrl: wa ?? mail,
    values,
  };
}
