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
      {children}
      <div className="flex-1 content-end">
        <SiteFooter />
      </div>
    </main>
  );
}
