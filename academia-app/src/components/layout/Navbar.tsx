"use client";

import { Bell, Menu, Search } from "lucide-react";

interface NavbarProps {
  onMenuOpen: () => void;
}

export function Navbar({ onMenuOpen }: NavbarProps) {
  return (
    <header className="fixed top-0 right-0 left-0 z-10 h-16 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 flex items-center px-4 gap-3 lg:left-60 transition-all duration-300">
      {/* Hamburger */}
      <button
        onClick={onMenuOpen}
        className="lg:hidden flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
        aria-label="Abrir menu"
      >
        <Menu size={18} />
      </button>

      {/* Search */}
      <div className="flex-1 max-w-xs hidden sm:flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 group focus-within:border-blue-500 transition-colors">
        <Search size={14} className="text-slate-500 shrink-0" />
        <input
          type="text"
          placeholder="Buscar..."
          className="w-full bg-transparent text-sm text-slate-200 placeholder-slate-500 outline-none"
        />
      </div>

      <div className="flex-1 sm:hidden" />

      {/* Notifications */}
      <button className="relative flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors">
        <Bell size={17} />
        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full" />
      </button>

      {/* Avatar */}
      <div className="flex items-center gap-2.5 pl-1 border-l border-slate-800 ml-1">
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white cursor-pointer">
          A
        </div>
        <div className="hidden md:block">
          <p className="text-xs font-semibold text-slate-200 leading-none">Admin</p>
          <p className="text-[11px] text-slate-500 leading-none mt-0.5">Gestor</p>
        </div>
      </div>
    </header>
  );
}
