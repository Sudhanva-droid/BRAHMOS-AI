import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { EvaluationsTable } from "@/components/dashboard/EvaluationsTable";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { StatCard } from "@/components/dashboard/StatCard";
import { Activity, BrainCircuit, CheckCircle, Users } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-zinc-100 mb-1">
          Welcome back, Admin
        </h1>
        <p className="text-sm font-medium text-zinc-400">
          Here is what's happening with BRAHMOS AI today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Evaluations"
          value="12,483"
          trend="+14%"
          icon={<Activity className="w-5 h-5 text-amber-500" />}
        />
        <StatCard
          title="Active Assignments"
          value="142"
          trend="+5%"
          icon={<BrainCircuit className="w-5 h-5 text-amber-500" />}
        />
        <StatCard
          title="AI Accuracy"
          value="98.2%"
          trend="+1.2%"
          icon={<CheckCircle className="w-5 h-5 text-amber-500" />}
        />
        <StatCard
          title="Students Evaluated"
          value="3,842"
          trend="+22%"
          icon={<Users className="w-5 h-5 text-amber-500" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <PerformanceChart />
          <EvaluationsTable />
        </div>
        <div className="lg:col-span-1">
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
}
