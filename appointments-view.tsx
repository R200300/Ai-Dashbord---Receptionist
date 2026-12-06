"use client";

import { useMemo, useState } from "react";
import { CalendarPlus, Clock3, RefreshCw, Search, XCircle } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { StatusBadge } from "@/components/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/utils";
import type { Appointment } from "@/types";

export function AppointmentsView({ initialAppointments }: { initialAppointments: Appointment[] }) {
  const [items, setItems] = useState(initialAppointments);
  const [query, setQuery] = useState("");
  const [clinic, setClinic] = useState("all");
  const [status, setStatus] = useState("all");

  const clinicNames = Array.from(new Set(items.map((item) => item.clinicName)));

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        const matchesQuery = `${item.patient} ${item.phone} ${item.type}`
          .toLowerCase()
          .includes(query.toLowerCase());
        return (
          matchesQuery &&
          (clinic === "all" || item.clinicName === clinic) &&
          (status === "all" || item.status === status)
        );
      }),
    [items, query, clinic, status]
  );

  function cancelAppointment(id: string) {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, status: "cancelled" } : item))
    );
  }

  function rescheduleAppointment(id: string) {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, status: "pending", time: "Time awaiting confirmation" } : item))
    );
  }

  return (
    <>
      <div className="mb-4 flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-3 text-[11px] leading-relaxed text-blue-800">
        <Clock3 className="mt-0.5 h-4 w-4 shrink-0" />
        Demo statuses are synthetic. In production, an appointment is only marked confirmed after the scheduling provider returns a successful confirmation.
      </div>

      <Card>
        <CardHeader className="gap-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Appointment requests</CardTitle>
              <CardDescription>Track bookings created by the AI receptionist and clinic staff.</CardDescription>
            </div>
            <Button size="sm"><CalendarPlus className="h-3.5 w-3.5" /> New appointment</Button>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search patient or appointment type..." className="pl-9" />
            </div>
            <Select value={clinic} onChange={(e) => setClinic(e.target.value)} aria-label="Filter by clinic">
              <option value="all">All clinics</option>
              {clinicNames.map((name) => <option key={name}>{name}</option>)}
            </Select>
            <Select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by appointment status">
              <option value="all">All statuses</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </Select>
            <Input type="date" className="w-full sm:w-[150px]" defaultValue="2026-12-02" aria-label="Appointment date" />
          </div>
        </CardHeader>

        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/60 hover:bg-slate-50/60">
              <TableHead>Patient</TableHead>
              <TableHead>Clinic</TableHead>
              <TableHead>Date & time</TableHead>
              <TableHead>Appointment type</TableHead>
              <TableHead>Source</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((appointment) => (
              <TableRow key={appointment.id}>
                <TableCell>
                  <p className="font-medium text-slate-800">{appointment.patient}</p>
                  <p className="text-[11px] text-slate-400">{appointment.phone}</p>
                </TableCell>
                <TableCell className="text-slate-600">{appointment.clinicName}</TableCell>
                <TableCell>
                  <p className="text-slate-700">{formatDate(appointment.date)}</p>
                  <p className="text-[11px] text-slate-400">{appointment.time}</p>
                </TableCell>
                <TableCell className="text-slate-600">{appointment.type}</TableCell>
                <TableCell className="text-slate-500">{appointment.source}</TableCell>
                <TableCell><StatusBadge status={appointment.status} /></TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="sm" onClick={() => rescheduleAppointment(appointment.id)} disabled={appointment.status === "cancelled"}>
                      <RefreshCw className="h-3 w-3" /> Reschedule
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50 hover:text-red-700" onClick={() => cancelAppointment(appointment.id)} disabled={appointment.status === "cancelled"}>
                      <XCircle className="h-3 w-3" /> Cancel
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="flex flex-col gap-2 border-t border-slate-100 px-5 py-3 text-[11px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>{filtered.length} appointments shown</span>
          <span>Patient details shown are synthetic and minimized for privacy.</span>
        </div>
      </Card>
    </>
  );
}
