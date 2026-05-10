import { Network, Database, Layers } from "lucide-react";

export function EngineeringSignal() {
  return (
    <section className="relative py-32 flex flex-col justify-center items-center px-6 z-10 border-t border-zinc-900/50 bg-[#020202]/60">
      
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(245,158,11,0.03)_0%,_transparent_70%)] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto flex flex-col items-center text-center mb-24">
        <span className="text-[10px] font-medium text-amber-500 tracking-[0.2em] uppercase mb-4 block">02 / The Engineering Signal</span>
        <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-zinc-100 leading-tight max-w-3xl">
          Visualizing the anatomy of institutional cognition.
        </h2>
        <p className="text-sm text-zinc-500 max-w-2xl mt-6 font-light leading-relaxed">
          The system ingests raw academic submissions, passes them through multiple layers of semantic and deterministic analysis, and outputs structured institutional truth.
        </p>
      </div>

      <div className="w-full max-w-5xl mx-auto relative h-[500px] border border-zinc-800/40 bg-zinc-950/40 rounded-xl overflow-hidden backdrop-blur-xl">
        
        {/* Abstract Data Flow Visualization */}
        <div className="absolute inset-0 flex flex-col items-center justify-between py-12 px-8">
          
          {/* Layer 1: Raw Input */}
          <div className="w-full flex items-center justify-center gap-4 group">
            <div className="w-1/4 h-[1px] bg-gradient-to-r from-transparent to-zinc-700" />
            <div className="flex items-center gap-3 px-6 py-2 border border-zinc-800/50 bg-zinc-900/50 rounded-full">
              <Database className="w-4 h-4 text-zinc-400" />
              <span className="text-[10px] uppercase tracking-widest text-zinc-300">Raw Academic Ingestion</span>
            </div>
            <div className="w-1/4 h-[1px] bg-gradient-to-l from-transparent to-zinc-700" />
          </div>

          {/* Vertical Connecting Lines */}
          <div className="w-[1px] h-16 bg-gradient-to-b from-zinc-700 to-amber-500/30" />

          {/* Layer 2: Neural Processing */}
          <div className="w-full flex items-center justify-between px-16">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 border border-amber-500/20 bg-amber-500/5 rounded-full flex items-center justify-center relative">
                  <div className="absolute inset-0 border border-amber-500/30 rounded-full animate-[spin_4s_linear_infinite]" style={{ borderTopColor: 'transparent', borderLeftColor: 'transparent' }} />
                  <Layers className="w-5 h-5 text-amber-500/70" />
                </div>
                <span className="text-[9px] uppercase tracking-[0.2em] text-zinc-500">
                  {i === 1 ? 'Syntax' : i === 2 ? 'Semantic' : 'Structural'}
                </span>
              </div>
            ))}
          </div>

          {/* Vertical Connecting Lines */}
          <div className="w-[1px] h-16 bg-gradient-to-b from-amber-500/30 to-blue-500/30" />

          {/* Layer 3: Structured Output */}
          <div className="w-full flex items-center justify-center gap-4 group">
            <div className="w-1/3 h-[1px] bg-gradient-to-r from-transparent to-blue-500/30" />
            <div className="flex items-center gap-3 px-6 py-2 border border-blue-500/30 bg-blue-500/10 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.1)]">
              <Network className="w-4 h-4 text-blue-400" />
              <span className="text-[10px] uppercase tracking-widest text-blue-200">Institutional Truth Matrix</span>
            </div>
            <div className="w-1/3 h-[1px] bg-gradient-to-l from-transparent to-blue-500/30" />
          </div>

        </div>

      </div>

    </section>
  );
}
