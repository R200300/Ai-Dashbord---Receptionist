import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  active: "bg-emerald-50 text-emerald-700",
  inactive: "bg-slate-100 text-slate-600",
  paused: "bg-amber-50 text-amber-700",
  draft: "bg-slate-100 text-slate-600",
  answered: "bg-emerald-50 text-emerald-700",
  missed: "bg-red-50 text-red-700",
  voicemail: "bg-blue-50 text-blue-700",
  booked: "bg-violet-50 text-violet-700",
  none: "bg-slate-100 text-slate-600",
  cancelled: "bg-red-50 text-red-700",
  confirmed: "bg-emerald-50 text-emerald-700",
  pending: "bg-amber-50 text-amber-700",
  completed: "bg-blue-50 text-blue-700",
  connected: "bg-emerald-50 text-emerald-700",
  not_connected: "bg-slate-100 text-slate-600",
  demo: "bg-violet-50 text-violet-700",
  paid: "bg-emerald-50 text-emerald-700",
  open: "bg-amber-50 text-amber-700",
};

const labels: Record<string, string> = {
  not_connected: "Not connected",
  voicemail: "Voicemail",
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  return (
    <Badge className={cn(styles[status] ?? "bg-slate-100 text-slate-600", className)}>
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {labels[status] ?? status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
}
