import { Users, UserPlus, Shield } from "lucide-react";

export function UserManagementSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-zinc-100 tracking-tight flex items-center">
          <Users className="w-5 h-5 mr-2 text-blue-500" />
          User Management
        </h3>
        <p className="text-sm text-zinc-500 mt-1">Configure role-based access controls and manage faculty permissions.</p>
      </div>

      <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-5 space-y-6">
        
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div>
            <h4 className="text-sm font-medium text-zinc-200">Student Access Control</h4>
            <p className="text-xs text-zinc-500 mt-1">Determine what data students can see in their portal.</p>
          </div>
          <select className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 appearance-none min-w-[180px]">
            <option>View Final Score Only</option>
            <option>View Full AI Report</option>
            <option>View Score & Feedback</option>
          </select>
        </div>

        <div className="pb-4 border-b border-zinc-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-sm font-medium text-zinc-200">Faculty Roles & Permissions</h4>
              <p className="text-xs text-zinc-500 mt-1">Current department faculty members.</p>
            </div>
            <button className="flex items-center text-xs font-medium text-amber-500 hover:text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 px-3 py-1.5 rounded-lg transition-colors">
              <UserPlus className="w-3.5 h-3.5 mr-1.5" /> Invite Faculty
            </button>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between bg-zinc-950 p-3 rounded-lg border border-zinc-800">
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-medium text-zinc-300 mr-3">
                  DR
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-200">Dr. Robert Chen</p>
                  <p className="text-xs text-zinc-500">robert.chen@bmsce.ac.in</p>
                </div>
              </div>
              <span className="text-xs font-medium bg-zinc-800 text-zinc-300 px-2 py-1 rounded">Admin</span>
            </div>

            <div className="flex items-center justify-between bg-zinc-950 p-3 rounded-lg border border-zinc-800">
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-medium text-zinc-300 mr-3">
                  SJ
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-200">Sarah Jenkins</p>
                  <p className="text-xs text-zinc-500">s.jenkins@bmsce.ac.in</p>
                </div>
              </div>
              <span className="text-xs font-medium bg-zinc-800 text-zinc-300 px-2 py-1 rounded">Instructor</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
