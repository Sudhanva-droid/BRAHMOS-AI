import { Calendar, Clock, BookOpen, AlertCircle } from "lucide-react";

export function AssignmentDetailsCard() {
  return (
    <div className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-xl shadow-lg p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-medium text-zinc-100">
            Current Assignment
          </h3>
          <p className="text-xs font-medium text-zinc-500 mt-1 uppercase tracking-widest">
            Due in 2 days
          </p>
        </div>
        <span className="inline-flex items-center rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-500 ring-1 ring-inset ring-amber-500/20">
          Open
        </span>
      </div>

      <div className="flex-1">
        <h4 className="text-xl font-medium tracking-tight text-zinc-100 mb-2">
          Advanced React Architecture
        </h4>
        <p className="text-sm text-zinc-400 leading-relaxed mb-6">
          Implement a complex state management system using React Context and Reducers. Include proper TypeScript definitions and a modular folder structure.
        </p>

        <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
          <div className="sm:col-span-1">
            <dt className="text-xs font-medium uppercase tracking-widest text-zinc-500 mb-1 flex items-center">
              <BookOpen className="h-3.5 w-3.5 mr-1.5" />
              Subject
            </dt>
            <dd className="text-sm font-medium text-zinc-200">
              Computer Science
            </dd>
          </div>
          <div className="sm:col-span-1">
            <dt className="text-xs font-medium uppercase tracking-widest text-zinc-500 mb-1 flex items-center">
              <Calendar className="h-3.5 w-3.5 mr-1.5" />
              Due Date
            </dt>
            <dd className="text-sm font-medium text-zinc-200">
              Oct 28, 2026
            </dd>
          </div>
          <div className="sm:col-span-1">
            <dt className="text-xs font-medium uppercase tracking-widest text-zinc-500 mb-1 flex items-center">
              <Clock className="h-3.5 w-3.5 mr-1.5" />
              Time Remaining
            </dt>
            <dd className="text-sm font-medium text-amber-500">
              48h 12m
            </dd>
          </div>
          <div className="sm:col-span-1">
            <dt className="text-xs font-medium uppercase tracking-widest text-zinc-500 mb-1 flex items-center">
              <AlertCircle className="h-3.5 w-3.5 mr-1.5" />
              Max Attempts
            </dt>
            <dd className="text-sm font-medium text-zinc-200">
              2 Allowed
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
