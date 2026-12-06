"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Headphones, Sparkles, X } from "lucide-react";
import { mainNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function AppSidebar({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-[260px] flex-col bg-navy-900 text-slate-300">
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
        <Link href="/dashboard" className="flex items-center gap-3" onClick={onClose}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 text-white shadow-lg shadow-violet-950/30">
            <Headphones className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-[15px] font-semibold tracking-tight text-white">
              Receptionly
            </span>
            <span className="block text-[10px] uppercase tracking-[0.18em] text-slate-500">
              AI Front Desk
            </span>
          </span>
        </Link>
        {onClose ? (
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        ) : null}
      </div>

      <div className="px-4 py-4">
        <button className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-left transition hover:bg-white/10">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/30 to-violet-500/30 text-xs font-bold text-white">
            DA
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-xs font-medium text-white">Demo Agency</span>
            <span className="block text-[10px] text-slate-500">Growth workspace</span>
          </span>
          <Sparkles className="h-3.5 w-3.5 text-violet-400" />
        </button>
      </div>

      <nav className="scrollbar-thin flex-1 overflow-y-auto px-3 pb-4">
        <p className="px-3 pb-2 pt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-600">
          Workspace
        </p>
        <div className="space-y-0.5">
          {mainNav.map((item) => {
            const active =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition",
                  active
                    ? "bg-violet-500/15 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <Icon
                  className={cn(
                    "h-[17px] w-[17px]",
                    active ? "text-violet-300" : "text-slate-500 group-hover:text-slate-300"
                  )}
                />
                <span>{item.label}</span>
                {active ? (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-violet-400" />
                ) : null}
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="rounded-xl bg-gradient-to-br from-violet-600/20 to-blue-600/10 p-3.5 ring-1 ring-white/10">
          <div className="flex items-center gap-2 text-xs font-medium text-white">
            <Sparkles className="h-3.5 w-3.5 text-violet-300" />
            Demo mode
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
            Explore the full interface with synthetic workspace data.
          </p>
        </div>
      </div>
    </aside>
  );
}
