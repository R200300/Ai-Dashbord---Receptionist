import { Download } from "lucide-react";
import { DemoBanner } from "@/components/demo-banner";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  AnsweredMissedChart,
  BookingTrendChart,
  CallVolumeChart,
  ClinicPerformanceChart,
} from "@/components/charts";
import { clinicPerformance } from "@/lib/demo-data";

const metrics = [
  { label: "Total incoming calls", value: "2,847", detail: "+12.4% vs prior period" },
  { label: "Answer rate", value: "84.7%", detail: "+2.1 points" },
  { label: "Missed call rate", value: "11.2%", detail: "−1.8 points" },
  { label: "Average call duration", value: "4m 02s", detail: "+18 seconds" },
  { label: "Successful bookings", value: "684", detail: "24.1% conversion" },
  { label: "Estimated usage cost", value: "$921.60", detail: "At $0.05 per minute" },
];

export default function AnalyticsPage() {
  return (
    <>
      <DemoBanner />
      <PageHeader
        title="Analytics"
        description="Measure call handling, appointment conversion, agent usage and clinic-level performance."
        actions={
          <>
            <Select defaultValue="30d" aria-label="Analytics date range">
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </Select>
            <Button variant="outline"><Download className="h-4 w-4" /> Export report</Button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {metrics.map((metric) => (
          <Card key={metric.label} className="p-4">
            <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">{metric.label}</p>
            <p className="mt-2 text-xl font-semibold tracking-tight text-slate-900">{metric.value}</p>
            <p className="mt-1 text-[10px] text-emerald-600">{metric.detail}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Incoming call trend</CardTitle>
            <CardDescription>Daily call volume for the selected period</CardDescription>
          </CardHeader>
          <CardContent><CallVolumeChart /></CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Call outcomes</CardTitle>
            <CardDescription>Answered, missed and voicemail</CardDescription>
          </CardHeader>
          <CardContent><AnsweredMissedChart /></CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Booking conversion</CardTitle>
            <CardDescription>Requests vs confirmed bookings</CardDescription>
          </CardHeader>
          <CardContent><BookingTrendChart /></CardContent>
        </Card>
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Clinic performance</CardTitle>
            <CardDescription>Calls and bookings by clinic</CardDescription>
          </CardHeader>
          <CardContent><ClinicPerformanceChart /></CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Clinic-wise breakdown</CardTitle>
          <CardDescription>Compare answer rate and bookings across active clinics.</CardDescription>
        </CardHeader>
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/60 hover:bg-slate-50/60">
              <TableHead>Clinic</TableHead>
              <TableHead>Total calls</TableHead>
              <TableHead>Answer rate</TableHead>
              <TableHead>Bookings</TableHead>
              <TableHead>Conversion</TableHead>
              <TableHead>Estimated cost</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clinicPerformance.map((clinic) => (
              <TableRow key={clinic.name}>
                <TableCell className="font-medium text-slate-800">{clinic.name}</TableCell>
                <TableCell className="text-slate-600">{clinic.calls.toLocaleString()}</TableCell>
                <TableCell className="text-slate-600">{clinic.answerRate}%</TableCell>
                <TableCell className="text-slate-600">{clinic.bookings}</TableCell>
                <TableCell className="text-slate-600">{((clinic.bookings / clinic.calls) * 100).toFixed(1)}%</TableCell>
                <TableCell className="text-slate-600">${(clinic.calls * 0.32).toFixed(0)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="border-t border-slate-100 px-5 py-3 text-[11px] text-slate-400">
          Export access will be restricted by role and organization in the authentication phase.
        </div>
      </Card>
    </>
  );
}
