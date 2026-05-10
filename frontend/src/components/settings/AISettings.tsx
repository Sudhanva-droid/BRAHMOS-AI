import { BrainCircuit, ShieldAlert, Sparkles, SlidersHorizontal } from "lucide-react";

export function AISettings() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-zinc-100 tracking-tight flex items-center">
          <BrainCircuit className="w-5 h-5 mr-2 text-amber-500" />
          AI Engine & Evaluation Parameters
        </h3>
        <p className="text-sm text-zinc-500 mt-1">Fine-tune the neural evaluation thresholds, semantic detection sensitivity, and automation rules.</p>
      </div>

      <div className="space-y-6">
        
        {/* Sliders */}
        <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-5 space-y-6">
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-zinc-200">AI Confidence Threshold</label>
              <span className="text-xs font-mono text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded">85%</span>
            </div>
            <p className="text-xs text-zinc-500 mb-3">Submissions scoring below this confidence level will be flagged for manual faculty review.</p>
            <input type="range" min="0" max="100" defaultValue="85" className="w-full accent-amber-500 h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer" />
          </div>

          <div className="pt-4 border-t border-zinc-800/60">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-zinc-200">Plagiarism Sensitivity</label>
              <span className="text-xs font-mono text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded">High</span>
            </div>
            <p className="text-xs text-zinc-500 mb-3">Determines how aggressively the stylometry engine flags potential AI-generated or copied content.</p>
            <input type="range" min="0" max="100" defaultValue="80" className="w-full accent-rose-500 h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer" />
          </div>

          <div className="pt-4 border-t border-zinc-800/60">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-zinc-200">Semantic Similarity Threshold</label>
              <span className="text-xs font-mono text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded">40%</span>
            </div>
            <p className="text-xs text-zinc-500 mb-3">Maximum allowed structural similarity between peers before triggering an integrity alert.</p>
            <input type="range" min="0" max="100" defaultValue="40" className="w-full accent-blue-500 h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer" />
          </div>
        </div>

        {/* Toggles */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-zinc-100 flex items-center">
            <SlidersHorizontal className="w-4 h-4 mr-2 text-zinc-400" />
            Automation Controls
          </h4>
          
          <label className="flex items-center justify-between p-4 bg-zinc-950 border border-zinc-800/60 rounded-xl cursor-pointer hover:border-zinc-700 transition-colors">
            <div>
              <p className="text-sm font-medium text-zinc-200">Full Auto-Evaluation Mode</p>
              <p className="text-xs text-zinc-500 mt-1">Automatically grade and publish scores for high-confidence evaluations without faculty intervention.</p>
            </div>
            <div className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
            </div>
          </label>

          <label className="flex items-center justify-between p-4 bg-zinc-950 border border-zinc-800/60 rounded-xl cursor-pointer hover:border-zinc-700 transition-colors">
            <div>
              <p className="text-sm font-medium text-zinc-200">Auto-Generate Feedback Insights</p>
              <p className="text-xs text-zinc-500 mt-1">Allow the AI to generate personalized strengths, weaknesses, and remediation advice for students.</p>
            </div>
            <div className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
            </div>
          </label>
        </div>

      </div>
    </div>
  );
}
