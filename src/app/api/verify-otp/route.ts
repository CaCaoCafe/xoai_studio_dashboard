import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getSession } from "@/lib/session";
import { decodeJwtPayload } from "@/lib/jwt";
import { AuthResponse } from "@/lib/data/nguoi-dung";

export async function POST(req: Request) {
  const { email, otp } = (await req.json()) as {
    email?: string;
    otp?: string;
  };

  if (!email || !otp) {
    return NextResponse.json(
      { error: "Email hoặc mã OTP không hợp lệ" },
      { status: 400 }
    );
  }

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/nguoi-dung/verify-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, otp }),
    cache: "no-store",
  });
  if (!res.ok) {
    let detail = "Có lỗi xảy ra, vui lòng thử lại sau";
    try {
      const j = await res.json();
      if (j?.detail) detail = j.detail;
    } catch {}
    return NextResponse.json({ error: detail }, { status: 401 });
  }

//   const verifyRes = (await res.json()) as AuthResponse;
  const verifyRes = (await res.json()) as
    | AuthResponse
    | {
        access_token?: string;
        token_type?: string;
      };

//   const accessToken = verifyRes?.token?.access_token ?? "";
//   const tokenType = verifyRes?.token?.token_type;

  const accessToken =
    (verifyRes as AuthResponse)?.token?.access_token ??
    (verifyRes as { access_token?: string }).access_token ??
    "";
  const tokenType =
    (verifyRes as AuthResponse)?.token?.token_type ??
    (verifyRes as { token_type?: string }).token_type;

  if (!accessToken) {
    return NextResponse.json(
      { error: "Không nhận được access token từ máy chủ" },
      { status: 500 }
    );
  }

  const { exp } = decodeJwtPayload(accessToken);
  const nowSec = Math.floor(Date.now() / 1000);
  const skew = 30;
  const ttlSec = exp ? Math.max(0, exp - nowSec - skew) : 60 * 60 * 24 * 7;
  const user = (verifyRes as AuthResponse)?.user ?? null;

  const session = await getSession();
  session.accessToken = accessToken;
  if (tokenType) (session as any).tokenType = tokenType;
  session.user = user
    ? {
        id: user.id,
        email: user.email,
        name: user.ten,
        hoatDong: user.hoat_dong,
        tenKhongDau: user.ten_khong_dau,
        createdAt: user.thoi_gian_tao,
        updatedAt: user.thoi_gian_sua,
      }
    : { id: email, email };

  (session as any).tokenExpiresAt = exp ? exp * 1000 : undefined;
  await session.save();

  const c = await cookies();
  c.set("auth.token", accessToken, {
    path: "/",
    httpOnly: false, // Allow JavaScript to read
    secure: process.env.NODE_ENV === "production",
    maxAge: ttlSec,
  });

  if (exp) {
    const c = await cookies();
    c.set("auth.exp", String(exp), {
      path: "/",
      httpOnly: false,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: ttlSec,
    });
  }

  return NextResponse.json({ ok: true });
}
