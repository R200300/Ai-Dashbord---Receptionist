"use client";

import { useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Download,
  PhoneIncoming,
  Search,
  X,
} from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { StatusBadge } from "@/components/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDateTime, formatDuration } from "@/lib/utils";
import type { CallLog } from "@/types";

const PAGE_SIZE = 8;

export function CallsView({ initialCalls }: { initialCalls: CallLog[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [clinic, setClinic] = useState("all");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<CallLog | null>(null);

  const clinicNames = Array.from(new Set(initialCalls.map((call) => call.clinicName)));

  const filtered = useMemo(
    () =>
      initialCalls.filter((call) => {
        const matchesQuery = `${call.caller} ${call.clinicName} ${call.agentName}`
          .toLowerCase()
          .includes(query.toLowerCase());
        const matchesStatus = status === "all" || call.status === status;
        const matchesClinic = clinic === "all" || call.clinicName === clinic;
        return matchesQuery && matchesStatus && matchesClinic;
      }),
    [initialCalls, query, status, clinic]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function updateFilter(setter: (value: string) => void, value: string) {
    setter(value);
    setPage(1);
  }

  return (
    <>
      <Card>
        <CardHeader className="gap-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>All calls</CardTitle>
              <CardDescription>Search, filter and review AI-handled conversations.</CardDescription>
            </div>
            <Button variant="outline" size="sm"><Download className="h-3.5 w-3.5" /> Export CSV</Button>
          </div>
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input
                value={query}
                onChange={(event) => updateFilter(setQuery, event.target.value)}
                placeholder="Search by caller, clinic or agent..."
                className="pl-9"
              />
            </div>
            <Select value={clinic} onChange={(event) => updateFilter(setClinic, event.target.value)} aria-label="Filter by clinic">
              <option value="all">All clinics</option>
              {clinicNames.map((name) => <option key={name}>{name}</option>)}
            </Select>
            <Select value={status} onChange={(event) => updateFilter(setStatus, event.target.value)} aria-label="Filter by call status">
              <option value="all">All outcomes</option>
              <option value="answered">Answered</option>
              <option value="missed">Missed</option>
              <option value="voicemail">Voicemail</option>
            </Select>
            <button className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-600 hover:bg-slate-50">
              <CalendarDays className="h-3.5 w-3.5 text-slate-400" /> Nov 19 – Dec 2
            </button>
          </div>
        </CardHeader>

        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/60 hover:bg-slate-50/60">
              <TableHead>Caller</TableHead>
              <TableHead>Clinic</TableHead>
              <TableHead>Agent</TableHead>
              <TableHead>Started</TableHead>
              <TableHead>Ended</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Outcome</TableHead>
              <TableHead>Appointment</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visible.map((call) => (
              <TableRow key={call.id}>
                <TableCell>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500"><PhoneIncoming className="h-3.5 w-3.5" /></span>
                    <span className="font-medium text-slate-800">{call.caller}</span>
                  </div>
                </TableCell>
                <TableCell className="text-slate-600">{call.clinicName}</TableCell>
                <TableCell className="text-slate-600">{call.agentName}</TableCell>
                <TableCell className="text-slate-500">{formatDateTime(call.startedAt)}</TableCell>
                <TableCell className="text-slate-500">{formatDateTime(call.endedAt)}</TableCell>
                <TableCell className="text-slate-600">{formatDuration(call.duration)}</TableCell>
                <TableCell><StatusBadge status={call.status} /></TableCell>
                <TableCell><StatusBadge status={call.booking} /></TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" onClick={() => setSelected(call)}>Details</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>Showing {visible.length ? (safePage - 1) * PAGE_SIZE + 1 : 0}–{Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length} calls</span>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon" disabled={safePage === 1} onClick={() => setPage((current) => Math.max(1, current - 1))} aria-label="Previous page">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="px-3 text-slate-600">Page {safePage} of {totalPages}</span>
            <Button variant="outline" size="icon" disabled={safePage === totalPages} onClick={() => setPage((current) => Math.min(totalPages, current + 1))} aria-label="Next page">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>

      {selected ? (
        <div className="fixed inset-0 z-[60] flex justify-end bg-slate-950/40 backdrop-blur-sm">
          <button className="absolute inset-0" onClick={() => setSelected(null)} aria-label="Close details" />
          <aside className="relative h-full w-full max-w-md animate-fade-in overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-violet-600">Call details</p>
                <h2 className="mt-1 text-lg font-semibold text-slate-900">{selected.caller}</h2>
                <p className="text-xs text-slate-500">{formatDateTime(selected.startedAt)} · {selected.clinicName}</p>
              </div>
              <button onClick={() => setSelected(null)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100" aria-label="Close"><X className="h-5 w-5" /></button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-[10px] uppercase tracking-wide text-slate-400">Duration</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">{formatDuration(selected.duration)}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-[10px] uppercase tracking-wide text-slate-400">Agent</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">{selected.agentName}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <StatusBadge status={selected.status} />
              <StatusBadge status={selected.booking} />
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-semibold text-slate-900">AI call summary</h3>
              <p className="mt-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs leading-relaxed text-slate-600">{selected.summary}</p>
            </div>

            <div className="mt-5 rounded-xl border border-amber-100 bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-800">
              Demo summary only. No real recording or transcript is available in Phase 1.
            </div>

            <Button className="mt-6 w-full" variant="outline" disabled={!selected.recordingAvailable}>
              {selected.recordingAvailable ? "Recording available after Retell connection" : "No recording available"}
            </Button>
          </aside>
        </div>
      ) : null}
    </>
  );
}
