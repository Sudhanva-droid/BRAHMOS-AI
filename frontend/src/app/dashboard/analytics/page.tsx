"use client";

import { StatCard } from "@/components/dashboard/StatCard";
import { AdvancedCharts } from "@/components/analytics/AdvancedCharts";
import { WeakConceptPanel } from "@/components/analytics/WeakConceptPanel";
import { FacultyInsights } from "@/components/analytics/FacultyInsights";
import { AIRecommendations } from "@/components/analytics/AIRecommendations";
import { Building, Target, Users, BookOpen } from "lucide-react";

export default function AnalyticsCommandCenterPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-zinc-100 mb-1">
          Analytics Command Center
        </h1>
        <p className="text-sm font-medium text-zinc-400">
          Macro-level intelligence, curriculum performance, and faculty insights.
        </p>
      </div>

      {/* Department Analytics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Avg Department Score"
          value="78.5%"
          trend="+4.2%"
          icon={<Building className="w-5 h-5 text-amber-500" />}
        />
        <StatCard
          title="AI Eval Accuracy"
          value="98.9%"
          trend="+0.3%"
          icon={<Target className="w-5 h-5 text-amber-500" />}
        />
        <StatCard
          title="Total Active Students"
          value="4,291"
          trend="+12%"
          icon={<Users className="w-5 h-5 text-amber-500" />}
        />
        <StatCard
          title="Avg Eval Load"
          value="182/wk"
          trend="-14%"
          icon={<BookOpen className="w-5 h-5 text-amber-500" />}
        />
      </div>

      {/* Main Charts Area */}
      <AdvancedCharts />

      {/* Bottom Grid: Insights & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <WeakConceptPanel />
        </div>
        <div className="lg:col-span-1">
          <FacultyInsights />
        </div>
        <div className="lg:col-span-1">
          <AIRecommendations />
        </div>
      </div>
    </div>
  );
}
