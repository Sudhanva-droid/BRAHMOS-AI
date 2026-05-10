"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardList,
  CheckSquare,
  BarChart3,
  Users,
  Settings,
  UploadCloud,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Assignments", href: "/dashboard/assignments", icon: ClipboardList },
  { name: "Submissions", href: "/dashboard/submissions", icon: UploadCloud },
  { name: "Evaluations", href: "/dashboard/evaluations", icon: CheckSquare },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { name: "Students", href: "/dashboard/students", icon: Users },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="hidden md:flex flex-col w-64 border-r border-zinc-800/50 bg-[#0a0a0a]/50 backdrop-blur-xl">
      <div className="flex h-24 shrink-0 items-center justify-center px-6 border-b border-zinc-800/50 bg-[#0a0a0a]/80 shadow-md">
        <Link href="/dashboard" className="relative h-12 w-full max-w-[200px] block">
          <Image
            src="/logo.png"
            alt="BRAHMOS AI Logo"
            fill
            sizes="(max-width: 768px) 100vw, 200px"
            className="object-contain drop-shadow-lg transition-transform duration-300 hover:scale-105"
            priority
          />
        </Link>
      </div>
      <div className="flex flex-1 flex-col overflow-y-auto">
        <nav className="flex-1 space-y-1 px-4 py-6">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-amber-500/10 text-amber-500"
                    : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100"
                }`}
              >
                <item.icon
                  className={`mr-3 h-5 w-5 shrink-0 ${
                    isActive
                      ? "text-amber-500"
                      : "text-zinc-500 group-hover:text-zinc-300"
                  }`}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
