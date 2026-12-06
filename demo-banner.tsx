import { FlaskConical } from "lucide-react";

export function DemoBanner() {
  return (
    <div className="mb-6 flex flex-col gap-2 rounded-xl border border-violet-200 bg-violet-50/70 px-4 py-3 text-sm text-violet-900 sm:flex-row sm:items-center">
      <div className="flex items-center gap-2 font-medium">
        <FlaskConical className="h-4 w-4 shrink-0" />
        Demo workspace
      </div>
      <p className="text-violet-700 sm:border-l sm:border-violet-200 sm:pl-3">
        All data on this screen is synthetic. No Retell AI, Supabase or billing account is connected yet.
      </p>
    </div>
  );
}
