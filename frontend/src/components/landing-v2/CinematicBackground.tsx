"use client";

export function CinematicBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#020202]">
      
      {/* Deep Space / Interstellar Atmosphere Base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(20,20,22,1)_0%,_rgba(2,2,2,1)_100%)] opacity-80" />
      
      {/* Massive Volumetric Lighting Orbs */}
      <div className="absolute top-[-10%] left-[20%] w-[1200px] h-[800px] bg-zinc-600/10 rounded-full blur-[150px] opacity-30 mix-blend-screen animate-[pulse_10s_ease-in-out_infinite]" />
      <div className="absolute top-[40%] right-[-10%] w-[900px] h-[700px] bg-amber-500/5 rounded-full blur-[160px] opacity-40 mix-blend-screen animate-[pulse_15s_ease-in-out_infinite_reverse]" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[1000px] h-[800px] bg-blue-500/5 rounded-full blur-[180px] opacity-30 mix-blend-screen" />

      {/* Abstract Institutional Topology */}
      <div className="absolute inset-0 opacity-[0.015] mix-blend-screen" style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 1) 1px, transparent 1px)`,
        backgroundSize: '120px 120px',
        maskImage: 'radial-gradient(ellipse at 50% 50%, black 20%, transparent 70%)',
        WebkitMaskImage: 'radial-gradient(ellipse at 50% 50%, black 20%, transparent 70%)'
      }} />

      {/* Floating Holographic Artifacts (Out of focus) */}
      <div className="absolute top-[15%] left-[5%] w-96 h-96 border border-zinc-800/10 bg-zinc-900/5 rounded-full blur-[40px] opacity-20 transform -translate-y-10 animate-[bounce_20s_infinite]" />
      <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] border border-amber-500/5 bg-amber-900/5 rounded-[100%] blur-[60px] opacity-20 transform translate-y-10 animate-[bounce_25s_infinite_reverse]" />

      {/* Ambient Moving Particles (Cognitive Nodes) */}
      <div className="absolute inset-0">
        <div className="absolute top-[20%] left-[30%] w-1 h-1 bg-amber-500/40 rounded-full blur-[1px] animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite]" />
        <div className="absolute top-[60%] left-[60%] w-1.5 h-1.5 bg-blue-500/30 rounded-full blur-[1px] animate-[ping_6s_cubic-bezier(0,0,0.2,1)_infinite_1s]" />
        <div className="absolute top-[80%] left-[20%] w-2 h-2 bg-emerald-500/20 rounded-full blur-[2px] animate-[pulse_5s_ease-in-out_infinite]" />
        <div className="absolute top-[35%] left-[80%] w-1 h-1 bg-zinc-400/40 rounded-full blur-[1px] animate-[ping_8s_cubic-bezier(0,0,0.2,1)_infinite_2s]" />
      </div>

      {/* Extreme Cinematic Film Grain (Top Layer) */}
      <div 
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay pointer-events-none z-50" 
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }} 
      />
    </div>
  );
}
