import { ReactNode } from "react";
import { ShieldAlert } from "lucide-react";
import Link from "next/link";

export function AuthLayout({
  children,
  title,
  subtitle,
}: {
  children: ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden font-sans selection:bg-amber-500/30">
      {/* Background glowing effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[400px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center items-center mb-6">
          <ShieldAlert className="h-10 w-10 text-amber-500 mr-3" />
          <span className="text-3xl font-semibold tracking-tight text-zinc-100">
            BRAHMOS <span className="text-amber-500 font-medium">AI</span>
          </span>
        </div>
        <h2 className="mt-2 text-center text-2xl font-medium tracking-tight text-zinc-100">
          {title}
        </h2>
        <p className="mt-2 text-center text-sm font-medium text-zinc-400">
          {subtitle}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-xl py-8 px-4 shadow-2xl sm:rounded-2xl sm:px-10">
          {children}
        </div>
        
        <div className="mt-8 text-center text-xs font-medium text-zinc-500">
          &copy; {new Date().getFullYear()} BRAHMOS AI Infrastructure. All rights reserved.
        </div>
      </div>
    </div>
  );
}
