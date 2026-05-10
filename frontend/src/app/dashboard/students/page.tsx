"use client";

import { StatCard } from "@/components/dashboard/StatCard";
import { StudentsTable } from "@/components/students/StudentsTable";
import { AIStudentInsights } from "@/components/students/AIStudentInsights";
import { Users, FileText, AlertTriangle, TrendingUp } from "lucide-react";

export default function StudentsManagementPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-zinc-100 mb-1">
          Student Management
        </h1>
        <p className="text-sm font-medium text-zinc-400">
          Monitor performance, identify at-risk students, and deploy AI interventions.
        </p>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Students"
          value="4,291"
          trend="+12"
          icon={<Users className="w-5 h-5 text-amber-500" />}
        />
        <StatCard
          title="Active Submissions"
          value="3,842"
          trend="+8%"
          icon={<FileText className="w-5 h-5 text-amber-500" />}
        />
        <StatCard
          title="At-Risk Students"
          value="42"
          trend="-5"
          icon={<AlertTriangle className="w-5 h-5 text-rose-500" />}
        />
        <StatCard
          title="Average Performance"
          value="78.5%"
          trend="+2.1%"
          icon={<TrendingUp className="w-5 h-5 text-emerald-500" />}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column: Students Table */}
        <div className="xl:col-span-2">
          <StudentsTable />
        </div>

        {/* Right Column: Insights Panel */}
        <div className="xl:col-span-1">
          <AIStudentInsights />
        </div>
      </div>
    </div>
  );
}
