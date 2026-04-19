"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Dumbbell,
  DollarSign,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/alunos", label: "Alunos", icon: Users },
  { href: "/treinos", label: "Treinos", icon: Dumbbell },
  { href: "/financeiro", label: "Financeiro", icon: DollarSign },
  { href: "/relatorios", label: "Relatórios", icon: BarChart3 },
  { href: "/configuracoes", label: "Configurações", icon: Settings },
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
          className="fixed inset-0 z-20 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={[
          "fixed top-0 left-0 z-30 h-full bg-slate-900 border-r border-slate-800",
          "flex flex-col transition-all duration-300",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0",
          collapsed ? "lg:w-[68px]" : "lg:w-60",
          "w-60",
        ].join(" ")}
      >
        {/* Logo */}
        <div
          className={[
            "flex items-center h-16 border-b border-slate-800 shrink-0 px-4",
            collapsed ? "lg:justify-center" : "justify-between",
          ].join(" ")}
        >
          {!collapsed && (
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
                <Dumbbell size={14} className="text-white" />
              </div>
              <span className="text-sm font-bold text-slate-100 truncate">
                Academia Pro
              </span>
            </div>
          )}
          {collapsed && (
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
              <Dumbbell size={14} className="text-white" />
            </div>
          )}
          {/* Desktop collapse toggle */}
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="hidden lg:flex items-center justify-center w-6 h-6 rounded-md text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors shrink-0"
            aria-label={collapsed ? "Expandir" : "Recolher"}
          >
            {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
          {/* Mobile close */}
          <button
            onClick={onMobileClose}
            className="lg:hidden flex items-center justify-center w-6 h-6 rounded-md text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
            aria-label="Fechar menu"
          >
            <X size={14} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3">
          <ul className="space-y-0.5 px-2">
            {navItems.map(({ href, label, icon: Icon }) => {
              const active = pathname === href || pathname.startsWith(href + "/");
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onMobileClose}
                    title={collapsed ? label : undefined}
                    className={[
                      "group flex items-center gap-3 px-3 py-2 rounded-lg text-sm",
                      "transition-colors duration-150 relative",
                      collapsed ? "lg:justify-center lg:px-0" : "",
                      active
                        ? "bg-blue-600/15 text-blue-400 border-l-2 border-blue-500"
                        : "text-slate-400 hover:bg-slate-800 hover:text-slate-200 border-l-2 border-transparent",
                    ].join(" ")}
                  >
                    <Icon
                      size={17}
                      className={[
                        "shrink-0 transition-colors",
                        active ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300",
                      ].join(" ")}
                    />
                    <span className={collapsed ? "lg:hidden" : "font-medium"}>
                      {label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* User footer */}
        <div className="p-3 border-t border-slate-800 shrink-0">
          <div
            className={[
              "flex items-center gap-3 px-1",
              collapsed ? "lg:justify-center" : "",
            ].join(" ")}
          >
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
              A
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-200 truncate">Admin</p>
                <p className="text-[11px] text-slate-500 truncate">admin@admin.com.br</p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
