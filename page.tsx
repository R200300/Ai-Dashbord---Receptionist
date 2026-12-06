import { Plus, Phone, ShieldCheck } from "lucide-react";
import { DemoBanner } from "@/components/demo-banner";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/status-badge";
import { phoneNumbers } from "@/lib/demo-data";

export default function PhoneNumbersPage() {
  return (
    <>
      <DemoBanner />
      <PageHeader
        title="Phone Numbers"
        description="Connect clinic phone numbers to the right AI agent and route after-hours calls automatically."
        actions={<Button><Plus className="h-4 w-4" /> Add number</Button>}
      />

      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-400">Connected numbers</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">7</p>
        </Card>
        <Card className="p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-400">Active routing</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">6</p>
        </Card>
        <Card className="p-4">
          <p className="text-[11px] uppercase tracking-wide text-slate-400">Unassigned</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">1</p>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Number inventory</CardTitle>
            <CardDescription>Demo phone numbers are not provisioned with a carrier.</CardDescription>
          </div>
          <span className="flex items-center gap-1.5 rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-medium text-emerald-700">
            <ShieldCheck className="h-3 w-3" /> Encryption ready
          </span>
        </CardHeader>
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/60 hover:bg-slate-50/60">
              <TableHead>Number</TableHead>
              <TableHead>Label</TableHead>
              <TableHead>Clinic</TableHead>
              <TableHead>Assigned agent</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {phoneNumbers.map((number) => (
              <TableRow key={number.id}>
                <TableCell>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><Phone className="h-3.5 w-3.5" /></span>
                    <span className="font-medium text-slate-800">{number.number}</span>
                  </div>
                </TableCell>
                <TableCell className="text-slate-600">{number.label}</TableCell>
                <TableCell className="text-slate-600">{number.clinicName}</TableCell>
                <TableCell className="text-slate-600">{number.agentName}</TableCell>
                <TableCell className="text-slate-500">{number.type}</TableCell>
                <TableCell><StatusBadge status={number.status} /></TableCell>
                <TableCell className="text-right"><Button variant="ghost" size="sm">Configure</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="border-t border-slate-100 px-5 py-3 text-[11px] text-slate-400">
          Number provisioning and call routing will be connected in the Retell AI phase.
        </div>
      </Card>
    </>
  );
}
