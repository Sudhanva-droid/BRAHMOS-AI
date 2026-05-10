"use client";

import Image from "next/image";
import Link from "next/link";

export function LandingNavbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-zinc-800/50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/logo.png"
            alt="BRAHMOS AI"
            width={160}
            height={40}
            className="h-10 w-auto object-contain"
          />
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="#platform" className="text-sm font-medium text-zinc-400 hover:text-amber-500 transition-colors">Platform</Link>
          <Link href="#features" className="text-sm font-medium text-zinc-400 hover:text-amber-500 transition-colors">Features</Link>
          <Link href="#enterprise" className="text-sm font-medium text-zinc-400 hover:text-amber-500 transition-colors">Enterprise</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/login" className="hidden md:inline-flex text-sm font-medium text-zinc-300 hover:text-white transition-colors">
            Sign In
          </Link>
          <Link href="/register" className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-black bg-amber-500 hover:bg-amber-400 rounded-full transition-colors shadow-[0_0_15px_rgba(245,158,11,0.3)]">
            Request Demo
          </Link>
        </div>
      </div>
    </header>
  );
}

export function LandingFooter() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center">
          <Image
            src="/logo.png"
            alt="BRAHMOS AI"
            width={120}
            height={32}
            className="h-8 w-auto object-contain grayscale opacity-50"
          />
        </div>
        <p className="text-sm text-zinc-600">
          &copy; {new Date().getFullYear()} BRAHMOS AI. All rights reserved. Built for Engineering Institutions.
        </p>
      </div>
    </footer>
  );
}
