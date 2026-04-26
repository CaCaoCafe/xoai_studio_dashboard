import { cookies } from "next/headers";
import {
  getIronSession,
  type IronSession,
  type SessionOptions,
} from "iron-session";

export type SessionData = { 
  accessToken?: string; 
  user?: any;
  tokenExpiresAt?: number;
};

export const sessionOptions: SessionOptions = {
  password: process.env.SESSION_PASSWORD!,
  cookieName: "auth.sid",
  ttl: 60 * 60 * 24 * 7,
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    httpOnly: true,
    path: "/",
    maxAge: undefined,
  },
};

// use in Route Handler / Server Action (read/write)
export async function getSession(): Promise<IronSession<SessionData>> {
  const store = await cookies();
  return getIronSession<SessionData>(store as any, sessionOptions);
}

// If only READ in RSC, call this function and DO NOT call session.save()
export async function getSessionReadonly(): Promise<IronSession<SessionData>> {
  const store = await cookies();
  return getIronSession<SessionData>(store as any, sessionOptions);
}
