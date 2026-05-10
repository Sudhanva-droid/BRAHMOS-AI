"use client";

import { Eye, FileText } from "lucide-react";
import { useState } from "react";
import { EvaluationReportModal } from "./EvaluationReportModal";

const evaluations = [
  {
    id: "EV-091",
    student: "Alex Rivera",
    subject: "Data Structures",
    assignment: "Final Project",
    score: "92/100",
    confidence: "98%",
    status: "Evaluated",
  },
  {
    id: "EV-092",
    student: "Sarah Chen",
    subject: "Data Structures",
    assignment: "Final Project",
    score: "85/100",
    confidence: "95%",
    status: "Evaluated",
  },
  {
    id: "EV-093",
    student: "Michael Ross",
    subject: "Data Structures",
    assignment: "Final Project",
    score: "-",
    confidence: "-",
    status: "Pending",
  },
  {
    id: "EV-094",
    student: "Emma Watson",
    subject: "Data Structures",
    assignment: "Final Project",
    score: "98/100",
    confidence: "74%",
    status: "Flagged",
  },
  {
    id: "EV-095",
    student: "James Miller",
    subject: "Data Structures",
    assignment: "Final Project",
    score: "65/100",
    confidence: "60%",
    status: "Low Confidence",
  },
];

export function EvaluationsTable() {
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  return (
    <>
      <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg overflow-hidden h-full">
        <div className="border-b border-zinc-800/60 px-6 py-5 flex items-center justify-between">
          <h3 className="text-sm font-medium text-zinc-100">
            Student Evaluation Results
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-zinc-800/60">
            <thead>
              <tr>
                <th
                  scope="col"
                  className="py-3.5 pl-6 pr-3 text-left text-xs font-medium uppercase tracking-widest text-zinc-500"
                >
                  Student Name
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500"
                >
                  Subject
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500"
                >
                  Assignment
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500"
                >
                  AI Score
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500"
                >
                  Confidence
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500"
                >
                  Status
                </th>
                <th scope="col" className="relative py-3.5 pl-3 pr-6">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 bg-transparent">
              {evaluations.map((ev) => (
                <tr
                  key={ev.id}
                  className="hover:bg-zinc-800/20 transition-colors group"
                >
                  <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-zinc-200">
                    {ev.student}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-zinc-400">
                    {ev.subject}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-zinc-400">
                    {ev.assignment}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm font-medium text-zinc-200">
                    {ev.score}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm font-medium text-amber-500">
                    {ev.confidence}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                        ev.status === "Evaluated"
                          ? "bg-emerald-400/10 text-emerald-400 ring-emerald-400/20"
                          : ev.status === "Pending"
                          ? "bg-zinc-500/10 text-zinc-400 ring-zinc-500/20"
                          : ev.status === "Flagged"
                          ? "bg-rose-400/10 text-rose-400 ring-rose-400/20"
                          : "bg-amber-400/10 text-amber-400 ring-amber-400/20"
                      }`}
                    >
                      {ev.status}
                    </span>
                  </td>
                  <td className="relative whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium">
                    <button
                      onClick={() => setSelectedStudent(ev.student)}
                      className="text-zinc-500 hover:text-amber-500 transition-colors opacity-0 group-hover:opacity-100 flex items-center gap-1.5 ml-auto"
                    >
                      <Eye className="h-4 w-4" />
                      <span className="text-xs uppercase tracking-wider">Report</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <EvaluationReportModal
        isOpen={selectedStudent !== null}
        onClose={() => setSelectedStudent(null)}
        studentName={selectedStudent || undefined}
      />
    </>
  );
}
