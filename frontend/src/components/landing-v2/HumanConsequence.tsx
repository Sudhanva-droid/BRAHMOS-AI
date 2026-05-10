import { Users, GraduationCap, Clock } from "lucide-react";

export function HumanConsequence() {
  return (
    <section className="relative py-32 flex flex-col justify-center px-6 z-10 border-t border-zinc-900/50 bg-[#020202]/80">
      
      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        
        <div className="lg:w-1/2">
          <span className="text-[10px] font-medium text-amber-500 tracking-[0.2em] uppercase mb-4 block">03 / The Human Consequence</span>
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-zinc-100 leading-tight mb-8">
            Reclaiming the capacity to actually teach.
          </h2>
          <div className="space-y-6">
            <p className="text-sm text-zinc-400 font-light leading-relaxed">
              When institutional evaluation is autonomous, faculty are no longer manual graders. They become high-level academic operators.
            </p>
            <p className="text-sm text-zinc-400 font-light leading-relaxed">
              BRAHMOS AI eliminates the subjective variance of fatigue, detects structural plagiarism with mathematical certainty, and returns thousands of hours back to the institution.
            </p>
          </div>
        </div>

        <div className="lg:w-1/2 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          <div className="p-6 border border-zinc-800/50 bg-zinc-950/50 rounded-lg flex flex-col gap-4">
            <Clock className="w-5 h-5 text-emerald-500" />
            <div>
              <p className="text-2xl font-light text-zinc-200">3,400<span className="text-sm text-zinc-500">hrs</span></p>
              <p className="text-[10px] uppercase tracking-widest text-zinc-500 mt-1">Saved per semester</p>
            </div>
          </div>

          <div className="p-6 border border-zinc-800/50 bg-zinc-950/50 rounded-lg flex flex-col gap-4">
            <Users className="w-5 h-5 text-blue-500" />
            <div>
              <p className="text-2xl font-light text-zinc-200">Zero</p>
              <p className="text-[10px] uppercase tracking-widest text-zinc-500 mt-1">Subjective Variance</p>
            </div>
          </div>

          <div className="p-6 border border-zinc-800/50 bg-zinc-950/50 rounded-lg flex flex-col gap-4 sm:col-span-2">
            <GraduationCap className="w-5 h-5 text-amber-500" />
            <div>
              <p className="text-2xl font-light text-zinc-200">Precision Intervention</p>
              <p className="text-[10px] uppercase tracking-widest text-zinc-500 mt-1">At-risk students identified weeks before failure</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
