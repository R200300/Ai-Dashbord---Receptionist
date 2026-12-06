export default function DashboardLoading() {
  return (
    <div className="animate-pulse">
      <div className="mb-6 h-20 rounded-xl bg-slate-200/60" />
      <div className="mb-6 flex items-end justify-between">
        <div>
          <div className="h-7 w-40 rounded bg-slate-200/70" />
          <div className="mt-2 h-4 w-80 max-w-full rounded bg-slate-200/50" />
        </div>
        <div className="h-9 w-28 rounded-lg bg-slate-200/60" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="h-32 rounded-2xl border border-slate-200/70 bg-white p-4">
            <div className="h-9 w-9 rounded-xl bg-slate-200/70" />
            <div className="mt-4 h-3 w-24 rounded bg-slate-200/60" />
            <div className="mt-2 h-6 w-20 rounded bg-slate-200/70" />
          </div>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="h-80 rounded-2xl border border-slate-200/70 bg-white xl:col-span-2" />
        <div className="h-80 rounded-2xl border border-slate-200/70 bg-white" />
      </div>
    </div>
  );
}
