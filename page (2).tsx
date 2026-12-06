import { Mail, Plus, Shield, UserCog, Users } from "lucide-react";
import { DemoBanner } from "@/components/demo-banner";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const members = [
  { name: "Alex Rivera", email: "alex@demoagency.com", role: "Owner", clinics: "All clinics", status: "Active", initials: "AR" },
  { name: "Priya Shah", email: "priya@demoagency.com", role: "Admin", clinics: "All clinics", status: "Active", initials: "PS" },
  { name: "Daniel Kim", email: "daniel@demoagency.com", role: "Manager", clinics: "3 clinics", status: "Active", initials: "DK" },
  { name: "Mia Thompson", email: "mia@demoagency.com", role: "Support", clinics: "2 clinics", status: "Invited", initials: "MT" },
];

const roles = [
  { name: "Owner", description: "Full access to billing, team, integrations and all clinics.", count: 1 },
  { name: "Admin", description: "Manage clinics, agents, calls and reports. Billing view only.", count: 1 },
  { name: "Manager", description: "Manage assigned clinics, appointments and knowledge base.", count: 1 },
  { name: "Support", description: "View calls and appointments for assigned clinics.", count: 1 },
];

export default function TeamPage() {
  return (
    <>
      <DemoBanner />
      <PageHeader
        title="Team Members"
        description="Invite your team and control who can manage clinics, billing and patient-facing data."
        actions={<Button><Plus className="h-4 w-4" /> Invite member</Button>}
      />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Workspace members</h3>
              <p className="mt-0.5 text-xs text-slate-500">4 seats used of 10 available</p>
            </div>
            <Users className="h-4 w-4 text-slate-400" />
          </div>
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50/60 hover:bg-slate-50/60">
                <TableHead>Member</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Clinic access</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map((member) => (
                <TableRow key={member.email}>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 text-[10px] font-semibold text-white">{member.initials}</span>
                      <div>
                        <p className="font-medium text-slate-800">{member.name}</p>
                        <p className="text-[11px] text-slate-400">{member.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell><Badge className="bg-slate-100 text-slate-600">{member.role}</Badge></TableCell>
                  <TableCell className="text-slate-600">{member.clinics}</TableCell>
                  <TableCell><Badge className={member.status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}>{member.status}</Badge></TableCell>
                  <TableCell className="text-right"><Button variant="ghost" size="sm">Manage</Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-2"><Shield className="h-4 w-4 text-violet-500" /><h3 className="text-sm font-semibold text-slate-900">Roles & permissions</h3></div>
          <div className="mt-4 space-y-3">
            {roles.map((role) => (
              <div key={role.name} className="rounded-xl border border-slate-100 p-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-slate-800">{role.name}</p>
                  <span className="text-[10px] text-slate-400">{role.count} user</span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-500">{role.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-[11px] text-slate-500">
            <UserCog className="h-3.5 w-3.5" /> Permissions are enforced in a later phase.
          </div>
        </Card>
      </div>

      <Card className="mt-5 flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600"><Mail className="h-4 w-4" /></span>
          <div>
            <p className="text-xs font-semibold text-slate-800">Pending invitation</p>
            <p className="text-[11px] text-slate-500">mia@demoagency.com has not accepted yet.</p>
          </div>
        </div>
        <Button variant="outline" size="sm">Resend invitation</Button>
      </Card>
    </>
  );
}
