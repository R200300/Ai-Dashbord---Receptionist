import { DemoBanner } from "@/components/demo-banner";
import { PageHeader } from "@/components/page-header";
import { AgentsView } from "@/components/agents-view";
import { agents } from "@/lib/demo-data";

export default function AgentsPage() {
  return (
    <>
      <DemoBanner />
      <PageHeader
        title="AI Agents"
        description="Create, configure and assign the voice agents that answer calls for each clinic."
      />
      <AgentsView initialAgents={agents} />
    </>
  );
}
