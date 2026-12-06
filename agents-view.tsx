"use client";

import { useMemo, useState } from "react";
import {
  Bot,
  CalendarCheck2,
  Languages,
  Mic2,
  PhoneCall,
  Plus,
  Search,
  Settings2,
  X,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { StatusBadge } from "@/components/status-badge";
import { clinics } from "@/lib/demo-data";
import type { Agent } from "@/types";
import { formatDuration } from "@/lib/utils";

export function AgentsView({ initialAgents }: { initialAgents: Agent[] }) {
  const [agentList, setAgentList] = useState(initialAgents);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    clinicId: "clinic-1",
    voice: "Warm & professional",
    language: "English (US)",
  });

  const filtered = useMemo(
    () =>
      agentList.filter((agent) => {
        const matchesQuery = `${agent.name} ${agent.clinicName}`
          .toLowerCase()
          .includes(query.toLowerCase());
        return matchesQuery && (status === "all" || agent.status === status);
      }),
    [agentList, query, status]
  );

  function createAgent(event: React.FormEvent) {
    event.preventDefault();
    if (!form.name.trim()) return;
    const clinic = clinics.find((item) => item.id === form.clinicId);
    const newAgent: Agent = {
      id: `agent-${Date.now()}`,
      name: form.name,
      clinicId: form.clinicId,
      clinicName: clinic?.name ?? "Unassigned",
      voice: form.voice,
      language: form.language,
      status: "draft",
      greeting: `Thank you for calling ${clinic?.name ?? "our office"}. How can I help you?`,
      calls: 0,
      avgDuration: 0,
      bookingRate: 0,
    };
    setAgentList((current) => [newAgent, ...current]);
    setDialogOpen(false);
    setForm({ name: "", clinicId: "clinic-1", voice: "Warm & professional", language: "English (US)" });
  }

  return (
    <>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search agents..." className="pl-9" />
        </div>
        <Select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter agents by status">
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="paused">Paused</option>
          <option value="draft">Draft</option>
        </Select>
        <p className="text-xs text-slate-500 sm:ml-auto">{filtered.length} agents</p>
        <Button onClick={() => setDialogOpen(true)}><Plus className="h-4 w-4" /> Create agent</Button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((agent) => (
          <Card key={agent.id} className="flex flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-blue-100 text-violet-700">
                  <Bot className="h-5 w-5" />
                  <span className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full ring-2 ring-white ${agent.status === "active" ? "bg-emerald-500" : agent.status === "paused" ? "bg-amber-400" : "bg-slate-300"}`} />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">{agent.name}</h3>
                  <p className="mt-0.5 text-[11px] text-slate-500">{agent.clinicName}</p>
                </div>
              </div>
              <StatusBadge status={agent.status} />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
                <Mic2 className="h-3.5 w-3.5 text-violet-500" /> {agent.voice}
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
                <Languages className="h-3.5 w-3.5 text-blue-500" /> {agent.language}
              </div>
            </div>

            <p className="mt-4 line-clamp-2 min-h-[32px] text-[11px] leading-relaxed text-slate-500">
              “{agent.greeting}”
            </p>

            <div className="mt-4 grid grid-cols-3 divide-x divide-slate-100 rounded-lg border border-slate-100 py-3">
              <div className="px-2 text-center">
                <p className="text-lg font-semibold text-slate-900">{agent.calls}</p>
                <p className="text-[10px] text-slate-400">Calls</p>
              </div>
              <div className="px-2 text-center">
                <p className="text-lg font-semibold text-slate-900">{agent.avgDuration ? Math.round(agent.avgDuration / 60) : 0}m</p>
                <p className="text-[10px] text-slate-400">Avg. call</p>
              </div>
              <div className="px-2 text-center">
                <p className="text-lg font-semibold text-slate-900">{agent.bookingRate}%</p>
                <p className="text-[10px] text-slate-400">Booked</p>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <Button variant="outline" size="sm" className="flex-1"><Settings2 className="h-3.5 w-3.5" /> Configure</Button>
              <Button variant={agent.status === "active" ? "ghost" : "secondary"} size="sm">
                {agent.status === "active" ? "Pause" : "Activate"}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-700"><PhoneCall className="h-4 w-4 text-blue-500" /> 2,467 calls handled</div>
          <p className="mt-1.5 text-[11px] text-slate-500">Across five active agents this month.</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-700"><CalendarCheck2 className="h-4 w-4 text-violet-500" /> 625 bookings created</div>
          <p className="mt-1.5 text-[11px] text-slate-500">Appointments requested by AI conversations.</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-700"><Mic2 className="h-4 w-4 text-emerald-500" /> 4m 02s average call</div>
          <p className="mt-1.5 text-[11px] text-slate-500">Across all active clinics.</p>
        </Card>
      </div>

      {dialogOpen ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Create an AI agent</h2>
                <p className="mt-1 text-xs text-slate-500">Configure the basics. Retell AI connection arrives in a later phase.</p>
              </div>
              <button onClick={() => setDialogOpen(false)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100" aria-label="Close dialog"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={createAgent} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">Agent name</label>
                <Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Olivia — Riverbend" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">Assign to clinic</label>
                <Select className="w-full" value={form.clinicId} onChange={(e) => setForm({ ...form, clinicId: e.target.value })}>
                  {clinics.filter((clinic) => clinic.status === "active").map((clinic) => (
                    <option key={clinic.id} value={clinic.id}>{clinic.name}</option>
                  ))}
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Voice</label>
                  <Select className="w-full" value={form.voice} onChange={(e) => setForm({ ...form, voice: e.target.value })}>
                    <option>Warm & professional</option>
                    <option>Friendly & calm</option>
                    <option>Bright & welcoming</option>
                    <option>Confident & concise</option>
                  </Select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Language</label>
                  <Select className="w-full" value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })}>
                    <option>English (US)</option>
                    <option>English + Spanish</option>
                  </Select>
                </div>
              </div>
              <div className="rounded-lg bg-amber-50 px-3 py-2 text-[11px] text-amber-800">
                Phase 1 creates a local draft only. No Retell API call is made and no API key is needed.
              </div>
              <div className="flex justify-end gap-2 pt-1">
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                <Button type="submit">Create draft agent</Button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
