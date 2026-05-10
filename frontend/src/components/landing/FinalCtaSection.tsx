import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCtaSection() {
  return (
    <section className="py-32 bg-[#0a0a0a] relative border-t border-zinc-900 overflow-hidden">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-zinc-100 to-zinc-500 mb-6">
          Modernize Engineering Evaluation Infrastructure.
        </h2>
        <p className="text-lg md:text-xl text-zinc-400 mb-10 leading-relaxed max-w-2xl mx-auto">
          Deploy AI-powered academic intelligence across your institution and eliminate evaluation friction permanently.
        </p>

        <Link href="/register" className="inline-flex items-center justify-center px-10 py-5 text-base font-medium text-black bg-amber-500 hover:bg-amber-400 rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_8px_rgba(245,158,11,0.2)]">
          Request Institutional Demo
          <ArrowRight className="ml-2 w-5 h-5" />
        </Link>
      </div>
    </section>
  );
}
