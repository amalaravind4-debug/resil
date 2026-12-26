import { NextResponse } from "next/server";
import { fetchGoogleReviewsLive } from "@/lib/google-reviews";

export const revalidate = 3600;

export async function GET() {
  const payload = await fetchGoogleReviewsLive();
  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
    },
  });
}
