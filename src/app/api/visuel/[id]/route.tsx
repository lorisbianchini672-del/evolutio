import { ImageResponse } from "next/og";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { reviewVisual, SIZES, visualFonts, type VisualFormat } from "@/lib/visuals";

// Image prête à publier (story ou carré) à partir d'un avis positif du compte connecté.
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return new NextResponse("Non connecté", { status: 401 });

  const { data: review } = await supabase
    .from("reviews")
    .select("rating, comment, reviewer_name, location_id, review_created_at")
    .eq("id", id)
    .maybeSingle<{ rating: number; comment: string | null; reviewer_name: string | null; location_id: string; review_created_at: string }>();
  if (!review?.comment || review.rating < 4) return new NextResponse("Avis introuvable ou non adapté", { status: 404 });

  const [{ data: account }, { data: location }] = await Promise.all([
    supabase.from("accounts").select("business_name").eq("id", user.id).maybeSingle<{ business_name: string }>(),
    supabase.from("locations").select("title").eq("id", review.location_id).maybeSingle<{ title: string }>(),
  ]);
  const query = new URL(request.url).searchParams;
  const format: VisualFormat = query.get("format") === "carre" ? "carre" : "story";
  return new ImageResponse(
    reviewVisual({
      format,
      theme: query.get("theme") === "sombre" ? "sombre" : "clair",
      date: review.review_created_at,
      rating: review.rating,
      comment: review.comment,
      reviewer: review.reviewer_name,
      business: location?.title || account?.business_name || "Notre établissement",
    }),
    { ...SIZES[format], fonts: await visualFonts(), headers: { "Cache-Control": "private, max-age=300" } },
  );
}
