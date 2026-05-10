"use client";

import { useState } from "react";
import { Save, RefreshCcw, HardDriveDownload } from "lucide-react";
import { InstitutionSettings } from "@/components/settings/InstitutionSettings";
import { AISettings } from "@/components/settings/AISettings";
import { NotificationSettings } from "@/components/settings/NotificationSettings";
import { UserManagementSettings } from "@/components/settings/UserManagementSettings";
import { SecuritySettings } from "@/components/settings/SecuritySettings";
import { SystemSettings } from "@/components/settings/SystemSettings";

const tabs = [
  { id: "institution", label: "Institution" },
  { id: "ai", label: "AI Evaluation" },
  { id: "notifications", label: "Notifications" },
  { id: "users", label: "User Management" },
  { id: "system", label: "System Preferences" },
  { id: "security", label: "Security" },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("institution");

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-medium tracking-tight text-zinc-100 mb-1">
            Platform Settings
          </h1>
          <p className="text-sm font-medium text-zinc-400">
            Configure system preferences, AI parameters, and access controls.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center justify-center px-4 py-2 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 text-sm font-medium rounded-lg transition-colors">
            <RefreshCcw className="w-4 h-4 mr-2" /> Reset
          </button>
          <button className="inline-flex items-center justify-center px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black text-sm font-medium rounded-lg shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]">
            <Save className="w-4 h-4 mr-2" /> Save Changes
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mt-8">
        {/* Sidebar Navigation */}
        <aside className="lg:w-64 shrink-0">
          <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap px-4 py-2.5 text-sm font-medium rounded-lg text-left transition-all ${
                  activeTab === tab.id
                    ? "bg-amber-500/10 text-amber-500"
                    : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Backup Button at bottom of sidebar */}
          <div className="hidden lg:block mt-8 pt-8 border-t border-zinc-800/60">
            <button className="w-full inline-flex items-center justify-center px-4 py-2 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 text-sm font-medium rounded-lg transition-colors">
              <HardDriveDownload className="w-4 h-4 mr-2" /> Backup Config
            </button>
          </div>
        </aside>

        {/* Settings Content Area */}
        <div className="flex-1 min-w-0">
          <div className="bg-zinc-950/50 border border-zinc-800/50 rounded-2xl p-6 lg:p-8 shadow-xl backdrop-blur-xl">
            {activeTab === "institution" && <InstitutionSettings />}
            {activeTab === "ai" && <AISettings />}
            {activeTab === "notifications" && <NotificationSettings />}
            {activeTab === "users" && <UserManagementSettings />}
            {activeTab === "system" && <SystemSettings />}
            {activeTab === "security" && <SecuritySettings />}
          </div>
        </div>
      </div>
    </div>
  );
}
