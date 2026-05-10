"use client";

import { useState } from "react";
import { X, UploadCloud } from "lucide-react";

export function CreateAssignmentModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
      <div
        className="fixed inset-0 bg-[#0a0a0a]/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <div className="relative w-full max-w-lg transform overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl transition-all">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-medium text-zinc-100 tracking-tight">
            Create New Assignment
          </h3>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-xs font-medium uppercase tracking-widest text-zinc-500 mb-1.5">
              Assignment Title
            </label>
            <input
              type="text"
              className="block w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-colors"
              placeholder="e.g. Midterm Data Structures Project"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium uppercase tracking-widest text-zinc-500 mb-1.5">
                Subject
              </label>
              <select className="block w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-colors appearance-none">
                <option>Computer Science</option>
                <option>Mathematics</option>
                <option>Physics</option>
                <option>Engineering</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-widest text-zinc-500 mb-1.5">
                Semester
              </label>
              <select className="block w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-colors appearance-none">
                <option>Fall 2026</option>
                <option>Spring 2026</option>
                <option>Summer 2026</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-widest text-zinc-500 mb-1.5">
              Due Date
            </label>
            <input
              type="date"
              className="block w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-colors [color-scheme:dark]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-widest text-zinc-500 mb-1.5">
              Rubric / Model Answer
            </label>
            <div className="mt-1 flex justify-center rounded-lg border border-dashed border-zinc-800 px-6 py-8 hover:border-amber-500/50 hover:bg-amber-500/5 transition-all cursor-pointer">
              <div className="text-center">
                <UploadCloud className="mx-auto h-8 w-8 text-zinc-500" />
                <div className="mt-4 flex text-sm leading-6 text-zinc-400">
                  <span className="relative rounded-md font-medium text-amber-500 hover:text-amber-400 focus-within:outline-none">
                    <span>Upload a file</span>
                  </span>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs leading-5 text-zinc-500 mt-1">
                  PDF, DOCX up to 10MB
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black text-sm font-medium rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-zinc-950 transition-all"
            >
              Create Assignment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
