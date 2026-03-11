import AgentLogDetailPage from "./work-log-detail";

export const metadata = {
  title: "Chi tiet nhat ky Agent",
};

interface PageProps {
  params: Promise<{
    logId: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { logId } = await params;
  return <AgentLogDetailPage logId={logId} />;
}
