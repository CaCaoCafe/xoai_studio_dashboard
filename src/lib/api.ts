import { getSession } from "./session";

export async function api(path: string, init?: RequestInit) {
  const session = await getSession();
  const expiresAt = (session as any).tokenExpiresAt as number | undefined;
  if (expiresAt && Date.now() >= expiresAt) {
    // (optional) throw 401 to require re-login
    throw Object.assign(new Error("Token expired"), { status: 401 });
  }

  const headers = new Headers(init?.headers);
  if (session.accessToken) headers.set("Authorization", `Bearer ${session.accessToken}`);

  const res = await fetch(`${process.env.NEXT_PUBLIC_API}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`API ${path} failed: ${res.status}`);
  return res.json();
}
