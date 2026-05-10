import { Shield, Key, Fingerprint, Smartphone } from "lucide-react";

export function SecuritySettings() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-zinc-100 tracking-tight flex items-center">
          <Shield className="w-5 h-5 mr-2 text-emerald-500" />
          Security & Access
        </h3>
        <p className="text-sm text-zinc-500 mt-1">Manage your credentials, two-factor authentication, and active sessions.</p>
      </div>

      {/* Password Update */}
      <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-5 space-y-4">
        <h4 className="text-sm font-medium text-zinc-100 flex items-center border-b border-zinc-800 pb-3">
          <Key className="w-4 h-4 mr-2 text-zinc-400" />
          Update Password
        </h4>
        <div className="space-y-4 pt-2">
          <div>
            <label className="text-xs font-medium uppercase tracking-widest text-zinc-500 mb-1.5 block">Current Password</label>
            <input type="password" placeholder="••••••••" className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium uppercase tracking-widest text-zinc-500 mb-1.5 block">New Password</label>
              <input type="password" placeholder="••••••••" className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50" />
            </div>
            <div>
              <label className="text-xs font-medium uppercase tracking-widest text-zinc-500 mb-1.5 block">Confirm New Password</label>
              <input type="password" placeholder="••••••••" className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50" />
            </div>
          </div>
          <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-sm font-medium rounded-lg transition-colors">
            Update Password
          </button>
        </div>
      </div>

      {/* 2FA Section */}
      <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start">
          <Fingerprint className="w-8 h-8 text-amber-500 mr-4 shrink-0" />
          <div>
            <h4 className="text-sm font-medium text-zinc-100">Two-Factor Authentication</h4>
            <p className="text-sm text-zinc-400 mt-1">Add an extra layer of security to your account using an authenticator app or SMS.</p>
          </div>
        </div>
        <button className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black text-sm font-medium rounded-lg shadow-sm transition-colors shrink-0">
          Enable 2FA
        </button>
      </div>

      {/* Active Sessions */}
      <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-5 space-y-4">
        <h4 className="text-sm font-medium text-zinc-100 flex items-center border-b border-zinc-800 pb-3">
          <Smartphone className="w-4 h-4 mr-2 text-zinc-400" />
          Active Sessions
        </h4>
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between p-3 bg-zinc-950 rounded-lg border border-zinc-800">
            <div>
              <p className="text-sm font-medium text-zinc-200">Windows • Chrome</p>
              <p className="text-xs text-zinc-500 mt-0.5">Bengaluru, India • Active Now</p>
            </div>
            <span className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">Current</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-zinc-950 rounded-lg border border-zinc-800">
            <div>
              <p className="text-sm font-medium text-zinc-200">MacBook Pro • Safari</p>
              <p className="text-xs text-zinc-500 mt-0.5">Bengaluru, India • Last active 2 hours ago</p>
            </div>
            <button className="text-xs font-medium text-rose-500 hover:text-rose-400 transition-colors">Revoke</button>
          </div>
        </div>
      </div>
    </div>
  );
}
