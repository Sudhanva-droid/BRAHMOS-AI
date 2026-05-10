import { StatCard } from "@/components/dashboard/StatCard";
import { AIAnalysisPanel } from "@/components/evaluations/AIAnalysisPanel";
import { EvaluationsTable } from "@/components/evaluations/EvaluationsTable";
import { Activity, BrainCircuit, CheckCircle, ShieldAlert } from "lucide-react";

export default function EvaluationsPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-zinc-100 mb-1">
          AI Evaluation Results
        </h1>
        <p className="text-sm font-medium text-zinc-400">
          Review automated grading analytics, semantic insights, and integrity reports.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Average Score"
          value="84.2%"
          trend="+3.1%"
          icon={<Activity className="w-5 h-5 text-amber-500" />}
        />
        <StatCard
          title="AI Confidence"
          value="96.8%"
          trend="+0.5%"
          icon={<BrainCircuit className="w-5 h-5 text-amber-500" />}
        />
        <StatCard
          title="Evaluations Completed"
          value="1,204"
          trend="+124"
          icon={<CheckCircle className="w-5 h-5 text-amber-500" />}
        />
        <StatCard
          title="Flagged Submissions"
          value="14"
          trend="-2"
          icon={<ShieldAlert className="w-5 h-5 text-amber-500" />}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column: Evaluations Table */}
        <div className="xl:col-span-2">
          <EvaluationsTable />
        </div>

        {/* Right Column: AI Analysis Panel */}
        <div className="xl:col-span-1">
          <AIAnalysisPanel />
        </div>
      </div>
    </div>
  );
}
