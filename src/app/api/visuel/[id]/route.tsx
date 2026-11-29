import { ImageResponse } from "next/og";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { reviewVisual, SIZES, type VisualFormat } from "@/lib/visuals";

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
    .select("rating, comment, reviewer_name, location_id")
    .eq("id", id)
    .maybeSingle<{ rating: number; comment: string | null; reviewer_name: string | null; location_id: string }>();
  if (!review?.comment || review.rating < 4) return new NextResponse("Avis introuvable ou non adapté", { status: 404 });

  const [{ data: account }, { data: location }] = await Promise.all([
    supabase.from("accounts").select("business_name").eq("id", user.id).maybeSingle<{ business_name: string }>(),
    supabase.from("locations").select("title").eq("id", review.location_id).maybeSingle<{ title: string }>(),
  ]);
  const format: VisualFormat = new URL(request.url).searchParams.get("format") === "carre" ? "carre" : "story";
  return new ImageResponse(
    reviewVisual({
      format,
      rating: review.rating,
      comment: review.comment,
      reviewer: review.reviewer_name,
      business: location?.title || account?.business_name || "Notre établissement",
    }),
    { ...SIZES[format], headers: { "Cache-Control": "private, max-age=300" } },
  );
}
