"use client";

import Link from "next/link";
import Image from "next/image";

export function CinematicNav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 mix-blend-difference px-6 py-8 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        <div className="flex items-center gap-4 pointer-events-auto">
          <Image
            src="/logo.png"
            alt="BRAHMOS AI"
            width={140}
            height={32}
            className="h-7 w-auto object-contain brightness-0 invert"
          />
        </div>

        <div className="flex items-center gap-8 pointer-events-auto">
          <Link href="/login" className="text-[10px] font-medium tracking-[0.2em] text-white hover:text-amber-500 transition-colors uppercase">
            Sign In
          </Link>
          <div className="w-1 h-1 bg-white rounded-full" />
          <span className="text-[10px] font-medium tracking-[0.2em] text-white opacity-50 uppercase font-mono">
            SYS.ONLINE
          </span>
        </div>

      </div>
    </header>
  );
}
