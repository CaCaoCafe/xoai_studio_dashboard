import OrderDetail from "./order-detail";

export const metadata = {
  title: "Chi tiết đơn hàng",
};

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <OrderDetail id={id} />;
}
