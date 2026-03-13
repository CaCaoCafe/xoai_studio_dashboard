import AgentStatusDetailPage from "./status-detail";

export const metadata = {
  title: "Chi tiet agent",
};

interface PageProps {
  params: Promise<{
    agentId: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { agentId } = await params;
  return <AgentStatusDetailPage agentId={agentId} />;
}
