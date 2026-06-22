"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MOCK_USER } from "@/lib/mock-data";

const NAV = [
  { href: "/dashboard", label: "Tổng quan", icon: "🏠" },
  { href: "/tests", label: "Ngân hàng đề", icon: "📚" },
  { href: "/history", label: "Lịch sử", icon: "📊" },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900 md:flex">
      <Link href="/" className="px-2 text-xl font-bold tracking-tight">
        Voc<span className="text-indigo-600">entra</span>
      </Link>

      <nav className="mt-8 flex flex-col gap-1">
        {NAV.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                  : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex items-center gap-3 rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
          {MOCK_USER.name.charAt(0)}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{MOCK_USER.name}</p>
          <p className="truncate text-xs text-zinc-500">Mục tiêu {MOCK_USER.targetBand}</p>
        </div>
      </div>
    </aside>
  );
}
