"use client";

import { X, CheckCircle2, AlertTriangle, ShieldAlert, Zap, FileText } from "lucide-react";

export function EvaluationReportModal({
  isOpen,
  onClose,
  studentName = "Alex Rivera",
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
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto transform rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl transition-all">
        
        {/* Header */}
        <div className="sticky top-0 z-10 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur px-6 py-5 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-zinc-100 tracking-tight flex items-center gap-2">
              <SparkleIcon className="h-5 w-5 text-amber-500" />
              AI Evaluation Report: {studentName}
            </h3>
            <p className="text-xs font-medium text-zinc-500 mt-1 uppercase tracking-widest">
              Data Structures Final Assignment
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
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-4">
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest mb-1">Final Score</p>
              <p className="text-3xl font-medium tracking-tight text-emerald-400">92/100</p>
            </div>
            <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-4">
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest mb-1">AI Confidence</p>
              <p className="text-3xl font-medium tracking-tight text-amber-500">98.4%</p>
            </div>
            <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/40 p-4">
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest mb-1">Plagiarism Risk</p>
              <p className="text-3xl font-medium tracking-tight text-emerald-400">Low (2%)</p>
            </div>
          </div>

          {/* AI Feedback */}
          <div>
            <h4 className="text-sm font-medium text-zinc-100 mb-3 flex items-center">
              <FileText className="h-4 w-4 mr-2 text-amber-500" />
              AI-Generated Feedback
            </h4>
            <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/20 p-5 text-sm text-zinc-300 leading-relaxed">
              The submission demonstrates a strong understanding of core data structure implementations. The custom Hash Map implementation efficiently handles collisions using chaining, and the time complexity analysis is accurate. However, the Red-Black Tree insertion algorithm misses one edge case during recoloring when the uncle node is red, which could lead to violations of the tree properties in deeply nested structures.
            </div>
          </div>

          {/* Strengths & Weaknesses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-zinc-100 mb-3 flex items-center">
                <CheckCircle2 className="h-4 w-4 mr-2 text-emerald-500" />
                Detected Strengths
              </h4>
              <ul className="space-y-2">
                <li className="flex items-start text-sm text-zinc-400">
                  <span className="mr-2 text-emerald-500">•</span> Memory-efficient pointer usage
                </li>
                <li className="flex items-start text-sm text-zinc-400">
                  <span className="mr-2 text-emerald-500">•</span> Accurate Big-O documentation
                </li>
                <li className="flex items-start text-sm text-zinc-400">
                  <span className="mr-2 text-emerald-500">•</span> Clean, modular class design
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-medium text-zinc-100 mb-3 flex items-center">
                <AlertTriangle className="h-4 w-4 mr-2 text-amber-500" />
                Weak Concepts
              </h4>
              <ul className="space-y-2">
                <li className="flex items-start text-sm text-zinc-400">
                  <span className="mr-2 text-rose-500">•</span> Red-Black Tree recoloring logic
                </li>
                <li className="flex items-start text-sm text-zinc-400">
                  <span className="mr-2 text-rose-500">•</span> Edge case handling in generic types
                </li>
              </ul>
            </div>
          </div>

          {/* Rubric Breakdown */}
          <div>
            <h4 className="text-sm font-medium text-zinc-100 mb-3">Rubric Breakdown</h4>
            <div className="rounded-xl border border-zinc-800/60 overflow-hidden">
              <table className="min-w-full divide-y divide-zinc-800/60">
                <thead className="bg-zinc-900/40">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-widest text-zinc-500">Criteria</th>
                    <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-widest text-zinc-500">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60 bg-transparent">
                  <tr>
                    <td className="px-4 py-3 text-sm text-zinc-300">Code Correctness & Logic</td>
                    <td className="px-4 py-3 text-sm text-zinc-300 font-medium text-right">36/40</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-sm text-zinc-300">Algorithmic Efficiency</td>
                    <td className="px-4 py-3 text-sm text-zinc-300 font-medium text-right">28/30</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-sm text-zinc-300">Documentation & Readability</td>
                    <td className="px-4 py-3 text-sm text-zinc-300 font-medium text-right">18/20</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-sm text-zinc-300">Edge Case Handling</td>
                    <td className="px-4 py-3 text-sm text-zinc-300 font-medium text-right">10/10</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Integrity Analytics */}
          <div>
            <h4 className="text-sm font-medium text-zinc-100 mb-3 flex items-center">
              <ShieldAlert className="h-4 w-4 mr-2 text-zinc-400" />
              Integrity & Semantic Analytics
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/20 p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest mb-1">Semantic Similarity</p>
                  <p className="text-sm text-zinc-300">Compared against 142 peers</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-medium text-sm">
                  14%
                </div>
              </div>
              <div className="rounded-xl border border-zinc-800/60 bg-zinc-900/20 p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest mb-1">AI Generation Risk</p>
                  <p className="text-sm text-zinc-300">Stylometry analysis</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-medium text-sm">
                  Low
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

function SparkleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </svg>
  );
}
