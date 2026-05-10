"use client";

import Link from "next/link";
import { ArrowRight, Activity, BrainCircuit, ShieldCheck, Cpu, Database } from "lucide-react";

export function HeroSection() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#000000] pt-40 pb-32">
      
      {/* ========================================================== */}
      {/* 1. CINEMATIC BACKGROUND ENGINE */}
      {/* ========================================================== */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        
        {/* Core Volumetric Lighting & Atmospheric Gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(24,24,27,1),rgba(0,0,0,1)_80%)]" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-zinc-600/10 rounded-[100%] blur-[120px] opacity-40 mix-blend-screen" />
        <div className="absolute top-[20%] left-[60%] w-[800px] h-[600px] bg-amber-500/5 rounded-full blur-[140px] mix-blend-screen" />
        <div className="absolute bottom-0 left-[20%] w-[600px] h-[500px] bg-blue-500/5 rounded-full blur-[150px] mix-blend-screen" />

        {/* Faint Data Topology / Engineering Grid */}
        <div 
          className="absolute inset-0 opacity-[0.03] mix-blend-screen" 
          style={{
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 1) 1px, transparent 1px)`,
            backgroundSize: '100px 100px',
            maskImage: 'radial-gradient(circle at 50% 50%, black 10%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 10%, transparent 80%)'
          }}
        />

        {/* Floating Holographic / Blurred UI Elements (Depth of Field) */}
        {/* Distant Left */}
        <div className="absolute top-1/4 -left-20 w-96 h-64 border border-zinc-800/30 bg-zinc-900/10 rounded-2xl blur-md opacity-30 transform -rotate-12 scale-75 animate-[pulse_8s_ease-in-out_infinite]">
          <div className="p-6 space-y-4">
            <div className="h-4 w-1/3 bg-zinc-800/50 rounded" />
            <div className="h-2 w-full bg-amber-500/10 rounded" />
            <div className="h-2 w-3/4 bg-amber-500/10 rounded" />
            <div className="flex gap-2 mt-8">
              <div className="h-16 w-16 rounded-full border border-zinc-700/50" />
              <div className="h-16 w-16 rounded-full border border-zinc-700/50" />
            </div>
          </div>
        </div>

        {/* Distant Right */}
        <div className="absolute top-1/3 -right-32 w-[500px] h-80 border border-zinc-800/20 bg-zinc-950/20 rounded-3xl blur-[10px] opacity-40 transform rotate-6 scale-90 animate-[pulse_12s_ease-in-out_infinite_reverse]">
          <div className="p-8 grid grid-cols-2 gap-4">
            <div className="h-32 w-full bg-zinc-800/30 rounded-xl" />
            <div className="h-32 w-full bg-blue-500/5 rounded-xl" />
            <div className="col-span-2 h-12 w-full bg-zinc-800/20 rounded-xl" />
          </div>
        </div>

        {/* Ultra-subtle Animated Particles (CSS representation) */}
        <div className="absolute inset-0">
          <div className="absolute top-[30%] left-[20%] w-1.5 h-1.5 bg-amber-500/50 rounded-full blur-[1px] animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite]" />
          <div className="absolute top-[60%] left-[70%] w-1.5 h-1.5 bg-blue-500/40 rounded-full blur-[1px] animate-[ping_6s_cubic-bezier(0,0,0.2,1)_infinite_1s]" />
          <div className="absolute top-[40%] left-[80%] w-2 h-2 bg-emerald-500/30 rounded-full blur-[2px] animate-[pulse_3s_ease-in-out_infinite]" />
        </div>

        {/* Premium Noise / Film Grain Layer */}
        <div 
          className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none z-10" 
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} 
        />
        
      </div>
      {/* ========================================================== */}

      {/* ========================================================== */}
      {/* 2. FOREGROUND CONTENT & HERO UI */}
      {/* ========================================================== */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 flex flex-col items-center text-center">
        
        {/* Subtle Operational Badge */}
        <div className="inline-flex items-center rounded-full border border-zinc-800/80 bg-zinc-950/80 px-3 py-1.5 text-[11px] font-medium text-zinc-300 tracking-widest uppercase mb-8 backdrop-blur-xl shadow-[0_0_15px_rgba(0,0,0,0.5)]">
          <Cpu className="w-3 h-3 text-amber-500 mr-2" />
          BRAHMOS AI Enterprise
        </div>

        {/* Refined Institutional Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-[4.5rem] font-medium tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-500 mb-6 max-w-4xl leading-[1.15]">
          The academic infrastructure layer for engineering institutions.
        </h1>

        {/* Restrained Subtext */}
        <p className="text-base md:text-lg text-zinc-400 max-w-2xl mb-10 leading-relaxed font-light">
          Deploy deterministic AI to automate evaluation workflows, generate structural curriculum insights, and modernize academic performance tracking.
        </p>

        {/* Enterprise CTA */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-24">
          <Link href="/register" className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-black bg-zinc-100 hover:bg-white rounded-md transition-all shadow-[0_0_20px_rgba(255,255,255,0.05)] active:scale-[0.98]">
            Deploy Platform
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
          <Link href="#platform" className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-zinc-300 bg-zinc-900/40 hover:bg-zinc-800/80 border border-zinc-800 rounded-md backdrop-blur-md transition-all hover:text-white active:scale-[0.98]">
            View Architecture
          </Link>
        </div>

        {/* High-Fidelity Product Depth Visualization */}
        <div className="w-full max-w-5xl relative mx-auto group">
          
          {/* Main Dashboard Interface Mockup */}
          <div className="relative rounded-xl border border-zinc-800/60 bg-zinc-950/90 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.01]">
            
            {/* Dark MacOS-style Window Header */}
            <div className="h-10 border-b border-zinc-800/40 bg-zinc-900/20 flex items-center px-4">
              <div className="flex space-x-2">
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
              </div>
            </div>
            
            {/* Dashboard Content Wireframe */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-90 relative">
               
               {/* Internal Ambient Glow */}
               <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-amber-500/5 blur-[120px] pointer-events-none" />

               <div className="col-span-2 space-y-4">
                 <div className="flex items-center justify-between">
                   <div className="h-5 w-1/3 bg-zinc-800/40 rounded" />
                   <div className="h-5 w-1/4 bg-zinc-800/20 rounded" />
                 </div>
                 
                 {/* Cinematic Chart Representation */}
                 <div className="h-48 w-full bg-gradient-to-tr from-zinc-900/40 to-zinc-800/10 rounded-lg border border-zinc-800/30 relative overflow-hidden">
                   <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] mix-blend-overlay" />
                   <svg className="absolute bottom-0 w-full h-28" preserveAspectRatio="none" viewBox="0 0 100 100">
                     <path d="M0,100 L0,50 Q25,80 50,40 T100,20 L100,100 Z" fill="rgba(245, 158, 11, 0.03)" />
                     <path d="M0,50 Q25,80 50,40 T100,20" fill="none" stroke="rgba(245, 158, 11, 0.2)" strokeWidth="1" />
                   </svg>
                 </div>

                 <div className="grid grid-cols-3 gap-4 hidden sm:grid">
                   <div className="h-24 bg-zinc-900/20 rounded-lg border border-zinc-800/30 flex flex-col justify-between p-3">
                     <div className="h-2 w-1/2 bg-zinc-800/80 rounded" />
                     <div className="h-3 w-3/4 bg-zinc-700/40 rounded" />
                   </div>
                   <div className="h-24 bg-zinc-900/20 rounded-lg border border-zinc-800/30 flex flex-col justify-between p-3">
                     <div className="h-2 w-1/2 bg-zinc-800/80 rounded" />
                     <div className="h-3 w-3/4 bg-zinc-700/40 rounded" />
                   </div>
                   <div className="h-24 bg-zinc-900/20 rounded-lg border border-zinc-800/30 flex flex-col justify-between p-3">
                     <div className="h-2 w-1/2 bg-zinc-800/80 rounded" />
                     <div className="h-3 w-3/4 bg-zinc-700/40 rounded" />
                   </div>
                 </div>
               </div>

               <div className="space-y-4 hidden md:block">
                 <div className="h-full w-full bg-zinc-900/20 rounded-lg border border-zinc-800/30 flex flex-col p-4 gap-3 relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-[40px]" />
                   <div className="h-3 w-2/3 bg-zinc-800/80 rounded mb-2" />
                   <div className="h-8 w-full bg-zinc-800/30 rounded" />
                   <div className="h-8 w-full bg-zinc-800/30 rounded" />
                   <div className="h-8 w-full bg-zinc-800/30 rounded" />
                   <div className="h-8 w-full bg-zinc-800/30 rounded" />
                   <div className="h-8 w-full bg-zinc-800/30 rounded" />
                 </div>
               </div>
            </div>
          </div>

          {/* Foreground Floating Operational Indicators (Parallax Depth) */}
          <div className="hidden lg:block absolute -right-16 bottom-16 w-64 rounded-xl border border-zinc-700/40 bg-zinc-950/95 shadow-[0_20px_40px_rgba(0,0,0,0.8)] backdrop-blur-3xl p-4 transition-transform duration-700 ease-out group-hover:-translate-y-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <BrainCircuit className="w-3.5 h-3.5 text-amber-500/80" />
                <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest">Semantic Eval</p>
              </div>
              <span className="flex h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse"></span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <span className="text-2xl font-light text-zinc-200 tracking-tight">98.4<span className="text-sm text-zinc-500">%</span></span>
                <span className="text-[10px] text-emerald-500/80 mb-1">+0.2%</span>
              </div>
              <div className="w-full bg-zinc-800/50 rounded-full h-0.5">
                <div className="bg-gradient-to-r from-amber-500/50 to-amber-500 h-0.5 rounded-full w-[98%]" />
              </div>
            </div>
          </div>

          <div className="hidden lg:block absolute -left-12 top-20 w-56 rounded-xl border border-zinc-700/40 bg-zinc-950/95 shadow-[0_20px_40px_rgba(0,0,0,0.8)] backdrop-blur-3xl p-4 transition-transform duration-700 ease-out group-hover:-translate-y-2">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <Database className="w-3.5 h-3.5 text-blue-500/80" />
                <p className="text-[11px] font-medium text-zinc-400 uppercase tracking-widest">Pipeline Load</p>
              </div>
            </div>
            <p className="text-2xl font-light tracking-tight text-zinc-100 mt-2">4,291 <span className="text-sm text-zinc-500">req/s</span></p>
            <div className="mt-3 flex gap-1 h-3 items-end">
               <div className="w-1.5 bg-blue-500/40 rounded-sm h-[40%]" />
               <div className="w-1.5 bg-blue-500/40 rounded-sm h-[60%]" />
               <div className="w-1.5 bg-blue-500/60 rounded-sm h-[50%]" />
               <div className="w-1.5 bg-blue-500/80 rounded-sm h-[90%]" />
               <div className="w-1.5 bg-blue-500/40 rounded-sm h-[30%]" />
               <div className="w-1.5 bg-blue-500/50 rounded-sm h-[70%]" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
