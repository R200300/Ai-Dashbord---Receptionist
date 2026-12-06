import { DemoBanner } from "@/components/demo-banner";
import { PageHeader } from "@/components/page-header";
import { CallsView } from "@/components/calls-view";
import { recentCalls } from "@/lib/demo-data";

export default function CallsPage() {
  return (
    <>
      <DemoBanner />
      <PageHeader
        title="Call History"
        description="Review every inbound call, its outcome, a concise AI summary and whether an appointment was booked."
      />
      <CallsView initialCalls={recentCalls} />
    </>
  );
}
