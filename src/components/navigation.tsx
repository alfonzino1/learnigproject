"use client";

import clsx from "clsx";
import { CalendarDays, LayoutDashboard, LibraryBig, Map, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ACCENT, NAV_STAGES } from "@/lib/course-meta";

const NAV_ITEMS = [
  { href: "/", label: "Дашборд", icon: LayoutDashboard, exact: true },
  { href: "/calendar", label: "Календарь", icon: CalendarDays },
  { href: "/courses", label: "Библиотека", icon: LibraryBig },
  { href: "/roadmap", label: "Roadmap", icon: Map },
];

function isActive(pathname: string, href: string, exact?: boolean) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Analyst Path — на дашборд">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-sky-400 to-violet-500 text-white shadow-lg shadow-sky-500/20">
        <Sparkles className="h-5 w-5" />
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-semibold tracking-wide text-white">Analyst Path</span>
        <span className="block text-[11px] text-muted">24 недели · 10–15 ч/нед</span>
      </span>
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 flex-col overflow-y-auto border-r border-line bg-[#080b13]/90 px-5 py-6 backdrop-blur-xl lg:flex">
      <Logo />

      <nav className="mt-8 space-y-1" aria-label="Основная навигация">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(pathname, item.href, item.exact);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={clsx(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                active
                  ? "bg-white/[0.07] text-white shadow-inner shadow-white/5"
                  : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200",
              )}
            >
              <Icon className={clsx("h-4 w-4", active ? "text-sky-300" : "text-slate-500")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-8">
        <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          Этапы
        </p>
        <div className="mt-3 space-y-1">
          {NAV_STAGES.map((stage, index) => {
            const active = pathname === `/stages/${stage.slug}`;
            const accent = ACCENT[stage.accent];

            return (
              <Link
                key={stage.slug}
                href={`/stages/${stage.slug}`}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition",
                  active
                    ? "bg-white/[0.06] text-white"
                    : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200",
                )}
              >
                <span
                  className={clsx(
                    "grid h-6 w-6 shrink-0 place-items-center rounded-md border text-[11px] font-semibold",
                    accent.bg,
                    accent.border,
                    accent.text,
                  )}
                >
                  {index + 1}
                </span>
                <span className="min-w-0">
                  <span className="block truncate">{stage.title}</span>
                  <span className="block truncate text-[11px] text-slate-500">{stage.short}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="mt-auto pt-8">
        <div className="rounded-2xl border border-line bg-panel/80 p-4">
          <p className="text-sm font-medium text-white">Правило пути</p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            После каждого этапа — артефакт: схема, модель или API-спека. Портфолио важнее сертификатов.
          </p>
        </div>
      </div>
    </aside>
  );
}

export function MobileNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-xl lg:hidden">
      <div className="flex items-center justify-between px-4 py-3">
        <Logo />
      </div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3" aria-label="Основная навигация">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(pathname, item.href, item.exact);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={clsx(
                "flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition",
                active
                  ? "bg-white/[0.08] text-white"
                  : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200",
              )}
            >
              <Icon className={clsx("h-3.5 w-3.5", active ? "text-sky-300" : "text-slate-500")} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
