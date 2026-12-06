import { DemoBanner } from "@/components/demo-banner";
import { PageHeader } from "@/components/page-header";
import { AppointmentsView } from "@/components/appointments-view";
import { appointments } from "@/lib/demo-data";

export default function AppointmentsPage() {
  return (
    <>
      <DemoBanner />
      <PageHeader
        title="Appointments"
        description="See every booking request, its source and confirmation status across all dental clinics."
      />
      <AppointmentsView initialAppointments={appointments} />
    </>
  );
}
