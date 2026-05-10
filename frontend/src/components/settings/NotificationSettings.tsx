import { Bell, Mail, Flag, FileBarChart } from "lucide-react";

export function NotificationSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-zinc-100 tracking-tight flex items-center">
          <Bell className="w-5 h-5 mr-2 text-emerald-500" />
          Notification Preferences
        </h3>
        <p className="text-sm text-zinc-500 mt-1">Control how and when BRAHMOS AI alerts you about platform activity.</p>
      </div>

      <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl divide-y divide-zinc-800/60">
        
        <label className="flex items-center justify-between p-5 cursor-pointer hover:bg-zinc-800/20 transition-colors">
          <div className="flex items-center">
            <Mail className="w-5 h-5 text-zinc-400 mr-3" />
            <div>
              <p className="text-sm font-medium text-zinc-200">Global Email Alerts</p>
              <p className="text-xs text-zinc-500 mt-1">Receive important system notifications directly to your registered email.</p>
            </div>
          </div>
          <div className="relative inline-flex items-center">
            <input type="checkbox" className="sr-only peer" defaultChecked />
            <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
          </div>
        </label>

        <label className="flex items-center justify-between p-5 cursor-pointer hover:bg-zinc-800/20 transition-colors">
          <div className="flex items-center">
            <Flag className="w-5 h-5 text-rose-400 mr-3" />
            <div>
              <p className="text-sm font-medium text-zinc-200">Flagged Submission Alerts</p>
              <p className="text-xs text-zinc-500 mt-1">Immediate alerts when the AI detects high plagiarism risk or low confidence.</p>
            </div>
          </div>
          <div className="relative inline-flex items-center">
            <input type="checkbox" className="sr-only peer" defaultChecked />
            <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
          </div>
        </label>

        <label className="flex items-center justify-between p-5 cursor-pointer hover:bg-zinc-800/20 transition-colors">
          <div className="flex items-center">
            <CheckCircleIcon className="w-5 h-5 text-blue-400 mr-3" />
            <div>
              <p className="text-sm font-medium text-zinc-200">Evaluation Completion Notifications</p>
              <p className="text-xs text-zinc-500 mt-1">Get notified the moment a batch AI evaluation run finishes.</p>
            </div>
          </div>
          <div className="relative inline-flex items-center">
            <input type="checkbox" className="sr-only peer" />
            <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
          </div>
        </label>

        <label className="flex items-center justify-between p-5 cursor-pointer hover:bg-zinc-800/20 transition-colors">
          <div className="flex items-center">
            <FileBarChart className="w-5 h-5 text-amber-400 mr-3" />
            <div>
              <p className="text-sm font-medium text-zinc-200">Weekly Analytics Reports</p>
              <p className="text-xs text-zinc-500 mt-1">Receive a weekly digest of class performance and AI insights.</p>
            </div>
          </div>
          <div className="relative inline-flex items-center">
            <input type="checkbox" className="sr-only peer" defaultChecked />
            <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
          </div>
        </label>

      </div>
    </div>
  );
}

function CheckCircleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
  );
}
