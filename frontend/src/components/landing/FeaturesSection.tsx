import { BrainCircuit, Fingerprint, ShieldAlert, LineChart, FileText, LayoutDashboard } from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI Evaluation Engine",
    description: "Multi-layered neural models analyze syntax, structural logic, and semantic correctness against dynamic faculty rubrics."
  },
  {
    icon: Fingerprint,
    title: "Semantic Similarity Scoring",
    description: "Advanced vector embeddings detect structural plagiarism, even if variable names or code structures are modified."
  },
  {
    icon: ShieldAlert,
    title: "Academic Risk Detection",
    description: "Predictive algorithms flag students showing continuous performance degradation before mid-terms."
  },
  {
    icon: LineChart,
    title: "Department Intelligence",
    description: "Macro-level analytics provide HODs with real-time insight into curriculum difficulty and faculty load."
  },
  {
    icon: FileText,
    title: "AI Feedback Generation",
    description: "Automatically generate personalized remediation advice, highlighting specific code smells or theory gaps."
  },
  {
    icon: LayoutDashboard,
    title: "Engineering Performance",
    description: "Map student progression across disparate subjects to build comprehensive cognitive profiles."
  }
];

export function FeaturesSection() {
  return (
    <section className="py-32 bg-[#0a0a0a] relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-amber-500 font-medium tracking-widest uppercase text-xs mb-4 block">Core Capabilities</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-100 mb-6">
            Intelligent Infrastructure
          </h2>
          <p className="text-lg text-zinc-400 leading-relaxed">
            A comprehensive suite of academic tools powered by state-of-the-art language models and deterministic heuristics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="group relative p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800/60 overflow-hidden backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <feature.icon className="w-8 h-8 text-amber-500 mb-6" />
                <h3 className="text-xl font-medium text-zinc-200 mb-3">{feature.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
