"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, BrainCircuit, Activity, Database, Layers, Network, ShieldAlert, Cpu } from "lucide-react";

export default function V3LandingExperience() {
  const [mounted, setMounted] = useState(false);
  const [liveScore, setLiveScore] = useState(98.4);
  const [loadReqs, setLoadReqs] = useState(4291);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setLiveScore(prev => +(prev + (Math.random() > 0.5 ? 0.1 : -0.1)).toFixed(1));
      setLoadReqs(prev => prev + Math.floor(Math.random() * 10) - 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return <div className="min-h-screen bg-[#020202]" />;

  return (
    <div className="min-h-screen bg-[#020202] text-zinc-50 selection:bg-amber-500/20 font-sans overflow-hidden">
      
      {/* ========================================================== */}
      {/* 0. CINEMATIC BACKGROUND ENGINE */}
      {/* ========================================================== */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(20,20,22,1)_0%,_rgba(2,2,2,1)_100%)] opacity-90" />
        <div className="absolute top-[-10%] left-[20%] w-[1200px] h-[800px] bg-zinc-600/10 rounded-full blur-[150px] opacity-30 mix-blend-screen animate-[pulse_10s_ease-in-out_infinite]" />
        <div className="absolute top-[40%] right-[-10%] w-[900px] h-[700px] bg-amber-500/5 rounded-full blur-[160px] opacity-40 mix-blend-screen animate-[pulse_15s_ease-in-out_infinite_reverse]" />
        
        {/* Procedural Institutional Topology */}
        <div className="absolute inset-0 opacity-[0.015] mix-blend-screen" style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 1) 1px, transparent 1px)`,
          backgroundSize: '120px 120px',
          maskImage: 'radial-gradient(ellipse at 50% 50%, black 20%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 50%, black 20%, transparent 70%)'
        }} />

        {/* Cognitive Nodes */}
        <div className="absolute inset-0">
          <div className="absolute top-[20%] left-[30%] w-1 h-1 bg-amber-500/40 rounded-full blur-[1px] animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite]" />
          <div className="absolute top-[60%] left-[60%] w-1.5 h-1.5 bg-blue-500/30 rounded-full blur-[1px] animate-[ping_6s_cubic-bezier(0,0,0.2,1)_infinite_1s]" />
          <div className="absolute top-[80%] left-[20%] w-2 h-2 bg-emerald-500/20 rounded-full blur-[2px] animate-[pulse_5s_ease-in-out_infinite]" />
        </div>

        {/* Film Grain */}
        <div 
          className="absolute inset-0 opacity-[0.035] mix-blend-overlay pointer-events-none z-50" 
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} 
        />
      </div>

      {/* ========================================================== */}
      {/* TOP NAVIGATION (CLASSIFIED) */}
      {/* ========================================================== */}
      <header className="fixed top-0 inset-x-0 z-50 mix-blend-difference px-6 py-8 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 pointer-events-auto">
            <Image src="/logo.png" alt="BRAHMOS AI" width={140} height={32} className="h-7 w-auto object-contain brightness-0 invert" />
          </div>
          <div className="flex items-center gap-8 pointer-events-auto">
            <Link href="/login" className="text-[10px] font-medium tracking-[0.2em] text-white hover:text-amber-500 transition-colors uppercase">
              Sign In
            </Link>
            <div className="w-1 h-1 bg-white rounded-full" />
            <span className="flex items-center gap-2 text-[10px] font-medium tracking-[0.2em] text-white opacity-50 uppercase font-mono">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              SYS.ONLINE
            </span>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex flex-col">
        
        {/* ========================================================== */}
        {/* 1. OPENING IMMERSION */}
        {/* ========================================================== */}
        <section className="relative min-h-[100vh] flex flex-col justify-center items-center px-6 pt-20">
          <div className="w-full max-w-7xl mx-auto flex flex-col items-center text-center">
            
            <div className="flex items-center gap-4 mb-12 opacity-80">
              <div className="w-8 h-[1px] bg-amber-500/50" />
              <span className="text-[10px] font-medium text-amber-500 tracking-[0.3em] uppercase">
                BRAHMOS AI System Initialization
              </span>
              <div className="w-8 h-[1px] bg-amber-500/50" />
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-[7rem] xl:text-[8rem] font-medium tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-300 to-zinc-800 leading-[0.9] max-w-6xl mb-12 mix-blend-screen drop-shadow-2xl">
              Engineering Intelligence, Reconstructed.
            </h1>

            <p className="text-lg md:text-xl text-zinc-400 max-w-3xl leading-relaxed font-light tracking-wide mb-20 opacity-90">
              An autonomous academic cognition system designed to transform evaluation, insight generation, and institutional decision-making.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link href="/register" className="group relative inline-flex items-center justify-center px-10 py-5 bg-white text-black font-medium text-sm tracking-wide transition-all hover:bg-zinc-200 overflow-hidden rounded-sm shadow-[0_0_40px_rgba(255,255,255,0.1)]">
                <span className="relative z-10 flex items-center">
                  Request Institutional Access
                  <ChevronRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
              <Link href="#system" className="group inline-flex items-center justify-center px-10 py-5 bg-transparent border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600 transition-all font-medium text-sm tracking-wide rounded-sm backdrop-blur-md">
                Enter System
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================================== */}
        {/* 2. LIVE INTELLIGENCE ENVIRONMENT */}
        {/* ========================================================== */}
        <section id="system" className="relative py-40 px-6 border-t border-zinc-900/50 bg-[#020202]/40 backdrop-blur-sm">
          <div className="w-full max-w-7xl mx-auto">
            <div className="mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
              <div className="max-w-2xl">
                <span className="text-[10px] font-medium text-amber-500 tracking-[0.2em] uppercase mb-4 block">01 / Operational Cognition</span>
                <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-zinc-100 leading-tight">
                  A Living Institutional Intelligence Environment.
                </h2>
              </div>
              <p className="text-sm text-zinc-500 max-w-sm font-light leading-relaxed">
                Watch as the system continuously maps semantic confidence, identifies curriculum instability, and surfaces weak concept emergence in real-time.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
              {/* Live Evaluation Stream */}
              <div className="lg:col-span-8 border border-zinc-800/50 bg-zinc-950/50 rounded-lg overflow-hidden flex flex-col p-8 relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(245,158,11,0.05)_0%,_transparent_60%)]" />
                <div className="flex justify-between items-center mb-8 relative z-10">
                  <div className="flex items-center gap-3">
                    <BrainCircuit className="w-4 h-4 text-amber-500/70" />
                    <h3 className="text-xs font-medium text-zinc-300 uppercase tracking-widest">Live Semantic Stream</h3>
                  </div>
                  <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" /> Synchronizing
                  </div>
                </div>
                
                <div className="space-y-4 relative z-10">
                  {[
                    { id: "NODE-A4", score: liveScore, status: "Verified" },
                    { id: "NODE-B2", score: (liveScore - 12.4).toFixed(1), status: "Flagged" },
                    { id: "NODE-C9", score: (liveScore - 2.1).toFixed(1), status: "Verified" },
                    { id: "NODE-D1", score: 42.1, status: "Critical" },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center justify-between p-4 border border-zinc-800/40 bg-zinc-900/30 rounded-md">
                      <span className="text-xs font-mono text-zinc-500">{row.id}</span>
                      <div className="flex-1 mx-6 h-0.5 bg-zinc-800 overflow-hidden">
                        <div className={`h-full ${row.status === 'Critical' ? 'bg-rose-500' : row.status === 'Flagged' ? 'bg-amber-500' : 'bg-emerald-500'} transition-all duration-500`} style={{ width: `${row.score}%` }} />
                      </div>
                      <span className={`text-[10px] font-mono w-12 text-right ${row.status === 'Critical' ? 'text-rose-500' : row.status === 'Flagged' ? 'text-amber-500' : 'text-emerald-500'}`}>{row.score}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cognitive Alerts */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                <div className="flex-1 border border-zinc-800/50 bg-zinc-950/50 rounded-lg p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <ShieldAlert className="w-4 h-4 text-rose-500/70" />
                      <h3 className="text-[10px] font-medium text-zinc-300 uppercase tracking-widest">Cognitive Deterioration</h3>
                    </div>
                    <p className="text-2xl font-light text-zinc-100 tracking-tight leading-tight">
                      Graph Traversal <br/><span className="text-rose-500">Mastery -18%</span>
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-3 leading-relaxed">Cluster anomaly detected in Semester 4. Root cause analysis points to structural failure in conceptualizing BFS operations.</p>
                  </div>
                </div>
                <div className="flex-1 border border-zinc-800/50 bg-zinc-950/50 rounded-lg p-6 flex flex-col justify-between">
                   <div className="flex items-center gap-3 mb-4">
                     <Cpu className="w-4 h-4 text-blue-500/70" />
                     <h3 className="text-[10px] font-medium text-zinc-300 uppercase tracking-widest">Institutional Health</h3>
                   </div>
                   <div className="flex items-end gap-3">
                     <span className="text-4xl font-light text-zinc-100 tracking-tighter">{liveScore}</span>
                     <span className="text-[10px] text-zinc-500 mb-1 uppercase tracking-widest">Stability Index</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================== */}
        {/* 3. THE ENGINEERING SIGNAL */}
        {/* ========================================================== */}
        <section className="relative py-40 px-6 border-t border-zinc-900/50 bg-[#020202]/60">
          <div className="w-full max-w-7xl mx-auto flex flex-col items-center text-center mb-24">
            <span className="text-[10px] font-medium text-amber-500 tracking-[0.2em] uppercase mb-4 block">02 / The Engineering Signal</span>
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-zinc-100 leading-tight max-w-3xl">
              Visualizing the anatomy of institutional cognition.
            </h2>
            <p className="text-sm text-zinc-500 max-w-2xl mt-6 font-light leading-relaxed">
              The system ingests raw academic submissions, passes them through multiple layers of semantic and deterministic analysis, and outputs structured institutional truth.
            </p>
          </div>

          <div className="w-full max-w-5xl mx-auto relative h-[500px] border border-zinc-800/40 bg-zinc-950/40 rounded-xl overflow-hidden backdrop-blur-xl flex flex-col items-center justify-between py-12 px-8">
            {/* Layer 1: Raw Input */}
            <div className="w-full flex items-center justify-center gap-4">
              <div className="w-1/4 h-[1px] bg-gradient-to-r from-transparent to-zinc-700" />
              <div className="flex items-center gap-3 px-6 py-2 border border-zinc-800/50 bg-zinc-900/50 rounded-full">
                <Database className="w-4 h-4 text-zinc-400" />
                <span className="text-[10px] uppercase tracking-widest text-zinc-300">Raw Academic Ingestion</span>
              </div>
              <div className="w-1/4 h-[1px] bg-gradient-to-l from-transparent to-zinc-700" />
            </div>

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

            <div className="w-[1px] h-16 bg-gradient-to-b from-amber-500/30 to-blue-500/30" />

            {/* Layer 3: Structured Output */}
            <div className="w-full flex items-center justify-center gap-4">
              <div className="w-1/3 h-[1px] bg-gradient-to-r from-transparent to-blue-500/30" />
              <div className="flex items-center gap-3 px-6 py-2 border border-blue-500/30 bg-blue-500/10 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.1)]">
                <Network className="w-4 h-4 text-blue-400" />
                <span className="text-[10px] uppercase tracking-widest text-blue-200">Institutional Truth Matrix</span>
              </div>
              <div className="w-1/3 h-[1px] bg-gradient-to-l from-transparent to-blue-500/30" />
            </div>
          </div>
        </section>

        {/* ========================================================== */}
        {/* 4. THE COMMAND LAYER */}
        {/* ========================================================== */}
        <section className="relative py-40 px-6 border-t border-zinc-900/50 bg-[#000000]">
          <div className="w-full max-w-7xl mx-auto flex flex-col items-center text-center mb-24">
            <span className="text-[10px] font-medium text-emerald-500 tracking-[0.2em] uppercase mb-4 block">03 / The Command Layer</span>
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-zinc-100 leading-tight max-w-4xl">
              Institutional omniscience, centralized.
            </h2>
            <p className="text-base text-zinc-500 max-w-2xl mt-6 font-light leading-relaxed">
              The ultimate vantage point. A high-fidelity cognitive dashboard mapping semantic analysis, risk prediction vectors, and engineering performance intelligence across the entire academic ecosystem.
            </p>
          </div>

          <div className="w-full max-w-6xl mx-auto relative group perspective-[2000px]">
            {/* Massive Dashboard Visual */}
            <div className="relative w-full h-[600px] border border-zinc-800/60 bg-zinc-950/80 rounded-2xl shadow-[0_0_100px_rgba(0,0,0,1)] backdrop-blur-3xl overflow-hidden transform-gpu transition-transform duration-[1.5s] ease-out shadow-black group-hover:rotate-x-2 group-hover:scale-[1.02]">
              <div className="absolute top-0 inset-x-0 h-12 border-b border-zinc-800/50 bg-zinc-900/40 flex items-center justify-between px-6">
                <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 font-mono">Cognitive Command</span>
                <span className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-emerald-500/80 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live Sync
                </span>
              </div>

              <div className="pt-16 p-6 grid grid-cols-12 gap-6 h-full opacity-80">
                <div className="col-span-8 bg-zinc-900/20 border border-zinc-800/40 rounded-xl relative overflow-hidden flex flex-col justify-end">
                  <div className="absolute top-6 left-6">
                    <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono mb-1">Global Semantic Accuracy</p>
                    <p className="text-4xl font-light text-zinc-200">{liveScore}%</p>
                  </div>
                  <svg className="w-full h-48" preserveAspectRatio="none" viewBox="0 0 100 100">
                    <defs>
                      <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="rgba(59, 130, 246, 0.1)" /><stop offset="100%" stopColor="transparent" /></linearGradient>
                    </defs>
                    <path d="M0,100 L0,50 Q10,70 20,40 T40,30 T60,60 T80,20 T100,40 L100,100 Z" fill="url(#grad)" />
                    <path d="M0,50 Q10,70 20,40 T40,30 T60,60 T80,20 T100,40" fill="none" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="0.5" />
                  </svg>
                </div>
                
                <div className="col-span-4 flex flex-col gap-6">
                  <div className="flex-1 bg-zinc-900/20 border border-zinc-800/40 rounded-xl p-6">
                    <p className="text-[10px] uppercase tracking-widest text-rose-500 font-mono mb-4">Risk Vectors</p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-xs text-zinc-400"><span>Plagiarism Threshold</span><span className="text-zinc-200">Critical</span></div>
                      <div className="w-full bg-zinc-800/50 rounded-full h-1"><div className="bg-rose-500/50 h-1 rounded-full w-[85%]" /></div>
                    </div>
                  </div>
                  <div className="flex-1 bg-zinc-900/20 border border-zinc-800/40 rounded-xl p-6">
                     <p className="text-[10px] uppercase tracking-widest text-amber-500 font-mono mb-4">Processing Matrix</p>
                     <div>
                       <p className="text-3xl font-light text-zinc-200">{loadReqs}</p>
                       <p className="text-[9px] uppercase tracking-widest text-zinc-500 mt-1">Active Submissions</p>
                     </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Holographic Ring */}
            <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-64 h-64 border border-zinc-700/20 rounded-full flex items-center justify-center opacity-30 transform -rotate-[30deg] animate-[spin_30s_linear_infinite] pointer-events-none">
              <div className="absolute top-0 w-2 h-2 bg-zinc-500 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
            </div>
          </div>
        </section>

        {/* ========================================================== */}
        {/* 5. FINAL IMMERSIVE CTA */}
        {/* ========================================================== */}
        <section className="relative py-40 flex flex-col justify-center items-center px-6 border-t border-zinc-900/50 bg-black overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(245,158,11,0.05)_0%,_transparent_60%)] pointer-events-none" />
          <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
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

      </main>
    </div>
  );
}