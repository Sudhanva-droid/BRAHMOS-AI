import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function FinalSequence() {
  return (
    <section className="relative py-40 flex flex-col justify-center items-center px-6 z-10 border-t border-zinc-900/50 bg-black overflow-hidden">
      
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(245,158,11,0.05)_0%,_transparent_60%)] pointer-events-none" />

      <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        
        <div className="w-[1px] h-24 bg-gradient-to-b from-transparent to-amber-500/50 mb-12" />

        <h2 className="text-4xl md:text-6xl lg:text-[5rem] font-medium tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600 leading-[0.95] mb-12">
          The future of engineering cognition begins here.
        </h2>

        <Link href="/register" className="group relative inline-flex items-center justify-center px-10 py-5 bg-white text-black font-medium text-sm tracking-wide transition-all hover:bg-zinc-200 overflow-hidden rounded-sm shadow-[0_0_40px_rgba(255,255,255,0.1)]">
          <span className="relative z-10 flex items-center">
            Request Institutional Access
            <ChevronRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>

        <div className="mt-32 flex flex-col md:flex-row items-center justify-between w-full border-t border-zinc-900 pt-8 opacity-60">
          <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono">BRAHMOS AI SYSTEM v2.0</span>
          <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono mt-4 md:mt-0">CLASSIFIED INSTITUTIONAL ASSET</span>
        </div>
      </div>
    </section>
  );
}
