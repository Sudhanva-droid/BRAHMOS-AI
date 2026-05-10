import { AlertTriangle, TrendingUp, Users, BrainCircuit } from "lucide-react";

export function AIAnalysisPanel() {
  return (
    <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-medium text-zinc-100">
            AI Class Insights
          </h3>
          <p className="text-xs font-medium text-zinc-500 mt-1 uppercase tracking-widest">
            Aggregated Performance Data
          </p>
        </div>
        <div className="h-8 w-8 rounded-lg bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
          <BrainCircuit className="h-4 w-4 text-amber-500" />
        </div>
      </div>

      <div className="flex-1 space-y-6">
        {/* Intervention Alerts */}
        <div>
          <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-3 flex items-center">
            <AlertTriangle className="h-3.5 w-3.5 mr-1.5 text-rose-500" />
            Intervention Required
          </h4>
          <div className="rounded-lg border border-rose-500/20 bg-rose-500/5 p-3">
            <p className="text-sm text-zinc-300 leading-relaxed">
              <span className="font-semibold text-rose-400">12 students</span> show critical misunderstanding of <span className="text-zinc-200">Asymptotic Time Complexity (Big-O)</span>. Recommended to schedule a remedial session.
            </p>
          </div>
        </div>

        {/* Concept Mastery Trends */}
        <div>
          <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-3 flex items-center">
            <TrendingUp className="h-3.5 w-3.5 mr-1.5 text-emerald-500" />
            Concept Mastery Trends
          </h4>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span className="text-zinc-300">Graph Traversal (BFS/DFS)</span>
                <span className="text-emerald-400">88% Mastery</span>
              </div>
              <div className="w-full bg-zinc-950 rounded-full h-1.5 border border-zinc-800">
                <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: "88%" }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span className="text-zinc-300">Dynamic Programming</span>
                <span className="text-amber-400">64% Mastery</span>
              </div>
              <div className="w-full bg-zinc-950 rounded-full h-1.5 border border-zinc-800">
                <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: "64%" }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span className="text-zinc-300">NP-Completeness</span>
                <span className="text-rose-400">42% Mastery</span>
              </div>
              <div className="w-full bg-zinc-950 rounded-full h-1.5 border border-zinc-800">
                <div className="bg-rose-500 h-1.5 rounded-full" style={{ width: "42%" }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Class Performance Insights */}
        <div>
          <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-3 flex items-center">
            <Users className="h-3.5 w-3.5 mr-1.5 text-zinc-400" />
            Semantic Pattern Analysis
          </h4>
          <p className="text-sm text-zinc-400 leading-relaxed">
            The AI detected a high structural similarity in <span className="text-amber-500 font-medium">3 submissions</span> regarding the Dijkstra implementation. Flagged for manual review. Overall class creativity index is up <span className="text-emerald-400 font-medium">14%</span> from last week.
          </p>
        </div>
      </div>
    </div>
  );
}
