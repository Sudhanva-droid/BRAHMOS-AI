import { Sparkles, ArrowRight, Video, FileWarning, Users } from "lucide-react";

export function AIRecommendations() {
  return (
    <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-medium text-zinc-100">
            AI Automated Recommendations
          </h3>
          <p className="text-xs font-medium text-zinc-500 mt-1 uppercase tracking-widest">
            Actionable Intelligence
          </p>
        </div>
        <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
          <Sparkles className="h-4 w-4 text-emerald-500" />
        </div>
      </div>

      <div className="space-y-4 flex-1">
        
        <div className="p-4 rounded-xl border border-zinc-800/60 bg-zinc-950/80 group hover:border-amber-500/40 transition-colors">
          <div className="flex items-start">
            <Video className="h-5 w-5 text-amber-500 mt-0.5 mr-3" />
            <div>
              <h4 className="text-sm font-medium text-zinc-200">Recommend Remedial Session</h4>
              <p className="text-sm text-zinc-400 mt-1 leading-relaxed">
                42% of students struggled with <span className="text-zinc-200 font-medium">Dynamic Programming</span>. Schedule a 1-hour workshop before the final exam.
              </p>
              <button className="mt-3 text-xs font-medium text-amber-500 hover:text-amber-400 flex items-center transition-colors">
                Schedule Session <ArrowRight className="h-3 w-3 ml-1" />
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-zinc-800/60 bg-zinc-950/80 group hover:border-amber-500/40 transition-colors">
          <div className="flex items-start">
            <Users className="h-5 w-5 text-emerald-500 mt-0.5 mr-3" />
            <div>
              <h4 className="text-sm font-medium text-zinc-200">Identify At-Risk Students</h4>
              <p className="text-sm text-zinc-400 mt-1 leading-relaxed">
                18 students have dropped below a 60% average in <span className="text-zinc-200 font-medium">Data Structures</span> across the last 3 assignments.
              </p>
              <button className="mt-3 text-xs font-medium text-emerald-500 hover:text-emerald-400 flex items-center transition-colors">
                View Student List <ArrowRight className="h-3 w-3 ml-1" />
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-zinc-800/60 bg-zinc-950/80 group hover:border-amber-500/40 transition-colors">
          <div className="flex items-start">
            <FileWarning className="h-5 w-5 text-rose-500 mt-0.5 mr-3" />
            <div>
              <h4 className="text-sm font-medium text-zinc-200">Suggest Concept Reinforcement</h4>
              <p className="text-sm text-zinc-400 mt-1 leading-relaxed">
                High semantic similarity detected in latest <span className="text-zinc-200 font-medium">DBMS Assignment</span>. Recommend generating unique datasets per student.
              </p>
              <button className="mt-3 text-xs font-medium text-rose-500 hover:text-rose-400 flex items-center transition-colors">
                Generate Datasets <ArrowRight className="h-3 w-3 ml-1" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
