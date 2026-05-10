import { Building2, BookOpen } from "lucide-react";

export function InstitutionSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-zinc-100 tracking-tight">Institution Configuration</h3>
        <p className="text-sm text-zinc-500 mt-1">Manage core academic structural settings for your college and department.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-medium uppercase tracking-widest text-zinc-500 flex items-center">
            <Building2 className="w-3.5 h-3.5 mr-1.5" />
            College Name
          </label>
          <input
            type="text"
            defaultValue="BMS College of Engineering"
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-medium uppercase tracking-widest text-zinc-500 flex items-center">
            <BookOpen className="w-3.5 h-3.5 mr-1.5" />
            Department Name
          </label>
          <input
            type="text"
            defaultValue="Computer Science & Engineering"
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium uppercase tracking-widest text-zinc-500">Current Semester Configuration</label>
        <select className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all appearance-none">
          <option>Fall 2026</option>
          <option>Spring 2026</option>
          <option>Summer 2026</option>
        </select>
      </div>

      <div className="pt-6 border-t border-zinc-800/60">
        <h4 className="text-sm font-medium text-zinc-100 mb-4">Grading Scale System</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3">
            <p className="text-xs text-zinc-500 uppercase tracking-widest mb-1">S Grade</p>
            <p className="text-sm font-medium text-emerald-400">90 - 100</p>
          </div>
          <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3">
            <p className="text-xs text-zinc-500 uppercase tracking-widest mb-1">A Grade</p>
            <p className="text-sm font-medium text-emerald-400">80 - 89</p>
          </div>
          <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3">
            <p className="text-xs text-zinc-500 uppercase tracking-widest mb-1">B Grade</p>
            <p className="text-sm font-medium text-amber-400">70 - 79</p>
          </div>
          <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3">
            <p className="text-xs text-zinc-500 uppercase tracking-widest mb-1">C Grade</p>
            <p className="text-sm font-medium text-amber-400">60 - 69</p>
          </div>
        </div>
      </div>
    </div>
  );
}
