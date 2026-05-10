import { Monitor, Download, FileJson } from "lucide-react";

export function SystemSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-zinc-100 tracking-tight flex items-center">
          <Monitor className="w-5 h-5 mr-2 text-zinc-400" />
          System Preferences
        </h3>
        <p className="text-sm text-zinc-500 mt-1">Configure UI preferences, data export, and global report settings.</p>
      </div>

      <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl divide-y divide-zinc-800/60">
        
        {/* Dark Mode - Hardcoded since this is a dark theme dashboard */}
        <div className="p-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-zinc-200">Application Theme</p>
            <p className="text-xs text-zinc-500 mt-1">BRAHMOS AI is optimized for Dark Mode.</p>
          </div>
          <div className="flex items-center bg-zinc-950 rounded-lg p-1 border border-zinc-800">
            <button className="px-3 py-1.5 text-xs font-medium text-zinc-400 rounded-md">Light</button>
            <button className="px-3 py-1.5 text-xs font-medium text-zinc-100 bg-zinc-800 rounded-md shadow-sm">Dark</button>
          </div>
        </div>

        <div className="p-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-zinc-200">Default Export Format</p>
            <p className="text-xs text-zinc-500 mt-1">Choose the primary format for downloading analytics and tables.</p>
          </div>
          <select className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 appearance-none min-w-[120px]">
            <option>CSV Excel</option>
            <option>PDF Report</option>
            <option>JSON</option>
          </select>
        </div>

        <div className="p-5 flex items-center justify-between">
          <div className="flex items-center">
            <FileJson className="w-5 h-5 text-amber-500 mr-3" />
            <div>
              <p className="text-sm font-medium text-zinc-200">Developer API Access</p>
              <p className="text-xs text-zinc-500 mt-1">Enable programmatic access to BRAHMOS evaluation data.</p>
            </div>
          </div>
          <button className="px-3 py-1.5 border border-zinc-700 hover:border-zinc-500 text-zinc-300 text-xs font-medium rounded-lg transition-colors">
            Manage Keys
          </button>
        </div>

      </div>
    </div>
  );
}
