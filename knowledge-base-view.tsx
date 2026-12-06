"use client";

import { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Clock3,
  FileText,
  MapPin,
  MessageSquareText,
  Plus,
  ShieldAlert,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { clinics } from "@/lib/demo-data";

const sections = [
  { id: "overview", label: "Clinic information", icon: BookOpen },
  { id: "services", label: "Services", icon: Stethoscope },
  { id: "hours", label: "Business hours", icon: Clock3 },
  { id: "faqs", label: "FAQs", icon: MessageSquareText },
  { id: "location", label: "Location", icon: MapPin },
  { id: "policies", label: "Appointment policies", icon: FileText },
  { id: "scripts", label: "Approved scripts", icon: Sparkles },
];

export function KnowledgeBaseView() {
  const [clinicId, setClinicId] = useState(clinics[0].id);
  const [activeSection, setActiveSection] = useState("overview");
  const clinic = clinics.find((item) => item.id === clinicId) ?? clinics[0];

  return (
    <>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <select
          value={clinicId}
          onChange={(event) => setClinicId(event.target.value)}
          className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 shadow-sm outline-none focus:border-violet-400"
        >
          {clinics.filter((item) => item.status === "active").map((item) => (
            <option key={item.id} value={item.id}>{item.name}</option>
          ))}
        </select>
        <Badge className="w-fit bg-emerald-50 text-emerald-700">
          <CheckCircle2 className="h-3 w-3" /> Approved knowledge
        </Badge>
        <Button className="sm:ml-auto" size="sm"><Plus className="h-3.5 w-3.5" /> Add document</Button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[240px_1fr]">
        <Card className="h-fit p-2">
          <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400">Knowledge sections</p>
          <div className="space-y-0.5">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs font-medium transition ${activeSection === section.id ? "bg-violet-50 text-violet-700" : "text-slate-600 hover:bg-slate-50"}`}
                >
                  <Icon className="h-4 w-4" /> {section.label}
                </button>
              );
            })}
          </div>
        </Card>

        <div className="space-y-5">
          <Card className="p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-violet-600">Approved source</p>
                <h2 className="mt-1 text-lg font-semibold text-slate-900">{clinic.name}</h2>
                <p className="mt-1 text-xs text-slate-500">Last updated Dec 1, 2026 by Alex Rivera</p>
              </div>
              <Button variant="outline" size="sm">Edit section</Button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-100 p-3">
                <p className="text-[10px] uppercase tracking-wide text-slate-400">Public phone</p>
                <p className="mt-1 text-sm font-medium text-slate-800">{clinic.phone}</p>
              </div>
              <div className="rounded-xl border border-slate-100 p-3">
                <p className="text-[10px] uppercase tracking-wide text-slate-400">Email</p>
                <p className="mt-1 text-sm font-medium text-slate-800">{clinic.email}</p>
              </div>
              <div className="rounded-xl border border-slate-100 p-3">
                <p className="text-[10px] uppercase tracking-wide text-slate-400">Address</p>
                <p className="mt-1 text-sm font-medium text-slate-800">{clinic.address}, {clinic.city}, {clinic.state}</p>
              </div>
              <div className="rounded-xl border border-slate-100 p-3">
                <p className="text-[10px] uppercase tracking-wide text-slate-400">Timezone</p>
                <p className="mt-1 text-sm font-medium text-slate-800">{clinic.timezone}</p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Card className="p-5">
              <h3 className="text-sm font-semibold text-slate-900">Services</h3>
              <p className="mt-1 text-xs text-slate-500">Only these clinic-approved services may be discussed.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {clinic.services.map((service) => (
                  <Badge key={service} className="bg-slate-100 text-slate-600">{service}</Badge>
                ))}
              </div>
            </Card>

            <Card className="p-5">
              <h3 className="text-sm font-semibold text-slate-900">Business hours</h3>
              <p className="mt-1 text-xs text-slate-500">Used when answering hours and scheduling questions.</p>
              <div className="mt-3 space-y-2 text-xs">
                <div className="flex justify-between"><span className="text-slate-500">Monday – Friday</span><span className="font-medium text-slate-700">8:00 AM – 5:00 PM</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Saturday</span><span className="font-medium text-slate-700">Closed</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Sunday</span><span className="font-medium text-slate-700">Closed</span></div>
              </div>
            </Card>
          </div>

          <Card className="p-5">
            <h3 className="text-sm font-semibold text-slate-900">Frequently asked questions</h3>
            <div className="mt-3 divide-y divide-slate-100">
              {[
                ["Do you accept new patients?", "Yes. New patient cleanings are available Monday through Friday."],
                ["Which insurance plans are accepted?", "The agent collects the plan name and routes verification to the front desk. It never guarantees coverage."],
                ["What should I do for a dental emergency?", "The agent offers the next available emergency slot and advises calling 911 for a life-threatening emergency."],
              ].map(([question, answer]) => (
                <div key={question} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-xs font-medium text-slate-800">{question}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-500">{answer}</p>
                </div>
              ))}
            </div>
          </Card>

          <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-semibold">Clinical safety boundary</p>
              <p className="mt-1 leading-relaxed text-amber-800">
                The AI agent may share approved clinic information and help schedule visits. It must not diagnose conditions, recommend treatment, or provide medical advice. Urgent callers are routed to clinic staff or emergency services.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
