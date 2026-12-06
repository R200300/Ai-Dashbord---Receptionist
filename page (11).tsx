import { Plus } from "lucide-react";
import { DemoBanner } from "@/components/demo-banner";
import { PageHeader } from "@/components/page-header";
import { ClinicsView } from "@/components/clinics-view";
import { clinics } from "@/lib/demo-data";

export default function ClinicsPage() {
  return (
    <>
      <DemoBanner />
      <PageHeader
        title="Clinics"
        description="Manage every dental practice, its services, business hours and assigned AI agent."
        actions={
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-500">
            <Plus className="h-3.5 w-3.5" /> Add from the clinic list below
          </div>
        }
      />
      <ClinicsView initialClinics={clinics} />
    </>
  );
}
