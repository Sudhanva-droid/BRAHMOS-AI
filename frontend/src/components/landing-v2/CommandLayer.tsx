import { Hexagon, Activity, LayoutDashboard } from "lucide-react";

export function CommandLayer() {
  return (
    <section className="relative py-40 flex flex-col justify-center items-center px-6 z-10 border-t border-zinc-900/50 bg-[#000000]">
      
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center text-center mb-24">
        <span className="text-[10px] font-medium text-emerald-500 tracking-[0.2em] uppercase mb-4 block">04 / The Command Layer</span>
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-zinc-100 leading-tight max-w-4xl">
          Institutional omniscience, centralized.
        </h2>
        <p className="text-base text-zinc-500 max-w-2xl mt-6 font-light leading-relaxed">
          The ultimate vantage point. A high-fidelity cognitive dashboard mapping semantic analysis, risk prediction vectors, and engineering performance intelligence across the entire academic ecosystem.
        </p>
      </div>

      <div className="w-full max-w-6xl mx-auto relative group perspective-[2000px]">
        
        {/* Massive Dashboard Visual */}
        <div className="relative w-full h-[600px] border border-zinc-800/60 bg-zinc-950/80 rounded-2xl shadow-[0_0_100px_rgba(0,0,0,1)] backdrop-blur-3xl overflow-hidden transform-gpu transition-transform duration-[1.5s] ease-out shadow-black group-hover:scale-[1.02]">
          
          {/* Header */}
          <div className="absolute top-0 inset-x-0 h-12 border-b border-zinc-800/50 bg-zinc-900/40 flex items-center justify-between px-6">
            <div className="flex items-center gap-3">
               <LayoutDashboard className="w-4 h-4 text-zinc-500" />
               <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 font-mono">Cognitive Command</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] uppercase tracking-widest text-emerald-500/80 font-mono">Live Sync</span>
            </div>
          </div>

          {/* Internal Grid Layout */}
          <div className="pt-16 p-6 grid grid-cols-12 gap-6 h-full opacity-80">
            
            {/* Main Graph Panel */}
            <div className="col-span-8 bg-zinc-900/20 border border-zinc-800/40 rounded-xl relative overflow-hidden flex flex-col justify-end">
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none" />
              <div className="absolute top-6 left-6">
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono mb-1">Global Semantic Accuracy</p>
                <p className="text-3xl font-light text-zinc-200">97.8%</p>
              </div>
              
              {/* Abstract Waveform / Graph */}
              <svg className="w-full h-48" preserveAspectRatio="none" viewBox="0 0 100 100">
                 <defs>
                   <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="0%" stopColor="rgba(59, 130, 246, 0.1)" />
                     <stop offset="100%" stopColor="transparent" />
                   </linearGradient>
                 </defs>
                 <path d="M0,100 L0,50 Q10,70 20,40 T40,30 T60,60 T80,20 T100,40 L100,100 Z" fill="url(#grad)" />
                 <path d="M0,50 Q10,70 20,40 T40,30 T60,60 T80,20 T100,40" fill="none" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="0.5" />
              </svg>
            </div>

            {/* Side Panel Vectors */}
            <div className="col-span-4 flex flex-col gap-6">
              
              <div className="flex-1 bg-zinc-900/20 border border-zinc-800/40 rounded-xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 blur-[40px]" />
                <p className="text-[10px] uppercase tracking-widest text-rose-500 font-mono mb-4">Risk Vectors</p>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs text-zinc-400">
                    <span>Plagiarism Threshold</span>
                    <span className="text-zinc-200">Critical</span>
                  </div>
                  <div className="w-full bg-zinc-800/50 rounded-full h-1"><div className="bg-rose-500/50 h-1 rounded-full w-[85%]" /></div>
                </div>
              </div>

              <div className="flex-1 bg-zinc-900/20 border border-zinc-800/40 rounded-xl p-6 relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-[40px]" />
                 <p className="text-[10px] uppercase tracking-widest text-amber-500 font-mono mb-4">Processing Matrix</p>
                 <div className="grid grid-cols-2 gap-4">
                   <div>
                     <p className="text-2xl font-light text-zinc-200">12K</p>
                     <p className="text-[9px] uppercase tracking-widest text-zinc-500">Submissions</p>
                   </div>
                   <div>
                     <p className="text-2xl font-light text-zinc-200">0.8s</p>
                     <p className="text-[9px] uppercase tracking-widest text-zinc-500">Latency</p>
                   </div>
                 </div>
              </div>

            </div>
          </div>
          
        </div>

        {/* Floating Holographic Ring (Architectural element) */}
        <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-64 h-64 border border-zinc-700/20 rounded-full flex items-center justify-center opacity-30 transform -rotate-[30deg] animate-[spin_30s_linear_infinite]">
          <div className="absolute top-0 w-2 h-2 bg-zinc-500 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
        </div>

      </div>

    </section>
  );
}
