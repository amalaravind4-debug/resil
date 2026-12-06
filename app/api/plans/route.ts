import { NextResponse } from "next/server";
import { fetchBookMyCabinLivePlans } from "@/lib/bookmycabin";

export const revalidate = 300;

export async function GET() {
  const payload = await fetchBookMyCabinLivePlans();
  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
