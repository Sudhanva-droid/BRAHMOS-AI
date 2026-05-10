"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authService, RegisterCredentials } from "@/services/auth.service";
import { Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import axios from "axios";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<RegisterCredentials>({
    email: "",
    password: "",
    full_name: "",
    role: "student"
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // Create user
      await authService.register(formData);
      
      // Auto-login after successful registration
      await authService.login({ username: formData.email, password: formData.password });
      
      setIsSuccess(true);
      
      // Forcefully push to dashboard after a brief delay
      setTimeout(() => {
        router.push("/dashboard");
      }, 1000);
      
    } catch (err: any) {
      console.error(err);
      if (axios.isAxiosError(err) && err.response) {
        // API error payload mapping
        const errorDetail = err.response.data.detail;
        if (typeof errorDetail === 'string') {
          setError(errorDetail);
        } else if (Array.isArray(errorDetail)) {
           // Handle FastAPI validation errors formatting
           setError(errorDetail[0]?.msg || "Validation error");
        } else {
           setError("Registration failed. Please check your inputs.");
        }
      } else {
        setError("An unexpected network error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020202] text-zinc-100 p-6 selection:bg-amber-500/20">
      
      {/* Subtle Background Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      <div className="w-full max-w-md relative z-10">
        
        <div className="text-center mb-10">
          <h1 className="text-3xl font-medium tracking-tight mb-2">Institutional Access</h1>
          <p className="text-sm text-zinc-500 font-light">Register to deploy the BRAHMOS AI cognition system.</p>
        </div>

        <div className="bg-zinc-950/60 border border-zinc-800/60 rounded-xl p-8 backdrop-blur-xl shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          
          {error && (
            <div className="mb-6 p-4 rounded-md bg-rose-500/10 border border-rose-500/20 flex items-start gap-3 text-rose-400">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="text-sm leading-relaxed">{error}</p>
            </div>
          )}

          {isSuccess && (
             <div className="mb-6 p-4 rounded-md bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-3 text-emerald-400">
               <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
               <p className="text-sm leading-relaxed">Identity verified. Connecting to dashboard...</p>
             </div>
          )}

          <form onSubmit={handleRegister} className="space-y-5">
            
            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-400 uppercase tracking-widest">Full Name</label>
              <input 
                name="full_name"
                type="text" 
                required
                value={formData.full_name}
                onChange={handleChange}
                placeholder="Dr. Alexander Wright"
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-md px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-400 uppercase tracking-widest">Institutional Email</label>
              <input 
                name="email"
                type="email" 
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="a.wright@institution.edu"
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-md px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-400 uppercase tracking-widest">System Role</label>
              <select 
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-md px-4 py-3 text-sm text-zinc-300 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all appearance-none"
              >
                <option value="faculty">Faculty Operator</option>
                <option value="student">Student Profile</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-400 uppercase tracking-widest">Secure Password</label>
              <input 
                name="password"
                type="password" 
                required
                minLength={8}
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-md px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all"
              />
            </div>

            <button 
              type="submit" 
              disabled={isLoading || isSuccess}
              className="w-full bg-white text-black font-medium py-3 rounded-md text-sm transition-all hover:bg-zinc-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 mt-4"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Processing Identity...
                </>
              ) : (
                "Request Access"
              )}
            </button>
            
          </form>

        </div>

        <p className="text-center text-xs text-zinc-500 mt-8">
          Clearance already granted? <Link href="/login" className="text-zinc-300 hover:text-white transition-colors border-b border-zinc-700 hover:border-zinc-300 pb-0.5">Initialize Session</Link>
        </p>

      </div>
    </div>
  );
}
