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

export async function POST(req: Request) {
  const { email, password } = await req.json();

  const loginRes = await fetch(`${process.env.NEXT_PUBLIC_API}/nguoi-dung/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
    cache: "no-store",
  });

  if (!loginRes.ok) {
    let detail = "Đăng nhập thất bại.";
    try {
      const j = await loginRes.json();
      if (j?.detail) detail = j.detail;
    } catch {}
    return NextResponse.json({ error: detail }, { status: 401 });
  }

  const { access_token } = (await loginRes.json()) as { access_token: string };
  const { exp } = decodeJwtPayload(access_token);
  const nowSec = Math.floor(Date.now() / 1000);
  const skew = 30; // giãn 30s cho chắc
  const ttlSec = exp ? Math.max(0, exp - nowSec - skew) : 60 * 60 * 24 * 7;
  // Kéo hồ sơ
  let user: Me | null = null;
  try {
    const meRes = await fetch(`${process.env.NEXT_PUBLIC_API}/nguoi-dung/me`, {
      headers: { Authorization: `Bearer ${access_token}` },
      cache: "no-store",
    });
    if (meRes.ok) user = (await meRes.json()) as Me;
  } catch {}

  const session = await getSession();
  session.accessToken = access_token;
  session.user = user
    ? {
        id: user.id,
        email: user.email,
        name: user.ten,
        chucVu: user.chuc_vu,
        gioiTinh: user.gioi_tinh,
        coQuanId: user.co_quan_id,
        hoatDong: user.hoat_dong,
        tenKhongDau: user.ten_khong_dau,
        createdAt: user.thoi_gian_tao,
        updatedAt: user.thoi_gian_sua,
      }
    : { id: email, email };

  (session as any).tokenExpiresAt = exp ? exp * 1000 : undefined;
  await session.save();

  if (exp) {
    const c = await cookies();
    c.set("auth.exp", String(exp), {
      path: "/",
      httpOnly: false, // để middleware/client đọc được
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: ttlSec,
    });
  }

  return NextResponse.json({ ok: true });
}
