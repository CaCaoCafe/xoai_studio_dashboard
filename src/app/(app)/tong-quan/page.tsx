import AdminOverviewPage from "./admin-overview";

export const metadata = {
  title: "Tổng quan",
};

export default function Page() {
  return (
    <div className="p-6">
      <AdminOverviewPage />
    </div>
  );
}
