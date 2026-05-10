"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, User, Building, ChevronDown, Check } from "lucide-react";

export function RegisterForm() {
  const [role, setRole] = useState<"Faculty" | "Student">("Faculty");
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  return (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      {/* Role Selector */}
      <div className="relative">
        <label className="block text-xs font-medium uppercase tracking-widest text-zinc-500 mb-2">
          I am a
        </label>
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
            className="w-full flex items-center justify-between bg-zinc-950/50 border border-zinc-800 rounded-lg px-4 py-2.5 text-sm font-medium text-zinc-100 hover:border-zinc-700 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500/50"
          >
            <span>{role}</span>
            <ChevronDown className="h-4 w-4 text-zinc-500" />
          </button>
          
          {isRoleDropdownOpen && (
            <div className="absolute z-10 mt-2 w-full bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl py-1 overflow-hidden">
              {["Faculty", "Student"].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    setRole(r as "Faculty" | "Student");
                    setIsRoleDropdownOpen(false);
                  }}
                  className="w-full flex items-center justify-between px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors"
                >
                  <span>{r}</span>
                  {role === r && <Check className="h-4 w-4 text-amber-500" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* First Name */}
        <div>
          <label
            htmlFor="first-name"
            className="block text-xs font-medium uppercase tracking-widest text-zinc-500 mb-2"
          >
            First Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-4 w-4 text-zinc-500" />
            </div>
            <input
              id="first-name"
              type="text"
              required
              className="block w-full pl-10 pr-3 py-2.5 bg-zinc-950/50 border border-zinc-800 rounded-lg text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-colors"
              placeholder="John"
            />
          </div>
        </div>

        {/* Last Name */}
        <div>
          <label
            htmlFor="last-name"
            className="block text-xs font-medium uppercase tracking-widest text-zinc-500 mb-2"
          >
            Last Name
          </label>
          <input
            id="last-name"
            type="text"
            required
            className="block w-full px-3 py-2.5 bg-zinc-950/50 border border-zinc-800 rounded-lg text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-colors"
            placeholder="Doe"
          />
        </div>
      </div>

      {/* Institution */}
      {role === "Faculty" && (
        <div>
          <label
            htmlFor="institution"
            className="block text-xs font-medium uppercase tracking-widest text-zinc-500 mb-2"
          >
            Institution / University
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Building className="h-4 w-4 text-zinc-500" />
            </div>
            <input
              id="institution"
              type="text"
              required
              className="block w-full pl-10 pr-3 py-2.5 bg-zinc-950/50 border border-zinc-800 rounded-lg text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-colors"
              placeholder="State University"
            />
          </div>
        </div>
      )}

      {/* Email Input */}
      <div>
        <label
          htmlFor="email"
          className="block text-xs font-medium uppercase tracking-widest text-zinc-500 mb-2"
        >
          Work Email address
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Mail className="h-4 w-4 text-zinc-500" />
          </div>
          <input
            id="email"
            type="email"
            required
            className="block w-full pl-10 pr-3 py-2.5 bg-zinc-950/50 border border-zinc-800 rounded-lg text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-colors"
            placeholder="you@university.edu"
          />
        </div>
      </div>

      {/* Password Input */}
      <div>
        <label
          htmlFor="password"
          className="block text-xs font-medium uppercase tracking-widest text-zinc-500 mb-2"
        >
          Create Password
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Lock className="h-4 w-4 text-zinc-500" />
          </div>
          <input
            id="password"
            type="password"
            required
            className="block w-full pl-10 pr-3 py-2.5 bg-zinc-950/50 border border-zinc-800 rounded-lg text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-colors"
            placeholder="••••••••"
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <button
          type="submit"
          className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-black bg-amber-500 hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 focus:ring-offset-[#0a0a0a] transition-all transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Create account
        </button>
      </div>

      {/* Toggle Link */}
      <div className="mt-6 text-center">
        <p className="text-sm font-medium text-zinc-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-amber-500 hover:text-amber-400 transition-colors"
          >
            Sign in
          </Link>
        </p>
      </div>
    </form>
  );
}
