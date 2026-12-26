import { NextResponse } from "next/server";
import { fetchBookMyCabinLivePlans } from "@/lib/bookmycabin";

export const revalidate = 300;

export async function GET() {
  const payload = await fetchBookMyCabinLivePlans();
  const cacheControl =
    payload.source === "fallback"
      ? "public, s-maxage=30, stale-while-revalidate=60"
      : "public, s-maxage=300, stale-while-revalidate=600";
  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": cacheControl,
    },
  });
}
