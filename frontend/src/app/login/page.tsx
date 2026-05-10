"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authService } from "@/services/auth.service";
import { Loader2, AlertCircle } from "lucide-react";
import axios from "axios";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // The backend expects 'username' for OAuth2 password flow, which maps to our email
      await authService.login({ username: email, password });
      
      // On success, forcefully push to dashboard
      router.push("/dashboard");
    } catch (err: any) {
      console.error(err);
      if (axios.isAxiosError(err) && err.response) {
        // Render detailed backend error message
        setError(err.response.data.detail || "Invalid credentials. Please try again.");
      } else {
        setError("An unexpected error occurred connecting to the server.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020202] text-zinc-100 p-6 selection:bg-amber-500/20">
      
      {/* Subtle Background Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] mix-blend-screen" />
      </div>

      <div className="w-full max-w-md relative z-10">
        
        <div className="text-center mb-10">
          <h1 className="text-3xl font-medium tracking-tight mb-2">Access System</h1>
          <p className="text-sm text-zinc-500 font-light">Authenticate to enter the BRAHMOS AI institutional environment.</p>
        </div>

        <div className="bg-zinc-950/60 border border-zinc-800/60 rounded-xl p-8 backdrop-blur-xl shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          
          {error && (
            <div className="mb-6 p-4 rounded-md bg-rose-500/10 border border-rose-500/20 flex items-start gap-3 text-rose-400">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="text-sm leading-relaxed">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            
            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-400 uppercase tracking-widest">Institutional Email</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="faculty@institution.edu"
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-md px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-medium text-zinc-400 uppercase tracking-widest">Password</label>
                <Link href="#" className="text-xs text-amber-500 hover:text-amber-400 transition-colors">Forgot?</Link>
              </div>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-zinc-900/50 border border-zinc-800 rounded-md px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all"
              />
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-white text-black font-medium py-3 rounded-md text-sm transition-all hover:bg-zinc-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Authenticating...
                </>
              ) : (
                "Initialize Session"
              )}
            </button>
            
          </form>

        </div>

        <p className="text-center text-xs text-zinc-500 mt-8">
          Awaiting authorization? <Link href="/register" className="text-zinc-300 hover:text-white transition-colors border-b border-zinc-700 hover:border-zinc-300 pb-0.5">Request Access</Link>
        </p>

      </div>
    </div>
  );
}
