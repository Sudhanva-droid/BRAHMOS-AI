import { AlertTriangle, TrendingDown } from "lucide-react";

const concepts = [
  { name: "Dynamic Programming", score: "42%", trend: "-5%", status: "Critical" },
  { name: "OS Scheduling Algorithms", score: "55%", trend: "-2%", status: "Warning" },
  { name: "DBMS Normalization (3NF)", score: "61%", trend: "+1%", status: "Warning" },
  { name: "Graph Traversal (DFS/BFS)", score: "68%", trend: "+4%", status: "Stable" },
  { name: "Recursion Base Cases", score: "72%", trend: "-1%", status: "Stable" },
];

export function WeakConceptPanel() {
  return (
    <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-medium text-zinc-100">
            Weak Concept Detection
          </h3>
          <p className="text-xs font-medium text-zinc-500 mt-1 uppercase tracking-widest">
            Lowest Performing Topics
          </p>
        </div>
        <div className="h-8 w-8 rounded-lg bg-rose-500/10 flex items-center justify-center border border-rose-500/20">
          <AlertTriangle className="h-4 w-4 text-rose-500" />
        </div>
      </div>

      <div className="flex-1 space-y-4">
        {concepts.map((concept, idx) => (
          <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-zinc-950 border border-zinc-800/60">
            <div>
              <p className="text-sm font-medium text-zinc-200">{concept.name}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-xs font-semibold ${
                  concept.status === "Critical" ? "text-rose-500" :
                  concept.status === "Warning" ? "text-amber-500" : "text-zinc-500"
                }`}>
                  {concept.status}
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-zinc-100">{concept.score}</p>
              <p className={`text-xs mt-1 flex items-center justify-end ${
                concept.trend.startsWith("+") ? "text-emerald-500" : "text-rose-500"
              }`}>
                {concept.trend.startsWith("-") && <TrendingDown className="h-3 w-3 mr-1" />}
                {concept.trend}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
