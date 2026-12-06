import {
  Bot,
  Building2,
  CalendarCheck2,
  Clock3,
  DollarSign,
  PhoneCall,
  PhoneIncoming,
  PhoneMissed,
  Download,
} from "lucide-react";
import { DemoBanner } from "@/components/demo-banner";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/kpi-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import {
  AgentPerformanceChart,
  AnsweredMissedChart,
  BookingTrendChart,
  CallDurationChart,
  CallVolumeChart,
} from "@/components/charts";
import { RecentCallsTable } from "@/components/recent-calls-table";
import { kpis } from "@/lib/demo-data";
import { formatCurrency, formatNumber } from "@/lib/utils";

export default function OverviewPage() {
  return (
    <>
      <DemoBanner />
      <PageHeader
        title="Overview"
        description="A real-time view of call handling, bookings and AI agent performance across your dental clinics."
        actions={
          <>
            <Select defaultValue="14d" aria-label="Date range">
              <option value="7d">Last 7 days</option>
              <option value="14d">Last 14 days</option>
              <option value="30d">Last 30 days</option>
            </Select>
            <Button variant="outline">
              <Download className="h-4 w-4" /> Export
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Total clinics" value={formatNumber(kpis.totalClinics)} description="5 active, 1 inactive" change="+1" icon={Building2} tone="blue" />
        <KpiCard title="Active AI agents" value={formatNumber(kpis.activeAgents)} description="Across all clinics" change="+2" icon={Bot} tone="violet" />
        <KpiCard title="Total calls" value={formatNumber(kpis.totalCalls)} description="Last 30 days" change="12.4%" icon={PhoneCall} tone="blue" />
        <KpiCard title="Answered calls" value={formatNumber(kpis.answeredCalls)} description="84.7% answer rate" change="8.1%" icon={PhoneIncoming} tone="emerald" />
        <KpiCard title="Missed calls" value={formatNumber(kpis.missedCalls)} description="11.2% of total calls" change="2.3%" trend="down" icon={PhoneMissed} tone="rose" />
        <KpiCard title="Appointments booked" value={formatNumber(kpis.appointmentsBooked)} description="24.1% booking conversion" change="15.7%" icon={CalendarCheck2} tone="violet" />
        <KpiCard title="Total call minutes" value={formatNumber(kpis.totalCallMinutes)} description="18,432 minutes used" change="9.6%" icon={Clock3} tone="amber" />
        <KpiCard title="Estimated AI usage" value={formatCurrency(kpis.estimatedCost)} description="Demo estimate for this period" change="6.2%" icon={DollarSign} tone="emerald" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Daily call volume</CardTitle>
            <CardDescription>Inbound calls handled over the last 14 days</CardDescription>
          </CardHeader>
          <CardContent><CallVolumeChart /></CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Answered vs missed</CardTitle>
            <CardDescription>Call outcome distribution</CardDescription>
          </CardHeader>
          <CardContent><AnsweredMissedChart /></CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Appointment booking trend</CardTitle>
            <CardDescription>Requests compared with successful bookings</CardDescription>
          </CardHeader>
          <CardContent><BookingTrendChart /></CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Call duration</CardTitle>
            <CardDescription>How long patient conversations last</CardDescription>
          </CardHeader>
          <CardContent><CallDurationChart /></CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI agent performance</CardTitle>
            <CardDescription>Calls handled by each active agent</CardDescription>
          </CardHeader>
          <CardContent><AgentPerformanceChart /></CardContent>
        </Card>
      </div>

      <div className="mt-6">
        <RecentCallsTable />
      </div>
    </>
  );
}
