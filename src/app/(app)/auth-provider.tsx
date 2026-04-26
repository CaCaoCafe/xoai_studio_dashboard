"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";

type SessionUser = {
  id: string;
  email: string;
  name?: string | null;
  chucVu?: string | null;
  gioiTinh?: string | null;
  coQuanId?: string | null;
  hoatDong?: boolean;
  tenKhongDau?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

type AuthState = {
  loading: boolean;
  authenticated: boolean;
  user: SessionUser | null;
  exp: number | null;

  logout: () => Promise<void>;
  refresh: () => Promise<void>;
};

const AuthCtx = createContext<AuthState | null>(null);

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}

type Props = {
  children: React.ReactNode;
  initialUser?: SessionUser | null;
  initialExp?: number | null;
};

export default function AuthProvider({
  children,
  initialUser = null,
  initialExp = null,
}: Props) {
  const router = useRouter();
  const pathName = usePathname();
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(initialUser);
  const [exp, setExp] = useState<number | null>(initialExp);
  const timerRef = useRef<number | null>(null);

  const authenticated = !!user;
  useEffect(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (!exp) return;

    const ms = exp * 1000 - Date.now();
    if (ms <= 0) {
      void hardLogout();
      return;
    }
    timerRef.current = window.setTimeout(() => {
      void hardLogout();
    }, ms);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exp]);

  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === "visible") void refresh();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  async function refresh() {
    setLoading(true);
    try {
      const res = await fetch("/api/session", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok || !data?.authenticated) {
        setUser(null);
        setExp(null);
        return;
      }
      setUser(data.user ?? null);
      setExp(typeof data.exp === "number" ? data.exp : null);
    } catch {
    } finally {
      setLoading(false);
    }
  }

  async function hardLogout() {
    try {
      await fetch("/api/logout", { method: "POST" });
    } catch {}
    setUser(null);
    setExp(null);
    toast.info("Phiên đăng nhập đã hết hạn.", {
      description: "Vui lòng đăng nhập lại.",
      // action: {
      //   label: "Đến trang đăng nhập",
      //   onClick: () => {
      //     if (pathName !== "/") return router.refresh();

      //     return router.push(`/dang-nhap`);
      //   },
      // },
      // duration: 10000,
    });

    router.refresh();
  }

  const value = useMemo<AuthState>(
    () => ({
      loading,
      authenticated,
      user,
      exp,
      logout: hardLogout,
      refresh,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [loading, authenticated, user, exp]
  );

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}
