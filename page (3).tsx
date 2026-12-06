import { Building2, Bell, DollarSign, LockKeyhole, Save, ShieldCheck } from "lucide-react";
import { DemoBanner } from "@/components/demo-banner";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export default function SettingsPage() {
  return (
    <>
      <DemoBanner />
      <PageHeader
        title="Settings"
        description="Manage your agency profile, default pricing, notifications and security preferences."
      />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="space-y-5 xl:col-span-2">
          <Card className="p-5">
            <div className="flex items-center gap-2"><Building2 className="h-4 w-4 text-violet-500" /><h2 className="text-sm font-semibold text-slate-900">Agency profile</h2></div>
            <p className="mt-1 text-xs text-slate-500">This information appears on client-facing documents and emails.</p>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">Agency name</label>
                <Input defaultValue="Demo Agency" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">Primary contact email</label>
                <Input type="email" defaultValue="alex@demoagency.com" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">Support phone</label>
                <Input defaultValue="(512) 555-0100" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">Default timezone</label>
                <Select className="w-full" defaultValue="America/Chicago">
                  <option value="America/New_York">Eastern</option>
                  <option value="America/Chicago">Central</option>
                  <option value="America/Denver">Mountain</option>
                  <option value="America/Los_Angeles">Pacific</option>
                </Select>
              </div>
            </div>
            <div className="mt-4 flex justify-end"><Button size="sm"><Save className="h-3.5 w-3.5" /> Save changes</Button></div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center gap-2"><DollarSign className="h-4 w-4 text-emerald-500" /><h2 className="text-sm font-semibold text-slate-900">Pricing configuration</h2></div>
            <p className="mt-1 text-xs text-slate-500">Set the default setup fee, subscription price and included minutes for new clinics.</p>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">One-time setup fee</label>
                <div className="relative"><span className="absolute left-3 top-2.5 text-xs text-slate-400">$</span><Input defaultValue="750" className="pl-7" /></div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">Monthly subscription</label>
                <div className="relative"><span className="absolute left-3 top-2.5 text-xs text-slate-400">$</span><Input defaultValue="299" className="pl-7" /></div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">Included minutes / month</label>
                <Input defaultValue="1000" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">Extra minute rate</label>
                <div className="relative"><span className="absolute left-3 top-2.5 text-xs text-slate-400">$</span><Input defaultValue="0.07" className="pl-7" /></div>
              </div>
            </div>
            <div className="mt-4 flex justify-end"><Button size="sm"><Save className="h-3.5 w-3.5" /> Save pricing</Button></div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center gap-2"><Bell className="h-4 w-4 text-blue-500" /><h2 className="text-sm font-semibold text-slate-900">Notifications</h2></div>
            <div className="mt-4 divide-y divide-slate-100">
              {[
                ["Missed call alerts", "Email me when a clinic misses an unusual number of calls.", true],
                ["Usage threshold alerts", "Notify at 80% and 100% of monthly included minutes.", true],
                ["Weekly performance digest", "A Monday summary of calls, bookings and agent performance.", true],
                ["New appointment notifications", "Email the front desk whenever the AI books an appointment.", false],
              ].map(([title, description, enabled]) => (
                <div key={String(title)} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  <div>
                    <p className="text-xs font-medium text-slate-800">{title}</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">{description}</p>
                  </div>
                  <button aria-label={`Toggle ${title}`} className={`relative mt-1 h-5 w-9 shrink-0 rounded-full transition ${enabled ? "bg-violet-600" : "bg-slate-200"}`}>
                    <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition ${enabled ? "left-[18px]" : "left-0.5"}`} />
                  </button>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-5">
          <Card className="p-5">
            <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-500" /><h2 className="text-sm font-semibold text-slate-900">Security</h2></div>
            <div className="mt-4 space-y-3">
              <div className="rounded-xl border border-slate-100 p-3">
                <p className="text-xs font-medium text-slate-800">Two-factor authentication</p>
                <p className="mt-1 text-[11px] text-slate-500">Required for owners and admins in production.</p>
                <Button variant="outline" size="sm" className="mt-2 w-full" disabled>Set up in auth phase</Button>
              </div>
              <div className="rounded-xl border border-slate-100 p-3">
                <p className="text-xs font-medium text-slate-800">Session timeout</p>
                <Select className="mt-2 w-full" defaultValue="60"><option value="30">30 minutes</option><option value="60">60 minutes</option><option value="120">2 hours</option></Select>
              </div>
              <div className="rounded-xl border border-slate-100 p-3">
                <p className="text-xs font-medium text-slate-800">Audit logs</p>
                <p className="mt-1 text-[11px] text-slate-500">Administrative actions will be recorded server-side.</p>
              </div>
            </div>
          </Card>

          <Card className="border-red-100 p-5">
            <div className="flex items-center gap-2"><LockKeyhole className="h-4 w-4 text-red-500" /><h2 className="text-sm font-semibold text-slate-900">Danger zone</h2></div>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-500">Deleting the workspace permanently removes clinics, calls and knowledge base data. This action requires owner confirmation.</p>
            <Button variant="destructive" size="sm" className="mt-3 w-full" disabled>Delete workspace</Button>
          </Card>
        </div>
      </div>
    </>
  );
}
