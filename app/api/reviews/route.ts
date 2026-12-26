import { NextResponse } from "next/server";
import { fetchGoogleReviewsLive } from "@/lib/google-reviews";

export const revalidate = 3600;

export async function GET() {
  const payload = await fetchGoogleReviewsLive();
  const cacheControl =
    payload.source === "fallback"
      ? "public, s-maxage=60, stale-while-revalidate=120"
      : "public, s-maxage=3600, stale-while-revalidate=7200";
  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": cacheControl,
    },
  });
}
