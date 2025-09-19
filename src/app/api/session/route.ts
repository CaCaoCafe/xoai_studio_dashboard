import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";

export async function GET() {
  const s = await getSession();
  const expMs = (s as any).tokenExpiresAt as number | undefined;
  return NextResponse.json({
    authenticated: !!s.accessToken,
    user: s.user ?? null,
    exp: expMs ? Math.floor(expMs / 1000) : null, // epoch giây
  });
}
