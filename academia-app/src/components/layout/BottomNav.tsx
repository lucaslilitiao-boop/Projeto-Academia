"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const bottomItems = [
  { href: "/treinos", label: "Treinos", icon: "🏋️" },
  { href: "/checkin", label: "Check-in", icon: "✅" },
  { href: "/financeiro", label: "Financeiro", icon: "💰" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-10 bg-white border-t border-gray-200 lg:hidden">
      <ul className="flex">
        {bottomItems.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                className={[
                  "flex flex-col items-center justify-center gap-1 py-2 text-xs font-medium transition-colors",
                  active ? "text-orange-500" : "text-gray-500 hover:text-gray-700",
                ].join(" ")}
              >
                <span className="text-xl leading-none">{item.icon}</span>
                <span>{item.label}</span>
                {active && (
                  <span className="absolute bottom-0 w-6 h-0.5 bg-orange-500 rounded-full" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
