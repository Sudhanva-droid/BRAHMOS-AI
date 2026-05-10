import { Activity, ShieldAlert, TrendingUp, UserX } from "lucide-react";

export function AIStudentInsights() {
  return (
    <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-medium text-zinc-100">
            AI Population Insights
          </h3>
          <p className="text-xs font-medium text-zinc-500 mt-1 uppercase tracking-widest">
            Behavioral & Risk Analysis
          </p>
        </div>
        <div className="h-8 w-8 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
          <Activity className="h-4 w-4 text-blue-500" />
        </div>
      </div>

      <div className="space-y-4 flex-1">
        
        {/* Low Engagement Detection */}
        <div className="p-4 rounded-xl border border-rose-500/20 bg-rose-500/5 group">
          <div className="flex items-start">
            <UserX className="h-5 w-5 text-rose-500 mt-0.5 mr-3" />
            <div>
              <h4 className="text-sm font-medium text-rose-500">Low Engagement Detection</h4>
              <p className="text-sm text-zinc-400 mt-1 leading-relaxed">
                <span className="text-zinc-200 font-medium">12 students</span> have missed more than 2 consecutive assignments. Triggering automated alert emails.
              </p>
            </div>
          </div>
        </div>

        {/* Consistency Trends */}
        <div className="p-4 rounded-xl border border-zinc-800/60 bg-zinc-950/80 group">
          <div className="flex items-start">
            <TrendingUp className="h-5 w-5 text-emerald-500 mt-0.5 mr-3" />
            <div>
              <h4 className="text-sm font-medium text-zinc-200">Consistency Trends</h4>
              <p className="text-sm text-zinc-400 mt-1 leading-relaxed">
                Class average variance has dropped by <span className="text-emerald-400 font-medium">14%</span>, indicating a more uniform understanding of recent curriculum topics.
              </p>
            </div>
          </div>
        </div>

        {/* High Risk Intervention */}
        <div className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5 group">
          <div className="flex items-start">
            <ShieldAlert className="h-5 w-5 text-amber-500 mt-0.5 mr-3" />
            <div>
              <h4 className="text-sm font-medium text-amber-500">Intervention Prioritization</h4>
              <p className="text-sm text-zinc-400 mt-1 leading-relaxed">
                <span className="text-zinc-200 font-medium">James Miller</span> and <span className="text-zinc-200 font-medium">3 others</span> show identical degradation patterns in OS Concepts. Suggesting group review.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
