"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  agentPerformance,
  bookingTrend,
  dailyCallVolume,
  durationDistribution,
} from "@/lib/demo-data";

const axisStyle = { fontSize: 10, fill: "#94a3b8" };
const tooltipStyle = {
  borderRadius: 10,
  border: "1px solid #e2e8f0",
  boxShadow: "0 8px 24px rgba(15,23,42,.08)",
  fontSize: 12,
};

export function CallVolumeChart() {
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={dailyCallVolume} margin={{ top: 10, right: 8, left: -22, bottom: 0 }}>
          <defs>
            <linearGradient id="callsFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.22} />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eef2f7" />
          <XAxis dataKey="date" tickLine={false} axisLine={false} tick={axisStyle} dy={8} />
          <YAxis tickLine={false} axisLine={false} tick={axisStyle} />
          <Tooltip contentStyle={tooltipStyle} />
          <Area
            type="monotone"
            dataKey="calls"
            stroke="#7c3aed"
            strokeWidth={2.5}
            fill="url(#callsFill)"
            activeDot={{ r: 4, strokeWidth: 2, fill: "#fff" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function AnsweredMissedChart() {
  const data = [
    { name: "Answered", value: 2412, color: "#10b981" },
    { name: "Missed", value: 318, color: "#f43f5e" },
    { name: "Voicemail", value: 117, color: "#3b82f6" },
  ];

  return (
    <div className="flex h-[260px] flex-col items-center justify-center sm:flex-row">
      <div className="relative h-[190px] w-[190px] shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius={62}
              outerRadius={84}
              paddingAngle={3}
              stroke="none"
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-semibold text-slate-900">84.7%</span>
          <span className="text-[10px] uppercase tracking-wide text-slate-400">Answer rate</span>
        </div>
      </div>
      <div className="mt-3 space-y-2.5 sm:ml-5 sm:mt-0">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full" style={{ background: item.color }} />
            <span className="text-xs text-slate-500">{item.name}</span>
            <span className="ml-auto text-xs font-semibold text-slate-800">
              {item.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BookingTrendChart() {
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={bookingTrend} margin={{ top: 10, right: 8, left: -22, bottom: 0 }} barGap={6}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eef2f7" />
          <XAxis dataKey="week" tickLine={false} axisLine={false} tick={axisStyle} dy={8} />
          <YAxis tickLine={false} axisLine={false} tick={axisStyle} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "#f8fafc" }} />
          <Bar dataKey="requests" fill="#dbeafe" radius={[4, 4, 0, 0]} />
          <Bar dataKey="bookings" fill="#7c3aed" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CallDurationChart() {
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={durationDistribution} margin={{ top: 10, right: 8, left: -22, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eef2f7" />
          <XAxis dataKey="range" tickLine={false} axisLine={false} tick={axisStyle} dy={8} />
          <YAxis tickLine={false} axisLine={false} tick={axisStyle} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "#f8fafc" }} />
          <Bar dataKey="calls" fill="#3b82f6" radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function AgentPerformanceChart() {
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={agentPerformance}
          layout="vertical"
          margin={{ top: 4, right: 16, left: 2, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#eef2f7" />
          <XAxis type="number" tickLine={false} axisLine={false} tick={axisStyle} />
          <YAxis
            type="category"
            dataKey="name"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "#64748b" }}
            width={52}
          />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "#f8fafc" }} />
          <Bar dataKey="calls" fill="#7c3aed" radius={[0, 5, 5, 0]} barSize={16} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ClinicPerformanceChart() {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={agentPerformance} margin={{ top: 10, right: 8, left: -22, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eef2f7" />
          <XAxis dataKey="name" tickLine={false} axisLine={false} tick={axisStyle} dy={8} />
          <YAxis tickLine={false} axisLine={false} tick={axisStyle} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "#f8fafc" }} />
          <Bar dataKey="calls" fill="#3b82f6" radius={[5, 5, 0, 0]} />
          <Line type="monotone" dataKey="bookings" stroke="#7c3aed" strokeWidth={2.5} dot={{ r: 3 }} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
