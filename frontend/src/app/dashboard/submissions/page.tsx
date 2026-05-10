"use client";

import { SubmissionDropzone } from "@/components/submissions/SubmissionDropzone";
import { AssignmentDetailsCard } from "@/components/submissions/AssignmentDetailsCard";
import { SubmissionStatusTracker } from "@/components/submissions/SubmissionStatusTracker";
import { SubmissionHistoryTable } from "@/components/submissions/SubmissionHistoryTable";

export default function SubmissionsPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-medium tracking-tight text-zinc-100 mb-1">
          Student Submissions
        </h1>
        <p className="text-sm font-medium text-zinc-400">
          Upload assignments and track AI evaluation status.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Details & Upload */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AssignmentDetailsCard />
            <SubmissionDropzone />
          </div>
        </div>

        {/* Right Column: Status Tracker */}
        <div className="lg:col-span-1">
          <SubmissionStatusTracker />
        </div>
      </div>

      <SubmissionHistoryTable />
    </div>
  );
}
