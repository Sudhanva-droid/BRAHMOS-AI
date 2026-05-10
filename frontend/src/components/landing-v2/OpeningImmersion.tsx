"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function OpeningImmersion() {
  return (
    <section className="relative min-h-[100vh] flex flex-col justify-center items-center px-6 z-10 pt-20">
      
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center text-center">
        
        {/* Architectural / Classified Badge */}
        <div className="flex items-center gap-4 mb-12 opacity-80">
          <div className="w-8 h-[1px] bg-amber-500/50" />
          <span className="text-[10px] font-medium text-amber-500 tracking-[0.3em] uppercase">
            BRAHMOS AI System Initialization
          </span>
          <div className="w-8 h-[1px] bg-amber-500/50" />
        </div>

        {/* Monumental Typography */}
        <h1 className="text-5xl md:text-7xl lg:text-[6rem] xl:text-[7.5rem] font-medium tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-300 to-zinc-700 leading-[0.95] max-w-6xl mb-12 mix-blend-screen">
          Engineering Intelligence, Reconstructed.
        </h1>

        {/* Restrained Operational Subtext */}
        <p className="text-lg md:text-xl text-zinc-400 max-w-3xl leading-relaxed font-light tracking-wide mb-20 opacity-90">
          An autonomous academic cognition system designed to transform evaluation, insight generation, and institutional decision-making.
        </p>

        {/* Classified CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <Link href="/register" className="group relative inline-flex items-center justify-center px-8 py-4 bg-white text-black font-medium text-sm tracking-wide transition-all hover:bg-zinc-200 overflow-hidden rounded-sm">
            <span className="relative z-10 flex items-center">
              Request Institutional Access
              <ChevronRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
          <Link href="#system" className="group inline-flex items-center justify-center px-8 py-4 bg-transparent border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600 transition-all font-medium text-sm tracking-wide rounded-sm backdrop-blur-md">
            Enter System
          </Link>
        </div>
      </div>

      {/* Floating System Indicators */}
      <div className="absolute bottom-12 w-full max-w-7xl mx-auto px-6 flex justify-between items-end opacity-40 text-[10px] uppercase tracking-[0.2em] font-mono text-zinc-500">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            <span>Neural Core Active</span>
          </div>
          <span>Latency: 14ms</span>
        </div>
        <div className="text-right">
          <p>Global Evaluation Stream</p>
          <p>Awaiting Payload...</p>
        </div>
      </div>

    </section>
  );
}
