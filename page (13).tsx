import { DemoBanner } from "@/components/demo-banner";
import { PageHeader } from "@/components/page-header";
import { KnowledgeBaseView } from "@/components/knowledge-base-view";

export default function KnowledgeBasePage() {
  return (
    <>
      <DemoBanner />
      <PageHeader
        title="Knowledge Base"
        description="Control the clinic-approved information your AI agent may use during patient conversations."
      />
      <KnowledgeBaseView />
    </>
  );
}
