import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { cookies } from "next/headers";

export async function POST() {
  const session = await getSession();
  const token = session.accessToken;

  if (token) {
    try {
      await fetch(`${process.env.API_BASE_URL}/nguoi-dung/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch {}
  }

  await session.destroy();

  // clear
  const c = await cookies();
  c.set("auth.exp", "", { path: "/", maxAge: 0 });

  return NextResponse.json({ ok: true });
}
