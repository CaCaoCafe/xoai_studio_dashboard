import SiteHeader from "@/components/site-header";
import { getSession } from "@/lib/session";
import AuthProvider from "./auth-provider";
// import Providers from "./providers";

export default async function HomeLayout({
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
      <main className="flex flex-col flex-1 min-h-screen bg-sidebar">
        <SiteHeader user={s.user} />
        <div className="flex flex-col flex-1 mt-2">{children}</div>
      </main>
    </AuthProvider>
  );
}
