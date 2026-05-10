import { BrainCircuit, AlertCircle, RefreshCw } from "lucide-react";

export function LiveIntelligence() {
  return (
    <section id="system" className="relative min-h-screen py-32 flex flex-col justify-center px-6 z-10 border-t border-zinc-900/50 bg-[#020202]/40 backdrop-blur-sm">
      <div className="w-full max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="max-w-2xl">
            <span className="text-[10px] font-medium text-amber-500 tracking-[0.2em] uppercase mb-4 block">01 / Operational Cognition</span>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-zinc-100 leading-tight">
              A Living Institutional Intelligence Environment.
            </h2>
          </div>
          <p className="text-sm text-zinc-500 max-w-sm font-light leading-relaxed">
            Move beyond static metrics. Watch as the system continuously maps semantic confidence, identifies curriculum instability, and surfaces weak concept emergence in real-time.
          </p>
        </div>

        {/* Live Systems Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
          
          {/* Main Visual Stream */}
          <div className="lg:col-span-8 relative border border-zinc-800/50 bg-zinc-950/50 rounded-lg overflow-hidden flex flex-col p-8 group">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            
            <div className="flex justify-between items-center mb-8 relative z-10">
              <div className="flex items-center gap-3">
                <BrainCircuit className="w-4 h-4 text-amber-500/70" />
                <h3 className="text-sm font-medium text-zinc-300 uppercase tracking-widest">Semantic Evaluation Stream</h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Live</span>
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-center space-y-4 relative z-10">
               {/* Abstract Live Data Rows */}
               {[
                 { id: "EV-942", score: "94.2%", diff: "+1.2", risk: "Low", status: "Processed" },
                 { id: "EV-943", score: "68.4%", diff: "-4.5", risk: "High", status: "Flagged" },
                 { id: "EV-944", score: "88.9%", diff: "+0.1", risk: "Low", status: "Processed" },
                 { id: "EV-945", score: "42.1%", diff: "-12.4", risk: "Critical", status: "Intervention" },
               ].map((row, i) => (
                 <div key={i} className="flex items-center justify-between p-4 border border-zinc-800/40 bg-zinc-900/30 rounded-md backdrop-blur-md">
                   <span className="text-xs font-mono text-zinc-500">{row.id}</span>
                   <div className="w-1/3 h-1 bg-zinc-800 rounded-full overflow-hidden">
                     <div 
                       className={`h-full ${row.risk === 'Critical' ? 'bg-rose-500' : row.risk === 'High' ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                       style={{ width: row.score }}
                     />
                   </div>
                   <div className="flex items-center gap-4 w-32 justify-end">
                     <span className={`text-[10px] font-mono ${row.diff.startsWith('-') ? 'text-rose-500' : 'text-emerald-500'}`}>
                       {row.diff}
                     </span>
                     <span className={`text-[10px] uppercase tracking-wider ${
                       row.risk === 'Critical' ? 'text-rose-500' : 
                       row.risk === 'High' ? 'text-amber-500' : 'text-zinc-400'
                     }`}>
                       {row.status}
                     </span>
                   </div>
                 </div>
               ))}
            </div>
          </div>

          {/* Secondary Stack */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Weak Concept Alert */}
            <div className="flex-1 border border-zinc-800/50 bg-zinc-950/50 rounded-lg p-6 flex flex-col justify-between group">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <AlertCircle className="w-4 h-4 text-rose-500/70" />
                  <h3 className="text-xs font-medium text-zinc-300 uppercase tracking-widest">Cognitive Deterioration</h3>
                </div>
                <p className="text-2xl font-light text-zinc-100 tracking-tight leading-tight">
                  Graph Traversal <br/><span className="text-rose-500">Mastery -18%</span>
                </p>
                <p className="text-[11px] text-zinc-500 mt-3 leading-relaxed">
                  Cluster anomaly detected in Semester 4. Root cause analysis points to structural failure in conceptualizing BFS queue operations.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-800/40">
                <button className="text-[10px] uppercase tracking-widest text-zinc-400 hover:text-white transition-colors flex items-center">
                  Deploy Remediation <ChevronRight className="w-3 h-3 ml-1" />
                </button>
              </div>
            </div>

            {/* Curriculum Instability */}
            <div className="flex-1 border border-zinc-800/50 bg-zinc-950/50 rounded-lg p-6 flex flex-col justify-between group">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <RefreshCw className="w-4 h-4 text-blue-500/70" />
                  <h3 className="text-xs font-medium text-zinc-300 uppercase tracking-widest">Institutional Health</h3>
                </div>
                <div className="flex items-end gap-3">
                  <span className="text-4xl font-light text-zinc-100 tracking-tighter">94.2</span>
                  <span className="text-sm text-zinc-500 mb-1">Stability Index</span>
                </div>
              </div>
              <div className="mt-6">
                <div className="w-full bg-zinc-800/50 rounded-full h-1">
                  <div className="bg-blue-500/50 h-1 rounded-full w-[94.2%]" />
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
