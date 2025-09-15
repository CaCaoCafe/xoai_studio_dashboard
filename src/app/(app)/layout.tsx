import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="flex flex-col flex-1 min-h-screen">
      <SiteHeader />
      <div className="flex-1 mt-2">
        {children}
      </div>
      
      <div className="flex-1 content-end z-20">
        <SiteFooter />
      </div>
    </main>
  );
}
