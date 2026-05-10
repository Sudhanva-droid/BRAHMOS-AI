"use client";

import { Bell, Search, Menu } from "lucide-react";

export function TopNavbar() {
  return (
    <header className="flex h-16 shrink-0 items-center gap-x-4 border-b border-zinc-800/50 bg-[#0a0a0a]/80 backdrop-blur-md px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      <button
        type="button"
        className="-m-2.5 p-2.5 text-zinc-400 md:hidden hover:text-zinc-100 transition-colors"
      >
        <span className="sr-only">Open sidebar</span>
        <Menu className="h-6 w-6" aria-hidden="true" />
      </button>

      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        <form className="relative flex flex-1" action="#" method="GET">
          <label htmlFor="search-field" className="sr-only">
            Search
          </label>
          <Search
            className="pointer-events-none absolute inset-y-0 left-0 h-full w-5 text-zinc-500"
            aria-hidden="true"
          />
          <input
            id="search-field"
            className="block h-full w-full border-0 bg-transparent py-0 pl-8 pr-0 text-zinc-100 focus:ring-0 sm:text-sm placeholder:text-zinc-500 focus:outline-none"
            placeholder="Search evaluations, students..."
            type="search"
            name="search"
          />
        </form>
        <div className="flex items-center gap-x-4 lg:gap-x-6">
          <button
            type="button"
            className="-m-2.5 p-2.5 text-zinc-400 hover:text-amber-500 transition-colors relative"
          >
            <span className="sr-only">View notifications</span>
            <Bell className="h-5 w-5" aria-hidden="true" />
            <span className="absolute top-2 right-2.5 block h-2 w-2 rounded-full bg-amber-500 ring-2 ring-[#0a0a0a]" />
          </button>
          
          <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-zinc-800" aria-hidden="true" />
          
          <div className="flex items-center gap-x-4 cursor-pointer">
            <img
              className="h-8 w-8 rounded-full bg-zinc-800 border border-zinc-700 object-cover"
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              alt="Admin Profile"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
