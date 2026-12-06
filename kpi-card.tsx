import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const tones = {
  violet: "bg-violet-50 text-violet-600",
  blue: "bg-blue-50 text-blue-600",
  emerald: "bg-emerald-50 text-emerald-600",
  amber: "bg-amber-50 text-amber-600",
  rose: "bg-rose-50 text-rose-600",
  slate: "bg-slate-100 text-slate-600",
};

export function KpiCard({
  title,
  value,
  description,
  change,
  trend = "up",
  icon: Icon,
  tone = "violet",
}: {
  title: string;
  value: string;
  description: string;
  change?: string;
  trend?: "up" | "down";
  icon: LucideIcon;
  tone?: keyof typeof tones;
}) {
  const TrendIcon = trend === "up" ? ArrowUpRight : ArrowDownRight;

  return (
    <Card className="p-4 transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div className={cn("flex h-9 w-9 items-center justify-center rounded-xl", tones[tone])}>
          <Icon className="h-[18px] w-[18px]" />
        </div>
        {change ? (
          <span
            className={cn(
              "flex items-center gap-0.5 rounded-md px-1.5 py-1 text-[10px] font-semibold",
              trend === "up" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
            )}
          >
            <TrendIcon className="h-3 w-3" />
            {change}
          </span>
        ) : null}
      </div>
      <p className="mt-4 text-[11px] font-medium uppercase tracking-wide text-slate-500">{title}</p>
      <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">{value}</p>
      <p className="mt-1 text-[11px] text-slate-400">{description}</p>
    </Card>
  );
}
