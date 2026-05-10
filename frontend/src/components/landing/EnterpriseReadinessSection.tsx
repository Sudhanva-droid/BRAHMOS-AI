import { ShieldCheck, Cloud, Lock, Server } from "lucide-react";

export function EnterpriseReadinessSection() {
  return (
    <section className="py-32 bg-zinc-950 relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-emerald-500 font-medium tracking-widest uppercase text-xs mb-4 block">Enterprise Readiness</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-100 mb-6">
            Built for Institutional Scale
          </h2>
          <p className="text-lg text-zinc-400 leading-relaxed">
            Secure, scalable, and fully compliant architecture designed to handle the rigorous demands of engineering universities.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 bg-zinc-900/40 border border-zinc-800/60 rounded-2xl">
            <Lock className="w-8 h-8 text-emerald-500 mb-4" />
            <h4 className="text-lg font-medium text-zinc-200 mb-2">Role-Based Access</h4>
            <p className="text-sm text-zinc-400">Granular permissions for HODs, Faculty, and Students ensuring strict data privacy.</p>
          </div>
          <div className="p-6 bg-zinc-900/40 border border-zinc-800/60 rounded-2xl">
            <Server className="w-8 h-8 text-emerald-500 mb-4" />
            <h4 className="text-lg font-medium text-zinc-200 mb-2">Scalable Infrastructure</h4>
            <p className="text-sm text-zinc-400">Process tens of thousands of concurrent submissions during peak exam seasons without throttling.</p>
          </div>
          <div className="p-6 bg-zinc-900/40 border border-zinc-800/60 rounded-2xl">
            <ShieldCheck className="w-8 h-8 text-emerald-500 mb-4" />
            <h4 className="text-lg font-medium text-zinc-200 mb-2">Secure Pipelines</h4>
            <p className="text-sm text-zinc-400">End-to-end encryption for all academic intellectual property and student grading records.</p>
          </div>
          <div className="p-6 bg-zinc-900/40 border border-zinc-800/60 rounded-2xl">
            <Cloud className="w-8 h-8 text-emerald-500 mb-4" />
            <h4 className="text-lg font-medium text-zinc-200 mb-2">Cloud Integration</h4>
            <p className="text-sm text-zinc-400">Seamlessly deploy alongside existing LMS platforms via our robust API architecture.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
