import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function AnalyticsPreviewSection() {
  return (
    <section className="py-32 bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/5 via-zinc-950 to-zinc-950 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        
        <div className="lg:w-1/2">
          <span className="text-amber-500 font-medium tracking-widest uppercase text-xs mb-4 block">Command Center Dashboard</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-100 mb-6">
            Institutional Intelligence
          </h2>
          <p className="text-lg text-zinc-400 leading-relaxed mb-8">
            Access macro-level analytics that track semester performance trends, map subject difficulty heatmaps, and highlight faculty evaluation distributions.
          </p>
          
          <div className="space-y-6 mb-8">
            <div className="flex items-center p-4 bg-zinc-900/60 border border-zinc-800 rounded-xl">
              <div className="w-1.5 h-12 bg-amber-500 rounded-full mr-4" />
              <div>
                <p className="text-sm font-semibold text-zinc-200">Performance Trends</p>
                <p className="text-xs text-zinc-500 mt-1">Track average class scores over 8-week periods.</p>
              </div>
            </div>
            <div className="flex items-center p-4 bg-zinc-900/60 border border-zinc-800 rounded-xl">
              <div className="w-1.5 h-12 bg-blue-500 rounded-full mr-4" />
              <div>
                <p className="text-sm font-semibold text-zinc-200">Subject Difficulty Heatmaps</p>
                <p className="text-xs text-zinc-500 mt-1">Identify bottleneck courses causing high failure rates.</p>
              </div>
            </div>
          </div>
          
          <button className="text-sm font-medium text-amber-500 hover:text-amber-400 flex items-center transition-colors">
            Explore Dashboard <ArrowRight className="h-4 w-4 ml-1" />
          </button>
        </div>

        <div className="lg:w-1/2 w-full">
          <div className="relative rounded-2xl border border-zinc-800 bg-zinc-900/80 p-2 shadow-2xl shadow-amber-500/10 transform rotate-1 hover:rotate-0 transition-transform duration-500">
            <div className="rounded-xl overflow-hidden border border-zinc-800/60 bg-zinc-950 relative aspect-[4/3] flex items-center justify-center">
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none z-10" />
              
              {/* Abstract Dashboard UI Representation */}
              <div className="w-full h-full p-6 flex flex-col gap-4">
                <div className="flex gap-4">
                  <div className="h-24 w-1/3 bg-zinc-900 border border-zinc-800 rounded-lg p-3">
                    <div className="h-2 w-1/2 bg-zinc-700 rounded mb-4" />
                    <div className="h-6 w-3/4 bg-amber-500/20 rounded" />
                  </div>
                  <div className="h-24 w-1/3 bg-zinc-900 border border-zinc-800 rounded-lg p-3">
                    <div className="h-2 w-1/2 bg-zinc-700 rounded mb-4" />
                    <div className="h-6 w-3/4 bg-blue-500/20 rounded" />
                  </div>
                  <div className="h-24 w-1/3 bg-zinc-900 border border-zinc-800 rounded-lg p-3">
                    <div className="h-2 w-1/2 bg-zinc-700 rounded mb-4" />
                    <div className="h-6 w-3/4 bg-emerald-500/20 rounded" />
                  </div>
                </div>
                <div className="flex-1 flex gap-4">
                  <div className="flex-1 bg-zinc-900 border border-zinc-800 rounded-lg p-4 relative overflow-hidden">
                    {/* Mock Line Chart */}
                    <svg className="w-full h-full" viewBox="0 0 100 50" preserveAspectRatio="none">
                      <path d="M0,40 Q20,30 40,35 T80,10 T100,20" fill="none" stroke="#f59e0b" strokeWidth="2" />
                      <path d="M0,40 Q20,30 40,35 T80,10 T100,20 L100,50 L0,50 Z" fill="rgba(245, 158, 11, 0.1)" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
