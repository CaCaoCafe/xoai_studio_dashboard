import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { getSessionReadonly } from "@/lib/session";

export default async function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const {user} = await getSessionReadonly();

  return (
    <main className="flex flex-col flex-1 min-h-screen">
      <SiteHeader user={user} />
      <div className="flex-1 mt-2">
        {children}
      </div>
      
      <div className="flex-1 content-end z-20">
        <SiteFooter />
      </div>
    </main>
  );
}
