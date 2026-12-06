import {
  Bot,
  CalendarDays,
  CalendarRange,
  CreditCard,
  Database,
  MessageCircle,
  Plug,
  ShieldCheck,
} from "lucide-react";
import { DemoBanner } from "@/components/demo-banner";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/status-badge";
import { integrations } from "@/lib/demo-data";

const icons = {
  retell: Bot,
  supabase: Database,
  calcom: CalendarRange,
  "google-calendar": CalendarDays,
  whatsapp: MessageCircle,
  stripe: CreditCard,
};

export default function IntegrationsPage() {
  return (
    <>
      <DemoBanner />
      <PageHeader
        title="Integrations"
        description="Connect the services that power voice, scheduling, data, messaging and billing."
        actions={
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-500">
            <Plug className="h-3.5 w-3.5" /> 0 live connections
          </div>
        }
      />

      <div className="mb-5 flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600 shadow-sm">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
        <p>
          Nothing on this page is connected to a real account. An integration will only show “Connected” after secure authentication and a successful test request from the server.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {integrations.map((integration) => {
          const Icon = icons[integration.id as keyof typeof icons] ?? Plug;
          return (
            <Card key={integration.id} className="flex flex-col p-5">
              <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-50 to-blue-50 text-violet-600 ring-1 ring-violet-100">
                  <Icon className="h-5 w-5" />
                </span>
                <StatusBadge status={integration.status} />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-slate-900">{integration.name}</h3>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-slate-400">{integration.category}</p>
              <p className="mt-3 min-h-[36px] text-xs leading-relaxed text-slate-500">{integration.description}</p>

              <div className="mt-4 rounded-lg bg-slate-50 px-3 py-2 text-[10px] leading-relaxed text-slate-500">
                {integration.status === "demo"
                  ? "Interface preview only. Credentials are not configured."
                  : "No credentials configured. Connect in a later phase."}
              </div>

              <Button
                variant={integration.status === "demo" ? "outline" : "secondary"}
                size="sm"
                className="mt-4 w-full"
                disabled
              >
                {integration.status === "demo" ? "Preview configuration" : "Connect integration"}
              </Button>
            </Card>
          );
        })}
      </div>

      <Card className="mt-6 p-5">
        <h3 className="text-sm font-semibold text-slate-900">How secure connections will work</h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            ["1. Authenticate", "An administrator authorizes the service through OAuth or a server-side API key."],
            ["2. Test safely", "The backend performs a small read-only test and validates the response."],
            ["3. Mark connected", "Only a successful test changes the status. Secrets never reach the browser."],
          ].map(([title, text]) => (
            <div key={title} className="rounded-xl border border-slate-100 p-3.5">
              <p className="text-xs font-semibold text-slate-800">{title}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
