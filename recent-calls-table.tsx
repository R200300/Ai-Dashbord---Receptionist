import Link from "next/link";
import { ChevronRight, PhoneIncoming } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/status-badge";
import { recentCalls } from "@/lib/demo-data";
import { formatDateTime, formatDuration } from "@/lib/utils";

export function RecentCallsTable() {
  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between">
        <div>
          <CardTitle>Recent calls</CardTitle>
          <CardDescription>Latest conversations handled by your AI agents</CardDescription>
        </div>
        <Link
          href="/calls"
          className="flex items-center gap-1 text-xs font-medium text-violet-600 hover:text-violet-700"
        >
          View all <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </CardHeader>
      <div className="mt-1">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/60 hover:bg-slate-50/60">
              <TableHead>Caller</TableHead>
              <TableHead>Clinic</TableHead>
              <TableHead>Agent</TableHead>
              <TableHead>Date & time</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Call status</TableHead>
              <TableHead>Booking</TableHead>
              <TableHead className="text-right">Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentCalls.slice(0, 7).map((call) => (
              <TableRow key={call.id}>
                <TableCell>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                      <PhoneIncoming className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-medium text-slate-800">{call.caller}</span>
                  </div>
                </TableCell>
                <TableCell className="text-slate-600">{call.clinicName}</TableCell>
                <TableCell className="text-slate-600">{call.agentName}</TableCell>
                <TableCell className="text-slate-500">{formatDateTime(call.startedAt)}</TableCell>
                <TableCell className="text-slate-600">{formatDuration(call.duration)}</TableCell>
                <TableCell><StatusBadge status={call.status} /></TableCell>
                <TableCell><StatusBadge status={call.booking} /></TableCell>
                <TableCell className="text-right">
                  <Link
                    href="/calls"
                    className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-violet-600 hover:bg-violet-50"
                  >
                    View <ChevronRight className="h-3 w-3" />
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-[11px] text-slate-400">
        <span>Caller numbers are masked for privacy.</span>
        <span>Showing 7 of 2,847 demo calls</span>
      </div>
    </Card>
  );
}
