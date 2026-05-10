import { Clock, CheckSquare, ShieldAlert } from "lucide-react";

export function FacultyInsights() {
  return (
    <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg p-6 h-full flex flex-col">
      <div className="mb-6">
        <h3 className="text-sm font-medium text-zinc-100">
          Faculty Performance
        </h3>
        <p className="text-xs font-medium text-zinc-500 mt-1 uppercase tracking-widest">
          Evaluation Load & Efficiency
        </p>
      </div>

      <div className="space-y-4 flex-1">
        <div className="flex items-center p-4 rounded-xl bg-zinc-950 border border-zinc-800/60">
          <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20 mr-4">
            <Clock className="h-5 w-5 text-blue-500" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest">Avg Grading Time</p>
            <p className="text-xl font-medium text-zinc-100 tracking-tight">1.2 Mins</p>
          </div>
          <div className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">
            -45% Faster
          </div>
        </div>

        <div className="flex items-center p-4 rounded-xl bg-zinc-950 border border-zinc-800/60">
          <div className="h-10 w-10 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20 mr-4">
            <CheckSquare className="h-5 w-5 text-amber-500" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest">Evaluations Processed</p>
            <p className="text-xl font-medium text-zinc-100 tracking-tight">3,492</p>
          </div>
        </div>

        <div className="flex items-center p-4 rounded-xl bg-zinc-950 border border-zinc-800/60">
          <div className="h-10 w-10 rounded-full bg-rose-500/10 flex items-center justify-center border border-rose-500/20 mr-4">
            <ShieldAlert className="h-5 w-5 text-rose-500" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest">Flagged Handled</p>
            <p className="text-xl font-medium text-zinc-100 tracking-tight">42 / 48</p>
          </div>
          <div className="text-xs font-medium text-amber-500">
            87% Resolved
          </div>
        </div>
      </div>
    </div>
  );
}
