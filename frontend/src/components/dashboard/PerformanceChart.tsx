"use client";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const evaluationData = [
  { name: "Mon", score: 82, completion: 40 },
  { name: "Tue", score: 85, completion: 55 },
  { name: "Wed", score: 88, completion: 60 },
  { name: "Thu", score: 84, completion: 50 },
  { name: "Fri", score: 92, completion: 75 },
  { name: "Sat", score: 94, completion: 85 },
  { name: "Sun", score: 95, completion: 90 },
];

const assignmentData = [
  { name: "React Basics", completed: 120, total: 150 },
  { name: "Advanced UI", completed: 85, total: 100 },
  { name: "Node.js API", completed: 60, total: 90 },
  { name: "DB Design", completed: 40, total: 60 },
  { name: "Sys Design", completed: 30, total: 80 },
];

export function PerformanceChart() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
      {/* Line Chart: Evaluation Trends */}
      <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg p-6 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-sm font-medium text-zinc-100">
              Evaluation Trends
            </h3>
            <p className="text-xs font-medium text-zinc-500 mt-1">
              Average scores over the last 7 days
            </p>
          </div>
        </div>
        <div className="h-[250px] w-full mt-auto">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={evaluationData}
              margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis
                dataKey="name"
                stroke="#71717a"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                dy={10}
              />
              <YAxis
                stroke="#71717a"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#18181b",
                  border: "1px solid rgba(63, 63, 70, 0.6)",
                  borderRadius: "8px",
                  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.5)",
                }}
                itemStyle={{ color: "#f4f4f5", fontSize: "14px" }}
                labelStyle={{ color: "#a1a1aa", marginBottom: "4px" }}
                cursor={{ stroke: "#3f3f46", strokeWidth: 1, strokeDasharray: "3 3" }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#f59e0b"
                strokeWidth={3}
                dot={{ r: 4, fill: "#f59e0b", strokeWidth: 0 }}
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar Chart: Assignment Completion */}
      <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg p-6 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-sm font-medium text-zinc-100">
              Assignment Completion
            </h3>
            <p className="text-xs font-medium text-zinc-500 mt-1">
              Completed vs Total by assignment
            </p>
          </div>
        </div>
        <div className="h-[250px] w-full mt-auto">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={assignmentData}
              margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis
                dataKey="name"
                stroke="#71717a"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                dy={10}
              />
              <YAxis
                stroke="#71717a"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#18181b",
                  border: "1px solid rgba(63, 63, 70, 0.6)",
                  borderRadius: "8px",
                  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.5)",
                }}
                itemStyle={{ color: "#f4f4f5", fontSize: "14px" }}
                labelStyle={{ color: "#a1a1aa", marginBottom: "4px" }}
                cursor={{ fill: "rgba(39, 39, 42, 0.4)" }}
              />
              <Bar
                dataKey="completed"
                fill="#f59e0b"
                radius={[4, 4, 0, 0]}
                barSize={32}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
