import { UploadCloud, CheckCircle2, BrainCircuit, BarChart3, ArrowRight } from "lucide-react";

export function WorkflowSection() {
  return (
    <section className="py-32 bg-zinc-950 relative overflow-hidden">
      
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-amber-500 font-medium tracking-widest uppercase text-xs mb-4 block">The BRAHMOS AI Pipeline</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-100 mb-6">
            Automated Enterprise Workflow
          </h2>
          <p className="text-lg text-zinc-400 leading-relaxed">
            A continuous, intelligent loop from faculty assignment creation to actionable institutional analytics.
          </p>
        </div>

        <div className="relative mt-24">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-zinc-800 -translate-y-1/2" />
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Step 1 */}
            <div className="relative group">
              <div className="hidden lg:block absolute top-1/2 left-1/2 w-full h-0.5 bg-gradient-to-r from-amber-500/50 to-transparent -translate-y-1/2 z-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 shadow-xl group-hover:border-amber-500/50 transition-colors">
                  <UploadCloud className="w-8 h-8 text-zinc-400 group-hover:text-amber-500 transition-colors" />
                </div>
                <h4 className="text-lg font-medium text-zinc-200 mb-2">Faculty Upload</h4>
                <p className="text-sm text-zinc-500">Assignments, rubrics, and model answers are securely ingested.</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative group">
              <div className="hidden lg:block absolute top-1/2 left-1/2 w-full h-0.5 bg-gradient-to-r from-emerald-500/50 to-transparent -translate-y-1/2 z-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 shadow-xl group-hover:border-emerald-500/50 transition-colors">
                  <CheckCircle2 className="w-8 h-8 text-zinc-400 group-hover:text-emerald-500 transition-colors" />
                </div>
                <h4 className="text-lg font-medium text-zinc-200 mb-2">Student Submission</h4>
                <p className="text-sm text-zinc-500">Students submit code or documents via the drag-and-drop portal.</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative group">
              <div className="hidden lg:block absolute top-1/2 left-1/2 w-full h-0.5 bg-gradient-to-r from-blue-500/50 to-transparent -translate-y-1/2 z-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-2xl bg-zinc-900 border border-amber-500/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(245,158,11,0.15)] group-hover:border-blue-500/50 transition-colors relative">
                  <span className="absolute -top-2 -right-2 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-amber-500"></span>
                  </span>
                  <BrainCircuit className="w-8 h-8 text-amber-500 group-hover:text-blue-500 transition-colors" />
                </div>
                <h4 className="text-lg font-medium text-zinc-200 mb-2">AI Semantic Evaluation</h4>
                <p className="text-sm text-zinc-500">Neural models grade syntax, logic, and semantic similarity instantly.</p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative group">
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 shadow-xl group-hover:border-purple-500/50 transition-colors">
                  <BarChart3 className="w-8 h-8 text-zinc-400 group-hover:text-purple-500 transition-colors" />
                </div>
                <h4 className="text-lg font-medium text-zinc-200 mb-2">Institutional Analytics</h4>
                <p className="text-sm text-zinc-500">Data is aggregated into actionable insights and intervention alerts.</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
