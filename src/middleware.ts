import { NextResponse, type NextRequest } from "next/server";

const PUBLIC = new Set(["/dang-nhap", "/dang-ky", "/xac-thuc", "/quen-mat-khau", "/reset-password"]);
const SID = "auth.sid"; // cookie iron-session
const EXP = "auth.exp"; // cookie exp (giây)

export function middleware(req: NextRequest) {
  // Local/dev toggle to bypass middleware without removing auth logic from source.
  if (process.env.DISABLE_MIDDLEWARE === "true") {
    return NextResponse.next();
  }

  const { pathname, search } = req.nextUrl;

  if (
    pathname.startsWith("/_next/") ||
    pathname === "/favicon.ico" ||
    pathname.startsWith("/icon") ||
    pathname.startsWith("/images") ||
    pathname.startsWith("/api/") ||
    /\.[\w]+$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  if (PUBLIC.has(pathname)) return NextResponse.next();

  const hasSid = req.cookies.has(SID);

  if (!hasSid) {
    const url = new URL("/dang-nhap", req.nextUrl);
    url.searchParams.set("redirect", pathname + (search || ""));
    return NextResponse.redirect(url);
  }

  // exp check
  const expStr = req.cookies.get(EXP)?.value;
  if (expStr) {
    const expSec = Number(expStr) || 0;
    const nowSec = Math.floor(Date.now() / 1000);
    if (expSec <= nowSec) {
      const url = new URL("/dang-nhap", req.nextUrl);
      url.searchParams.set("redirect", pathname + (search || ""));
      const res = NextResponse.redirect(url);
      // clear
      res.cookies.set(SID, "", { path: "/", maxAge: 0 });
      res.cookies.set(EXP, "", { path: "/", maxAge: 0 });
      return res;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|css|js|map)$).*)",
    "/",
  ],
};
