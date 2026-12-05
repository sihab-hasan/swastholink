"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, CalendarClock, LayoutDashboard, Stethoscope } from "lucide-react";
import { Logo } from "@/components/logo";
import { ModeToggle } from "@/components/mode-toggle";
import { cn } from "@/lib/utils";

const PORTAL_LINKS = [
  { href: "/hospital", label: "Overview", icon: LayoutDashboard },
  { href: "/hospital/appointments", label: "Appointments & queue", icon: CalendarClock },
  { href: "/hospital/clinicians", label: "Clinician roster", icon: Stethoscope },
];

export function HospitalPortalShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
        <div className="flex h-16 items-center border-b border-sidebar-border px-5">
          <Logo size="sm" tagline={false} />
        </div>
        <div className="px-5 pt-5">
          <p className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
            Hospital workspace
          </p>
          <p className="mt-1 text-sm font-semibold">Dhanmondi Family Clinic</p>
          <p className="mt-0.5 text-xs text-muted-foreground">Dhaka · demo site</p>
        </div>
        <nav className="mt-6 flex flex-col gap-1 px-3" aria-label="Hospital workspace">
          {PORTAL_LINKS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                  active && "bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent",
                )}
              >
                <Icon className="size-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto border-t border-sidebar-border p-4">
          <p className="text-xs leading-relaxed text-muted-foreground">
            Demo data only. Actions are not saved to a clinic system.
          </p>
          <Link
            href="/dashboard"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            <Building2 className="size-4" /> Open patient portal
          </Link>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b bg-background">
          <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Dhanmondi Family Clinic</p>
              <p className="text-[11px] text-muted-foreground">Hospital operations · demo workspace</p>
            </div>
            <span className="hidden rounded-full border border-warning/30 bg-warning/10 px-2.5 py-1 text-[10px] font-semibold text-foreground sm:inline-flex">
              SAMPLE DATA
            </span>
            <ModeToggle />
            <Link
              href="/dashboard"
              className="hidden rounded-md border px-3 py-2 text-xs font-semibold transition-colors hover:bg-muted sm:inline-flex"
            >
              Patient portal
            </Link>
          </div>
          <nav className="flex gap-1 overflow-x-auto border-t px-3 py-2 lg:hidden" aria-label="Hospital workspace">
            {PORTAL_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn(
                  "shrink-0 rounded-md px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-muted",
                  pathname === item.href && "bg-sidebar-accent text-sidebar-accent-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
