"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Dashboard", icon: "⊞" },
  { href: "/alunos", label: "Alunos", icon: "👥" },
  { href: "/treinos", label: "Treinos", icon: "🏋️" },
  { href: "/financeiro", label: "Financeiro", icon: "💰" },
  { href: "/relatorios", label: "Relatórios", icon: "📊" },
  { href: "/configuracoes", label: "Configurações", icon: "⚙️" },
];

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={[
          "fixed top-0 left-0 z-30 h-full bg-gray-900 text-white flex flex-col transition-all duration-300",
          // Mobile: slide in/out
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          // Desktop: always visible, width based on collapsed state
          "lg:translate-x-0",
          collapsed ? "lg:w-16" : "lg:w-64",
          // Mobile always full sidebar width
          "w-64",
        ].join(" ")}
      >
        {/* Logo area */}
        <div className="flex items-center justify-between px-4 h-16 border-b border-gray-700 shrink-0">
          {!collapsed && (
            <span className="text-lg font-bold tracking-wide text-orange-400">
              Academia Pro
            </span>
          )}
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="hidden lg:flex items-center justify-center w-8 h-8 rounded-md hover:bg-gray-700 transition-colors ml-auto"
            aria-label={collapsed ? "Expandir menu" : "Recolher menu"}
          >
            <span className="text-gray-400 text-lg">{collapsed ? "›" : "‹"}</span>
          </button>
          {/* Mobile close */}
          <button
            onClick={onMobileClose}
            className="lg:hidden flex items-center justify-center w-8 h-8 rounded-md hover:bg-gray-700 transition-colors"
            aria-label="Fechar menu"
          >
            <span className="text-gray-400 text-lg">✕</span>
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-2">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onMobileClose}
                    className={[
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                      active
                        ? "bg-orange-500 text-white"
                        : "text-gray-300 hover:bg-gray-700 hover:text-white",
                      collapsed ? "lg:justify-center lg:px-0" : "",
                    ].join(" ")}
                    title={collapsed ? item.label : undefined}
                  >
                    <span className="text-lg shrink-0">{item.icon}</span>
                    <span className={collapsed ? "lg:hidden" : ""}>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-700 shrink-0">
          <div
            className={[
              "flex items-center gap-3",
              collapsed ? "lg:justify-center" : "",
            ].join(" ")}
          >
            <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-sm font-bold shrink-0">
              G
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-sm font-medium text-white truncate">Gestor</p>
                <p className="text-xs text-gray-400 truncate">admin@academia.com</p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
