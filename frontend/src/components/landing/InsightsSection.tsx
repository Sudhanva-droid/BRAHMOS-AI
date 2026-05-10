"use client";

import { AlertTriangle, TrendingDown, Users } from "lucide-react";

export function InsightsSection() {
  return (
    <section className="py-32 bg-[#0a0a0a] relative border-t border-zinc-900 overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        
        <div className="lg:w-1/2">
          <span className="text-rose-500 font-medium tracking-widest uppercase text-xs mb-4 block">Actionable Intelligence</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-100 mb-6">
            Predictive Academic Insights
          </h2>
          <p className="text-lg text-zinc-400 leading-relaxed mb-8">
            Move from reactive grading to proactive intervention. BRAHMOS AI continuously analyzes evaluation metadata to surface critical institutional blind spots in real-time.
          </p>
          <ul className="space-y-4">
            <li className="flex items-start text-zinc-300">
              <span className="text-amber-500 mr-3 mt-1">✦</span>
              Identify systemic curriculum failures instantly.
            </li>
            <li className="flex items-start text-zinc-300">
              <span className="text-amber-500 mr-3 mt-1">✦</span>
              Automate remediation scheduling for at-risk cohorts.
            </li>
            <li className="flex items-start text-zinc-300">
              <span className="text-amber-500 mr-3 mt-1">✦</span>
              Ensure faculty evaluation standards remain consistent.
            </li>
          </ul>
        </div>

        <div className="lg:w-1/2 w-full space-y-6">
          
          {/* Insight Card 1 */}
          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 backdrop-blur-xl shadow-2xl transform lg:-translate-x-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-rose-500/10 rounded-xl text-rose-500">
                <TrendingDown className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-zinc-200 mb-1">Curriculum Alert</h4>
                <p className="text-sm text-zinc-400">
                  <span className="text-zinc-200 font-medium">Recursion mastery dropped 18%</span> across Semester 3 compared to historical averages.
                </p>
              </div>
            </div>
          </div>

          {/* Insight Card 2 */}
          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 backdrop-blur-xl shadow-2xl">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-amber-500/10 rounded-xl text-amber-500">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-zinc-200 mb-1">Intervention Required</h4>
                <p className="text-sm text-zinc-400">
                  <span className="text-zinc-200 font-medium">14 students</span> require immediate intervention in DBMS Normalization concepts.
                </p>
              </div>
            </div>
          </div>

          {/* Insight Card 3 */}
          <div className="p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 backdrop-blur-xl shadow-2xl transform lg:translate-x-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-zinc-200 mb-1">System Confidence Warning</h4>
                <p className="text-sm text-zinc-400">
                  <span className="text-zinc-200 font-medium">Low-confidence evaluations</span> detected in Operating Systems assessments due to ambiguous rubric criteria.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
