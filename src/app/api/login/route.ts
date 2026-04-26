import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { decodeJwtPayload } from "@/lib/jwt";
import { cookies } from "next/headers";

type Me = {
  email: string;
  ten: string;
  chuc_vu: string | null;
  gioi_tinh: string | null;
  co_quan_id: string | null;
  id: string;
  hoat_dong: boolean;
  ten_khong_dau: string | null;
  thoi_gian_tao: string;
  thoi_gian_sua: string;
};

type LoginResponse = {
  token: {
    access_token: string;
    token_type: string;
  };
  user: Me;
};

export async function POST(req: Request) {
  const { email, password } = await req.json();

  const loginRes = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/nguoi-dung/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
    cache: "no-store",
  });

  if (!loginRes.ok) {
    let detail = "Có lỗi xảy ra, vui lòng thử lại sau";
    try {
      const j = await loginRes.json();
      if (j?.detail) detail = j.detail;
    } catch {}
    return NextResponse.json({ error: detail }, { status: 401 });
  }

  const loginData = (await loginRes.json()) as
    | LoginResponse
    | {
        access_token?: string;
        token_type?: string;
      };

  const accessToken =
    (loginData as LoginResponse)?.token?.access_token ??
    (loginData as { access_token?: string }).access_token ??
    "";
  const tokenType =
    (loginData as LoginResponse)?.token?.token_type ??
    (loginData as { token_type?: string }).token_type;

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
  const user = (loginData as LoginResponse)?.user ?? null;

  const session = await getSession();
  session.accessToken = accessToken;
  session.tokenExpiresAt = exp ? exp * 1000 : undefined;
  session.user = user
    ? {
        id: user.id,
        email: user.email,
        name: user.ten,
        chucVu: user.chuc_vu,
        gioiTinh: user.gioi_tinh,
        hoatDong: user.hoat_dong,
        tenKhongDau: user.ten_khong_dau,
        createdAt: user.thoi_gian_tao,
        updatedAt: user.thoi_gian_sua,
      }
    : { id: email, email };

  await session.save();

  const c = await cookies();
  
  c.set("auth.token", accessToken, {
    path: "/",
    httpOnly: false, // Allow JavaScript to read
    secure: process.env.NODE_ENV === "production",
    maxAge: ttlSec,
  });
  
  if (exp) {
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
