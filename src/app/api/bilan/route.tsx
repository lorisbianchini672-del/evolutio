import { ImageResponse } from "next/og";
import { NextResponse } from "next/server";
import { parseStaffNames, yearRecap, type GrowthReview } from "@/lib/growth";
import { createClient } from "@/lib/supabase/server";
import { recapVisual, SIZES, visualFonts } from "@/lib/visuals";

// Bilan de l'année en image (format story), pour Instagram, Facebook ou WhatsApp.
export async function GET(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return new NextResponse("Non connecté", { status: 401 });

  const query = new URL(request.url).searchParams;
  const asked = Number(query.get("annee"));
  const year = Number.isInteger(asked) && asked > 2000 && asked < 2100 ? asked : new Date().getFullYear();
  const [{ data: account }, { data: rows }] = await Promise.all([
    supabase.from("accounts").select("business_name, staff_names").eq("id", user.id).maybeSingle<{ business_name: string; staff_names: string | null }>(),
    supabase.from("reviews").select("rating, comment, review_created_at, status, is_demo").limit(10000),
  ]);
  const all = (rows ?? []) as (GrowthReview & { is_demo: boolean })[];
  const real = all.filter((r) => !r.is_demo);
  const recap = yearRecap(real.length ? real : all, year, {
    staffNames: parseStaffNames(account?.staff_names ?? ""),
    businessName: account?.business_name ?? "",
  });
  return new ImageResponse(recapVisual(recap, account?.business_name || "Notre établissement", query.get("theme") === "sombre" ? "sombre" : "clair"), {
    ...SIZES.story,
    fonts: await visualFonts(),
    headers: { "Cache-Control": "private, max-age=300" },
  });
}
