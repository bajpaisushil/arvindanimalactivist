import type { NextRequest } from "next/server";
import { searchMoments } from "@/lib/moments";

export function GET(request: NextRequest) {
  const query = (request.nextUrl.searchParams.get("q") ?? "").slice(0, 80);
  return Response.json(searchMoments(query), {
    headers: {
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
