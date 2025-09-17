
import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/session";

function joinUrl(base: string, path: string) {
  return `${base.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

async function handler(req: NextRequest, ctx: { params: { path?: string[] } }) {
  const path = (ctx.params.path ?? []).join("/");
  const url = joinUrl(process.env.API_BASE_URL!, path) + req.nextUrl.search;

  console.log("API request to:", url);

  const session = await getSession();
  const headers = new Headers(req.headers);

  headers.set(
    "Authorization",
    session.accessToken ? `Bearer ${session.accessToken}` : ""
  );
  headers.delete("cookie");

  const body = ["GET", "HEAD"].includes(req.method)
    ? undefined
    : await req.arrayBuffer();

  const upstream = await fetch(url, { method: req.method, headers, body });

  const data = await upstream.json().catch(() => ({}));
  return NextResponse.json(data, { status: upstream.status });
}

export {
  handler as GET,
  handler as POST,
  handler as PUT,
  handler as PATCH,
  handler as DELETE,
};
