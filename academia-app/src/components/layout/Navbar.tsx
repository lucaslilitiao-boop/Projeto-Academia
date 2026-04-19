"use client";

import { useUserRole } from "@/contexts/UserRoleContext";

interface NavbarProps {
  onMenuOpen: () => void;
}

export function Navbar({ onMenuOpen }: NavbarProps) {
  const { role, setRole } = useUserRole();

  return (
    <header className="fixed top-0 right-0 left-0 z-10 h-16 bg-white border-b border-gray-200 flex items-center px-4 gap-4 lg:left-64 transition-all duration-300">
      {/* Hamburger — only on mobile */}
      <button
        onClick={onMenuOpen}
        className="lg:hidden flex items-center justify-center w-9 h-9 rounded-md hover:bg-gray-100 transition-colors"
        aria-label="Abrir menu"
      >
        <span className="text-gray-600 text-xl">☰</span>
      </button>

      {/* Page title */}
      <h1 className="text-base font-semibold text-gray-800 flex-1 truncate">
        Academia Pro
      </h1>

      {/* Role switcher (demo) */}
      <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
        <button
          onClick={() => setRole("aluno")}
          className={[
            "px-3 py-1 rounded-md text-xs font-medium transition-colors",
            role === "aluno"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-700",
          ].join(" ")}
        >
          Aluno
        </button>
        <button
          onClick={() => setRole("gestor")}
          className={[
            "px-3 py-1 rounded-md text-xs font-medium transition-colors",
            role === "gestor"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-700",
          ].join(" ")}
        >
          Gestor
        </button>
      </div>

      {/* Notifications */}
      <button className="relative flex items-center justify-center w-9 h-9 rounded-md hover:bg-gray-100 transition-colors">
        <span className="text-gray-600 text-xl">🔔</span>
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-500 rounded-full" />
      </button>

      {/* Avatar */}
      <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-sm font-bold cursor-pointer">
        {role === "gestor" ? "G" : "A"}
      </div>
    </header>
  );
}
