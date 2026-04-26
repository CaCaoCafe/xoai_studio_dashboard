import { Metadata } from "next";
import { getSession } from "@/lib/session";
import AuthProvider from "../(app)/auth-provider";

export const metadata: Metadata = {
  title: "Đổi mật khẩu",
};

export default async function NotebookLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const s = await getSession();
  const expMs = (s as any).tokenExpiresAt as number | undefined;

  return (
    <AuthProvider
      initialUser={s.user ?? null}
      initialExp={expMs ? Math.floor(expMs / 1000) : null}
    >
      <main className="flex flex-col flex-1 min-h-screen">{children}</main>
    </AuthProvider>
  );
}
