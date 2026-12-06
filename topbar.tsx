"use client";

import { usePathname } from "next/navigation";
import { Bell, ChevronDown, Menu, Search } from "lucide-react";
import { mainNav } from "@/lib/navigation";

export function Topbar({ onMenu }: { onMenu: () => void }) {
  const pathname = usePathname();
  const title =
    mainNav.find((item) =>
      item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href)
    )?.label ?? "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <button
        onClick={onMenu}
        className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        aria-label="Open navigation"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="hidden min-w-0 sm:block">
        <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">Workspace</p>
        <p className="truncate text-sm font-semibold text-slate-900">{title}</p>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button className="hidden h-9 w-56 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/80 px-3 text-xs text-slate-400 transition hover:border-slate-300 hover:bg-white md:flex">
          <Search className="h-3.5 w-3.5" />
          Search calls, clinics...
          <kbd className="ml-auto rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] text-slate-400">
            ⌘K
          </kbd>
        </button>

        <button className="relative rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900" aria-label="Notifications">
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-violet-500 ring-2 ring-white" />
        </button>

        <div className="mx-1 hidden h-7 w-px bg-slate-200 sm:block" />

        <button className="flex items-center gap-2 rounded-lg p-1.5 transition hover:bg-slate-100">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 text-xs font-semibold text-white">
            AR
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-xs font-semibold text-slate-900">Alex Rivera</span>
            <span className="block text-[10px] text-slate-500">Agency owner</span>
          </span>
          <ChevronDown className="hidden h-3.5 w-3.5 text-slate-400 sm:block" />
        </button>
      </div>
    </header>
  );
}
