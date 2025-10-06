import { NextRequest } from "next/server";
import { getSession } from "@/lib/session";

function joinUrl(base: string, path: string) {
  return `${base.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

async function handler(
  req: NextRequest,
  ctx: { params: Promise<{ path?: string[] }> }
) {
  const { path = [] } = await ctx.params;
  const target =
    joinUrl(process.env.API_BASE_URL!, path.join("/")) + req.nextUrl.search;

  console.log("API Proxy to:", target);

  const session = await getSession();

  const headers = new Headers(req.headers);

  headers.set("ngrok-skip-browser-warning", "69420");

  if (session.accessToken)
    headers.set("Authorization", `Bearer ${session.accessToken}`);
  
  headers.delete("cookie");
  headers.delete("host");

  const isBodyless = req.method === "GET" || req.method === "HEAD";
  const body = isBodyless ? undefined : await req.blob();

  const upstream = await fetch(target, {
    method: req.method,
    headers,
    body,
    cache: "no-store",
    redirect: "follow",
  });

  return new Response(upstream.body, {
    status: upstream.status,
    headers: {
      "content-type":
        upstream.headers.get("content-type") ?? "application/octet-stream",
    },
  });
}

export {
  handler as GET,
  handler as POST,
  handler as PUT,
  handler as PATCH,
  handler as DELETE,
  handler as HEAD,
};

// optional
// export const runtime = "edge";
