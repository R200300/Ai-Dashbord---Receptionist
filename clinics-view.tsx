"use client";

import { useMemo, useState } from "react";
import {
  Building2,
  Mail,
  MapPin,
  Phone,
  Plus,
  Search,
  Settings2,
  Users,
  X,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { StatusBadge } from "@/components/status-badge";
import type { Clinic } from "@/types";

export function ClinicsView({ initialClinics }: { initialClinics: Clinic[] }) {
  const [clinicList, setClinicList] = useState(initialClinics);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    state: "",
    timezone: "America/Chicago",
    appointmentDuration: "45",
  });

  const filtered = useMemo(
    () =>
      clinicList.filter((clinic) => {
        const matchesQuery = `${clinic.name} ${clinic.city} ${clinic.state}`
          .toLowerCase()
          .includes(query.toLowerCase());
        const matchesStatus = status === "all" || clinic.status === status;
        return matchesQuery && matchesStatus;
      }),
    [clinicList, query, status]
  );

  function addClinic(event: React.FormEvent) {
    event.preventDefault();
    if (!form.name.trim()) return;
    const newClinic: Clinic = {
      id: `clinic-${Date.now()}`,
      name: form.name,
      email: form.email || "frontdesk@example.com",
      phone: form.phone || "(555) 555-0100",
      address: "Address to be added",
      city: form.city || "City",
      state: form.state || "ST",
      timezone: form.timezone,
      status: "active",
      agentId: null,
      services: ["Cleanings"],
      appointmentDuration: Number(form.appointmentDuration),
      businessHours: "Mon–Fri, 8:00 AM – 5:00 PM",
      monthlyCalls: 0,
      answerRate: 0,
    };
    setClinicList((current) => [newClinic, ...current]);
    setDialogOpen(false);
    setForm({ name: "", email: "", phone: "", city: "", state: "", timezone: "America/Chicago", appointmentDuration: "45" });
  }

  return (
    <>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search clinics..."
            className="pl-9"
          />
        </div>
        <Select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status">
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </Select>
        <p className="text-xs text-slate-500 sm:ml-auto">{filtered.length} clinics</p>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="h-4 w-4" /> Add clinic
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((clinic) => (
          <Card key={clinic.id} className="flex flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-50 to-blue-50 text-violet-600 ring-1 ring-violet-100">
                  <Building2 className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">{clinic.name}</h3>
                  <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                    <MapPin className="h-3 w-3" /> {clinic.city}, {clinic.state}
                  </p>
                </div>
              </div>
              <StatusBadge status={clinic.status} />
            </div>

            <div className="mt-4 space-y-2 border-y border-slate-100 py-3 text-xs text-slate-500">
              <p className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-slate-400" /> {clinic.email}</p>
              <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-slate-400" /> {clinic.phone}</p>
              <p className="flex items-center gap-2"><Users className="h-3.5 w-3.5 text-slate-400" /> {clinic.businessHours}</p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-[10px] uppercase tracking-wide text-slate-400">Calls this month</p>
                <p className="mt-1 text-base font-semibold text-slate-900">{clinic.monthlyCalls}</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <p className="text-[10px] uppercase tracking-wide text-slate-400">Answer rate</p>
                <p className="mt-1 text-base font-semibold text-slate-900">{clinic.answerRate}%</p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {clinic.services.slice(0, 3).map((service) => (
                <span key={service} className="rounded-md bg-violet-50 px-2 py-1 text-[10px] font-medium text-violet-700">
                  {service}
                </span>
              ))}
              {clinic.services.length > 3 ? (
                <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] text-slate-500">
                  +{clinic.services.length - 3}
                </span>
              ) : null}
            </div>

            <div className="mt-5 flex items-center gap-2">
              <Button variant="outline" size="sm" className="flex-1">
                <Settings2 className="h-3.5 w-3.5" /> Manage
              </Button>
              <Button variant="ghost" size="sm" className="flex-1">View calls</Button>
            </div>
          </Card>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Card className="mt-4 flex flex-col items-center justify-center p-12 text-center">
          <Building2 className="h-8 w-8 text-slate-300" />
          <p className="mt-3 text-sm font-medium text-slate-700">No clinics found</p>
          <p className="mt-1 text-xs text-slate-500">Try a different search or add your first clinic.</p>
        </Card>
      ) : null}

      {dialogOpen ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Add a clinic</h2>
                <p className="mt-1 text-xs text-slate-500">Create a demo clinic. Data stays in this browser session.</p>
              </div>
              <button onClick={() => setDialogOpen(false)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100" aria-label="Close dialog">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={addClinic} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">Clinic name</label>
                <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Riverbend Dental" />
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Email</label>
                  <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="frontdesk@clinic.com" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Phone</label>
                  <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="(555) 555-0100" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">City</label>
                  <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Austin" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">State</label>
                  <Input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} placeholder="TX" maxLength={2} />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Timezone</label>
                  <Select className="w-full" value={form.timezone} onChange={(e) => setForm({ ...form, timezone: e.target.value })}>
                    <option value="America/New_York">Eastern</option>
                    <option value="America/Chicago">Central</option>
                    <option value="America/Denver">Mountain</option>
                    <option value="America/Los_Angeles">Pacific</option>
                  </Select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Appointment duration</label>
                  <Select className="w-full" value={form.appointmentDuration} onChange={(e) => setForm({ ...form, appointmentDuration: e.target.value })}>
                    <option value="30">30 minutes</option>
                    <option value="45">45 minutes</option>
                    <option value="60">60 minutes</option>
                  </Select>
                </div>
              </div>
              <div className="rounded-lg bg-amber-50 px-3 py-2 text-[11px] text-amber-800">
                This clinic is added to the local demo list only. It is not saved to a database in Phase 1.
              </div>
              <div className="flex justify-end gap-2 pt-1">
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                <Button type="submit">Create clinic</Button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
