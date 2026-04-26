export type JwtPayload = {
  exp?: number;
  iat?: number;
  sub?: string;
  [k: string]: any;
};

export function decodeJwtPayload(token: string): JwtPayload {
  const [, payloadB64] = token.split(".");
  if (!payloadB64) return {};
  // base64url -> base64
  const b64 = payloadB64.replace(/-/g, "+").replace(/_/g, "/");
  const json = Buffer.from(b64, "base64").toString("utf8");
  try {
    return JSON.parse(json);
  } catch {
    return {};
  }
}
