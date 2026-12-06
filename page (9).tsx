import { CheckCircle2, CreditCard, Download, Gauge, ReceiptText, Zap } from "lucide-react";
import { DemoBanner } from "@/components/demo-banner";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { invoices } from "@/lib/demo-data";
import { formatCurrency } from "@/lib/utils";

export default function BillingPage() {
  return (
    <>
      <DemoBanner />
      <PageHeader
        title="Billing & Usage"
        description="Review your subscription, monthly minutes, estimated AI usage and invoice history."
        actions={<Button variant="outline"><CreditCard className="h-4 w-4" /> Manage plan</Button>}
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-violet-600">Current subscription</p>
              <h2 className="mt-1 text-xl font-semibold text-slate-900">Agency Growth</h2>
              <p className="mt-1 text-xs text-slate-500">Up to 10 clinics · 25,000 included minutes · Priority support</p>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-2xl font-semibold text-slate-900">$499<span className="text-sm font-normal text-slate-500">/mo</span></p>
              <p className="text-[11px] text-slate-400">Demo plan · renews Jan 1, 2027</p>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-700">Monthly usage</span>
              <span className="text-slate-500">18,432 of 25,000 minutes</span>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[74%] rounded-full bg-gradient-to-r from-violet-500 to-blue-500" />
            </div>
            <div className="mt-2 flex justify-between text-[10px] text-slate-400">
              <span>74% used</span>
              <span>6,568 minutes remaining</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["Included minutes", "25,000"],
              ["Extra minutes", "0"],
              ["Overage rate", "$0.07/min"],
              ["Estimated usage", "$921.60"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-slate-50 p-3">
                <p className="text-[10px] text-slate-400">{label}</p>
                <p className="mt-1 text-sm font-semibold text-slate-800">{value}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"><CheckCircle2 className="h-4 w-4" /></span>
            <div>
              <p className="text-xs font-semibold text-slate-900">Payment method</p>
              <p className="text-[10px] text-slate-400">Demo placeholder</p>
            </div>
          </div>
          <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-700">Visa ending in 4242</p>
            <p className="mt-1 text-[11px] text-slate-400">Expires 08/29</p>
          </div>
          <Button variant="outline" size="sm" className="mt-3 w-full">Update payment method</Button>
          <div className="mt-5 border-t border-slate-100 pt-4">
            <div className="flex items-center gap-2 text-xs text-slate-600"><Gauge className="h-4 w-4 text-violet-500" /> Usage alerts enabled</div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-400">Notify the agency owner at 80% and 100% of included minutes.</p>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Invoice history</h3>
              <p className="mt-1 text-xs text-slate-500">Demo invoices for interface preview only.</p>
            </div>
            <ReceiptText className="h-4 w-4 text-slate-400" />
          </div>
          <div className="mt-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Period</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">PDF</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell className="font-medium text-slate-800">{invoice.id}</TableCell>
                    <TableCell className="text-slate-600">{invoice.period}</TableCell>
                    <TableCell className="text-slate-500">{invoice.date}</TableCell>
                    <TableCell className="text-slate-700">{formatCurrency(invoice.amount)}</TableCell>
                    <TableCell><StatusBadge status={invoice.status} /></TableCell>
                    <TableCell className="text-right"><Button variant="ghost" size="sm"><Download className="h-3 w-3" /> PDF</Button></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-2"><Zap className="h-4 w-4 text-violet-500" /><h3 className="text-sm font-semibold text-slate-900">Plan management</h3></div>
          <p className="mt-2 text-xs leading-relaxed text-slate-500">Pricing is configurable by an agency administrator in Settings. Stripe billing is not connected in Phase 1.</p>
          <div className="mt-4 space-y-2">
            {["Change plan", "Buy extra minutes", "Download tax documents"].map((action) => (
              <button key={action} className="flex w-full items-center justify-between rounded-lg border border-slate-100 px-3 py-2.5 text-xs text-slate-600 hover:bg-slate-50">
                {action} <span className="text-slate-300">›</span>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
