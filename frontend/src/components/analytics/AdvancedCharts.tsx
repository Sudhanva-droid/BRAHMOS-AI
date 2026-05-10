"use client";

import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ZAxis,
} from "recharts";

const performanceData = [
  { week: "W1", score: 78 },
  { week: "W2", score: 80 },
  { week: "W3", score: 82 },
  { week: "W4", score: 81 },
  { week: "W5", score: 85 },
  { week: "W6", score: 87 },
  { week: "W7", score: 86 },
  { week: "W8", score: 90 },
];

const plagiarismData = [
  { risk: "0-10%", count: 450 },
  { risk: "11-20%", count: 120 },
  { risk: "21-40%", count: 45 },
  { risk: "41-60%", count: 15 },
  { risk: "60%+", count: 4 },
];

const confidenceData = [
  { date: "Oct 1", conf: 92 },
  { date: "Oct 5", conf: 94 },
  { date: "Oct 10", conf: 96 },
  { date: "Oct 15", conf: 95 },
  { date: "Oct 20", conf: 98 },
];

const heatmapData = [
  { subject: "Data Structures", difficulty: 85, students: 120 },
  { subject: "Algorithms", difficulty: 92, students: 115 },
  { subject: "Databases", difficulty: 60, students: 140 },
  { subject: "OS", difficulty: 78, students: 100 },
  { subject: "Networks", difficulty: 65, students: 95 },
];

export function AdvancedCharts() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      
      {/* Semester Performance Trends */}
      <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg p-6">
        <h3 className="text-sm font-medium text-zinc-100">Semester Performance Trends</h3>
        <p className="text-xs font-medium text-zinc-500 mt-1 mb-6 uppercase tracking-widest">
          Average class score over 8 weeks
        </p>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={performanceData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="week" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} dy={10} />
              <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: "#18181b", border: "1px solid rgba(63, 63, 70, 0.6)", borderRadius: "8px" }}
                itemStyle={{ color: "#f4f4f5" }}
                labelStyle={{ color: "#a1a1aa" }}
                cursor={{ stroke: "#3f3f46" }}
              />
              <Area type="monotone" dataKey="score" stroke="#f59e0b" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Subject Difficulty Heatmap (Scatter Proxy) */}
      <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg p-6">
        <h3 className="text-sm font-medium text-zinc-100">Subject Difficulty Matrix</h3>
        <p className="text-xs font-medium text-zinc-500 mt-1 mb-6 uppercase tracking-widest">
          Difficulty vs Student Volume
        </p>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 5, right: 20, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="subject" type="category" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} dy={10} />
              <YAxis dataKey="difficulty" type="number" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
              <ZAxis dataKey="students" range={[100, 500]} />
              <Tooltip
                cursor={{ strokeDasharray: "3 3" }}
                contentStyle={{ backgroundColor: "#18181b", border: "1px solid rgba(63, 63, 70, 0.6)", borderRadius: "8px" }}
                itemStyle={{ color: "#f4f4f5" }}
              />
              <Scatter name="Subjects" data={heatmapData} fill="#10b981" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Plagiarism Risk Distribution */}
      <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg p-6">
        <h3 className="text-sm font-medium text-zinc-100">Plagiarism Risk Distribution</h3>
        <p className="text-xs font-medium text-zinc-500 mt-1 mb-6 uppercase tracking-widest">
          Semantic Similarity Buckets
        </p>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={plagiarismData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="risk" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} dy={10} />
              <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: "#18181b", border: "1px solid rgba(63, 63, 70, 0.6)", borderRadius: "8px" }}
                itemStyle={{ color: "#f4f4f5" }}
                cursor={{ fill: "rgba(39, 39, 42, 0.4)" }}
              />
              <Bar dataKey="count" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Confidence Trends */}
      <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg p-6">
        <h3 className="text-sm font-medium text-zinc-100">AI Confidence Index</h3>
        <p className="text-xs font-medium text-zinc-500 mt-1 mb-6 uppercase tracking-widest">
          Model accuracy & confidence over time
        </p>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={confidenceData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="date" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} dy={10} />
              <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} domain={['auto', 100]} />
              <Tooltip
                contentStyle={{ backgroundColor: "#18181b", border: "1px solid rgba(63, 63, 70, 0.6)", borderRadius: "8px" }}
                itemStyle={{ color: "#f4f4f5" }}
                cursor={{ stroke: "#3f3f46", strokeDasharray: "3 3" }}
              />
              <Line type="monotone" dataKey="conf" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: "#3b82f6", strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
