"use client";

import { Eye, ShieldAlert, CheckCircle2, AlertTriangle, TrendingDown } from "lucide-react";
import { useState } from "react";
import { StudentProfileModal } from "./StudentProfileModal";

const students = [
  {
    id: "1BM20CS001",
    name: "Alex Rivera",
    semester: "6th",
    department: "CSE",
    avgScore: "92%",
    riskLevel: "Low Risk",
    status: "Up to date",
  },
  {
    id: "1BM20CS042",
    name: "Sarah Chen",
    semester: "6th",
    department: "CSE",
    avgScore: "85%",
    riskLevel: "Low Risk",
    status: "Up to date",
  },
  {
    id: "1BM20CS089",
    name: "Michael Ross",
    semester: "6th",
    department: "CSE",
    avgScore: "68%",
    riskLevel: "Medium Risk",
    status: "1 Pending",
  },
  {
    id: "1BM20CS104",
    name: "Emma Watson",
    semester: "6th",
    department: "CSE",
    avgScore: "94%",
    riskLevel: "Low Risk",
    status: "Up to date",
  },
  {
    id: "1BM20CS156",
    name: "James Miller",
    semester: "6th",
    department: "CSE",
    avgScore: "42%",
    riskLevel: "High Risk",
    status: "3 Missing",
  },
];

export function StudentsTable() {
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  return (
    <>
      <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg overflow-hidden h-full">
        <div className="border-b border-zinc-800/60 px-6 py-5 flex items-center justify-between">
          <h3 className="text-sm font-medium text-zinc-100">
            Student Roster
          </h3>
          <span className="text-xs font-medium text-zinc-500 uppercase tracking-widest">
            {students.length} Total Students
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-zinc-800/60">
            <thead>
              <tr>
                <th scope="col" className="py-3.5 pl-6 pr-3 text-left text-xs font-medium uppercase tracking-widest text-zinc-500">Student Name</th>
                <th scope="col" className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500">USN / ID</th>
                <th scope="col" className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500">Sem & Dept</th>
                <th scope="col" className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500">Avg Score</th>
                <th scope="col" className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500">AI Risk Level</th>
                <th scope="col" className="px-3 py-3.5 text-left text-xs font-medium uppercase tracking-widest text-zinc-500">Submissions</th>
                <th scope="col" className="relative py-3.5 pl-3 pr-6"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 bg-transparent">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-zinc-800/20 transition-colors group">
                  <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-zinc-200">
                    {student.name}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-zinc-400 font-mono text-xs">
                    {student.id}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-zinc-400">
                    {student.semester} - {student.department}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm font-medium text-zinc-200">
                    {student.avgScore}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm">
                    <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                      student.riskLevel === "Low Risk" ? "bg-emerald-400/10 text-emerald-400 ring-emerald-400/20" :
                      student.riskLevel === "Medium Risk" ? "bg-amber-400/10 text-amber-400 ring-amber-400/20" :
                      "bg-rose-400/10 text-rose-400 ring-rose-400/20"
                    }`}>
                      {student.riskLevel === "Low Risk" && <CheckCircle2 className="w-3 h-3 mr-1" />}
                      {student.riskLevel === "Medium Risk" && <AlertTriangle className="w-3 h-3 mr-1" />}
                      {student.riskLevel === "High Risk" && <ShieldAlert className="w-3 h-3 mr-1" />}
                      {student.riskLevel}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm">
                    <span className={`text-xs ${
                      student.status === "Up to date" ? "text-zinc-400" :
                      "text-amber-500 font-medium flex items-center"
                    }`}>
                      {student.status !== "Up to date" && <TrendingDown className="w-3 h-3 mr-1" />}
                      {student.status}
                    </span>
                  </td>
                  <td className="relative whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium">
                    <button
                      onClick={() => setSelectedStudent(student.name)}
                      className="text-zinc-500 hover:text-amber-500 transition-colors opacity-0 group-hover:opacity-100 flex items-center gap-1.5 ml-auto"
                    >
                      <Eye className="h-4 w-4" />
                      <span className="text-xs uppercase tracking-wider">Profile</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <StudentProfileModal
        isOpen={selectedStudent !== null}
        onClose={() => setSelectedStudent(null)}
        studentName={selectedStudent || undefined}
      />
    </>
  );
}
