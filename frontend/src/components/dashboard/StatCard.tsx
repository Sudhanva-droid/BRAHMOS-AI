import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  icon: ReactNode;
}

export function StatCard({ title, value, trend, icon }: StatCardProps) {
  const isPositive = trend.startsWith("+");

  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-800/60 bg-zinc-900/40 p-6 backdrop-blur-xl shadow-lg transition-all hover:border-amber-500/30 group">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest">{title}</p>
          <p className="mt-2 text-2xl font-medium tracking-tight text-zinc-100">
            {value}
          </p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-950 border border-zinc-800 shadow-inner">
          {icon}
        </div>
      </div>
      <div className="mt-4 flex items-center text-sm">
        <span
          className={`font-medium ${
            isPositive ? "text-emerald-400" : "text-rose-400"
          }`}
        >
          {trend}
        </span>
        <span className="ml-2 text-zinc-500">from last month</span>
      </div>
    </div>
  );
}
