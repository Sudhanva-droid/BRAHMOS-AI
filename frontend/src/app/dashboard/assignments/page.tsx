"use client";

import { useState } from "react";
import { Plus, CheckCircle, Clock, FileText, UploadCloud } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { AssignmentsTable } from "@/components/assignments/AssignmentsTable";
import { CreateAssignmentModal } from "@/components/assignments/CreateAssignmentModal";

export default function AssignmentsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-zinc-100 mb-1">
            Assignment Management
          </h1>
          <p className="text-sm font-medium text-zinc-400">
            Create and track evaluation pipelines.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-black text-sm font-medium rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-[#0a0a0a] transition-all transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Assignment
        </button>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Active Assignments"
          value="12"
          trend="+2"
          icon={<FileText className="w-5 h-5 text-amber-500" />}
        />
        <StatCard
          title="Pending Evaluations"
          value="48"
          trend="-15%"
          icon={<Clock className="w-5 h-5 text-amber-500" />}
        />
        <StatCard
          title="Average Score"
          value="86.4%"
          trend="+2.1%"
          icon={<CheckCircle className="w-5 h-5 text-amber-500" />}
        />
        <StatCard
          title="Submissions Received"
          value="426"
          trend="+34"
          icon={<UploadCloud className="w-5 h-5 text-amber-500" />}
        />
      </div>

      <div className="mt-8">
        <AssignmentsTable />
      </div>

      <CreateAssignmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
