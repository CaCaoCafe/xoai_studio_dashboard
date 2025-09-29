import { NextRequest, NextResponse } from "next/server";

// Make this route always dynamic (no caching)
export const dynamic = "force-dynamic";
export const revalidate = 0;

function withCors(res: NextResponse) {
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.headers.set(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization"
  );
  return res;
}

// GET-only proxy
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const target = searchParams.get("url");

  if (!target) {
    return withCors(new NextResponse("nothing here", { status: 400 }));
  }

  let targetUrl: URL;
  try {
    targetUrl = new URL(target);
  } catch {
    return withCors(new NextResponse("invalid url", { status: 400 }));
  }

  // Allow only http/https to keep things simple
  if (targetUrl.protocol !== "http:" && targetUrl.protocol !== "https:") {
    return withCors(new NextResponse("unsupported protocol", { status: 400 }));
  }

  // Forward all original query params except the `url` itself
  for (const [key, value] of searchParams.entries()) {
    if (key !== "url") {
      targetUrl.searchParams.append(key, value);
    }
  }

  try {
    const upstream = await fetch(targetUrl.toString(), {
      method: "GET",
      redirect: "follow",
    });

    const headers = new Headers(upstream.headers);
    const res = new NextResponse(upstream.body, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers,
    });
    return withCors(res);
  } catch (e) {
    return withCors(new NextResponse("bad gateway", { status: 502 }));
  }
}

// Minimal CORS preflight support
export async function OPTIONS() {
  const res = new NextResponse(null, { status: 204 });
  return withCors(res);
}
