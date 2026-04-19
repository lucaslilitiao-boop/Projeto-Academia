"use client";

import { useState, ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar
        mobileOpen={sidebarOpen}
        onMobileClose={() => setSidebarOpen(false)}
      />

      <div className="flex flex-col min-h-screen lg:pl-60 transition-all duration-300">
        <Navbar onMenuOpen={() => setSidebarOpen(true)} />

        <main className="flex-1 pt-16 p-5 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
