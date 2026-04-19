"use client";

import { useState, ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";
import { BottomNav } from "./BottomNav";
import { useUserRole } from "@/contexts/UserRoleContext";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { role } = useUserRole();
  const isGestor = role === "gestor";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar — only rendered for gestores */}
      {isGestor && (
        <Sidebar
          mobileOpen={sidebarOpen}
          onMobileClose={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content area */}
      <div
        className={[
          "flex flex-col min-h-screen transition-all duration-300",
          // On desktop, push content right when sidebar is visible for gestores
          isGestor ? "lg:pl-64" : "",
        ].join(" ")}
      >
        <Navbar onMenuOpen={() => setSidebarOpen(true)} />

        <main
          className={[
            "flex-1 pt-16 px-4 py-6",
            // Bottom padding for mobile bottom nav (alunos only)
            !isGestor ? "pb-20 lg:pb-6" : "pb-6",
          ].join(" ")}
        >
          {children}
        </main>
      </div>

      {/* Bottom nav — only for alunos on mobile */}
      {!isGestor && <BottomNav />}
    </div>
  );
}
