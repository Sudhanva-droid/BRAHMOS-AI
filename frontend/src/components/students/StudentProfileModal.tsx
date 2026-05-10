"use client";

import { X, Sparkles, AlertTriangle, FileText, CheckCircle2, BrainCircuit } from "lucide-react";

export function StudentProfileModal({
  isOpen,
  onClose,
  studentName = "James Miller",
}: {
  isOpen: boolean;
  onClose: () => void;
  studentName?: string;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
      <div
        className="fixed inset-0 bg-[#0a0a0a]/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto transform rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl transition-all">
        
        {/* Header */}
        <div className="sticky top-0 z-10 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur px-6 py-5 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-zinc-100 tracking-tight flex items-center gap-2">
              <BrainCircuit className="h-5 w-5 text-amber-500" />
              AI Student Dossier: {studentName}
            </h3>
            <p className="text-xs font-medium text-zinc-500 mt-1 uppercase tracking-widest">
              USN: 1BM20CS156 | 6th Semester, CSE
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          
          {/* Top Score Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-4">
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest mb-1">Avg Score</p>
              <p className="text-3xl font-medium tracking-tight text-rose-400">42%</p>
            </div>
            <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-4">
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest mb-1">Submissions</p>
              <p className="text-3xl font-medium tracking-tight text-zinc-100">8/11</p>
            </div>
            <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 sm:col-span-2 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-rose-500 uppercase tracking-widest mb-1 flex items-center">
                  <AlertTriangle className="w-3 h-3 mr-1" /> High Risk Profile
                </p>
                <p className="text-sm text-zinc-300">Consistent score degradation over 3 weeks.</p>
              </div>
            </div>
          </div>

          {/* AI Recommendations */}
          <div>
            <h4 className="text-sm font-medium text-zinc-100 mb-3 flex items-center">
              <Sparkles className="h-4 w-4 mr-2 text-amber-500" />
              AI Directives & Recommendations
            </h4>
            <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-5 text-sm text-zinc-300 leading-relaxed">
              <span className="font-semibold text-amber-400">Immediate Action Required:</span> {studentName} demonstrates a fundamental misunderstanding of memory management in OS concepts. Recommend scheduling a mandatory 1-on-1 session before the upcoming midterm. Generate targeted practice questions focusing on Paging and Segmentation.
            </div>
          </div>

          {/* Strengths & Weaknesses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-zinc-100 mb-3 flex items-center">
                <CheckCircle2 className="h-4 w-4 mr-2 text-emerald-500" />
                Demonstrated Strengths
              </h4>
              <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-4 space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-300">Database Query Optimization</span>
                  <span className="text-emerald-400 font-medium">85% Mastery</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-300">Frontend UI/UX Implementation</span>
                  <span className="text-emerald-400 font-medium">92% Mastery</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-zinc-100 mb-3 flex items-center">
                <AlertTriangle className="h-4 w-4 mr-2 text-rose-500" />
                Critical Weaknesses
              </h4>
              <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-4 space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-300">OS Memory Management</span>
                  <span className="text-rose-400 font-medium">21% Mastery</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-zinc-300">Advanced Graph Algorithms</span>
                  <span className="text-rose-400 font-medium">34% Mastery</span>
                </div>
              </div>
            </div>
          </div>

          {/* Assignment History */}
          <div>
            <h4 className="text-sm font-medium text-zinc-100 mb-3 flex items-center">
              <FileText className="h-4 w-4 mr-2 text-zinc-400" />
              Recent Assignment History
            </h4>
            <div className="rounded-xl border border-zinc-800/60 overflow-hidden">
              <table className="min-w-full divide-y divide-zinc-800/60">
                <thead className="bg-zinc-900/40">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-widest text-zinc-500">Assignment</th>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-widest text-zinc-500">Subject</th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-widest text-zinc-500">Score</th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-widest text-zinc-500">Plagiarism Risk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60 bg-transparent">
                  <tr>
                    <td className="px-4 py-3 text-sm text-zinc-300">Paging Algorithm Sim</td>
                    <td className="px-4 py-3 text-sm text-zinc-400">OS</td>
                    <td className="px-4 py-3 text-sm font-medium text-rose-400 text-right">32/100</td>
                    <td className="px-4 py-3 text-sm text-emerald-400 font-medium text-right">Low</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-sm text-zinc-300">React State Context</td>
                    <td className="px-4 py-3 text-sm text-zinc-400">Web Dev</td>
                    <td className="px-4 py-3 text-sm font-medium text-emerald-400 text-right">94/100</td>
                    <td className="px-4 py-3 text-sm text-emerald-400 font-medium text-right">Low</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-sm text-zinc-300">Dijkstra Implementation</td>
                    <td className="px-4 py-3 text-sm text-zinc-400">Algorithms</td>
                    <td className="px-4 py-3 text-sm font-medium text-amber-400 text-right">60/100</td>
                    <td className="px-4 py-3 text-sm text-rose-400 font-medium text-right">High (78%)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
