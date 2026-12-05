"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard, User, FileText, Pill, FlaskConical, CalendarDays, Clock,
  History, Users, Sparkles, BarChart3, Siren, Settings, LogOut, Bell, Menu,
  ChevronDown, ArrowRight, BellOff, Stethoscope,
} from "lucide-react";
import { getCurrentUser, getNotifications, logout as apiLogout, markAllNotificationsRead } from "@/lib/api";
import { Logo } from "@/components/logo";
import {
  cn,
  Button,
  buttonVariants,
  Avatar,
  AvatarFallback,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
  ScrollArea,
  Separator,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui";
import { ModeToggle } from "@/components/mode-toggle";
import { Reveal } from "@/components/reveal";

export const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/health-profile", label: "Health Profile", icon: User },
  { href: "/medical-records", label: "Medical Records", icon: FileText },
  { href: "/prescriptions", label: "Prescriptions", icon: Pill },
  { href: "/lab-reports", label: "Lab Reports", icon: FlaskConical },
  { href: "/appointments", label: "Appointments", icon: CalendarDays },
  { href: "/find-doctor", label: "Find a doctor", icon: Stethoscope },
  { href: "/medications", label: "Medications", icon: Clock },
  { href: "/health-timeline", label: "Health Timeline", icon: History },
  { href: "/family-health", label: "Family Health", icon: Users },
  { href: "/ai-assistant", label: "AI Assistant", icon: Sparkles },
  { href: "/health-insights", label: "Health Insights", icon: BarChart3 },
  { href: "/emergency", label: "Emergency", icon: Siren },
  { href: "/settings", label: "Settings", icon: Settings },
];

type Notice = { id: string; title: string; message: string; isRead: boolean; type: string };

function initialsOf(name: string) {
  return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

/* ── Public chrome ──────────────────────────────────────── */

const PUBLIC_LINKS = [
  { href: "/#product", label: "Product" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/find-doctor", label: "Find a doctor" },
  { href: "/#faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/hospital", label: "For hospitals" },
];

export function PublicHeader() {
  return (
    <header className="public-header sticky top-0 z-40 border-b">
      <div className="public-header__inner mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Public">
          {PUBLIC_LINKS.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="text-sm font-medium text-muted-foreground ripple transition hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-1.5 lg:flex">
          <ModeToggle />
          <Link href="/login" className={cn(buttonVariants({ variant: "ghost" }))}>
            Sign in
          </Link>
          <Link href="/register" className={cn(buttonVariants({ variant: "default" }))}>
            Get started free
          </Link>
        </div>
        <div className="flex items-center gap-1 lg:hidden">
          <ModeToggle />
          <Sheet>
          <SheetTrigger
            render={
              <Button variant="ghost" size="icon" aria-label="Open menu" className="lg:hidden">
                <Menu />
              </Button>
            }
          />
          <SheetContent side="right" className="w-72">
            <SheetHeader className="text-left">
              <Logo />
              <SheetTitle className="sr-only">Site navigation</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 px-4" aria-label="Mobile">
              {PUBLIC_LINKS.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground ripple hover:bg-muted"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/about"
                className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground ripple hover:bg-muted"
              >
                About
              </Link>
              <Separator className="my-2" />
              <div className="flex gap-2 pb-2">
                <Link
                  href="/login"
                  className={cn(buttonVariants({ variant: "outline" }), "flex-1")}
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  className={cn(buttonVariants({ variant: "default" }), "flex-1")}
                >
                  Get started
                </Link>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
        </div>
      </div>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="public-footer border-t">
      <Reveal className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8" stagger>
        <div data-reveal-item>
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Keep visit notes, lab results and current medicines together before
            your next appointment.
          </p>
        </div>
        <div data-reveal-item>
          <h4 className="text-sm font-semibold text-foreground">Product</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link href="/about" className="hover:text-primary">About SwasthoLink</Link></li>
            <li><Link href="/faq" className="hover:text-primary">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
            <li><Link href="/register" className="hover:text-primary">Create account</Link></li>
          </ul>
        </div>
        <div data-reveal-item>
          <h4 className="text-sm font-semibold text-foreground">Platform</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link href="/dashboard" className="hover:text-primary">Dashboard</Link></li>
            <li><Link href="/ai-assistant" className="hover:text-primary">AI Assistant</Link></li>
            <li><Link href="/hospital" className="hover:text-primary">Hospital portal</Link></li>
            <li><Link href="/emergency" className="hover:text-primary">Emergency info</Link></li>
            <li><Link href="/health-insights" className="hover:text-primary">Health insights</Link></li>
          </ul>
        </div>
        <div data-reveal-item>
          <h4 className="text-sm font-semibold text-foreground">Safety</h4>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            SwasthoLink supports understanding and organization. It does not diagnose
            or replace professional medical advice. In an emergency, call your local
            emergency number.
          </p>
        </div>
      </Reveal>
      <Separator />
      <Reveal className="py-5 text-center text-xs text-muted-foreground" delay={100}>
        © {new Date().getFullYear()} SwasthoLink
      </Reveal>
    </footer>
  );
}

/* ── Patient chrome ─────────────────────────────────────── */

function NavList({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <ul className="flex flex-col gap-0.5">
      {NAV.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                buttonVariants({ variant: "ghost" }),
                "w-full justify-start font-medium ripple",
                active && "bg-sidebar-accent font-semibold text-sidebar-accent-foreground hover:bg-sidebar-accent",
                item.href === "/emergency" && !active && "text-destructive hover:text-destructive",
              )}
            >
              <Icon data-icon="inline-start" />
              {item.label}
              {item.href === "/emergency" && (
                <span className="ml-auto size-1.5 rounded-full bg-destructive" aria-hidden />
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function NotificationsPopover({
  notifications,
  unread,
  onMarkAllRead,
}: {
  notifications: Notice[];
  unread: number;
  onMarkAllRead: () => void;
}) {
  return (
    <Popover>
      <Tooltip>
        <TooltipTrigger
          render={
            <PopoverTrigger
              render={
                <Button variant="ghost" size="icon" aria-label="Notifications" className="relative ripple-unbounded">
                  <Bell />
                  {unread > 0 && (
                    <span className="absolute top-1.5 right-1.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                      {unread}
                    </span>
                  )}
                </Button>
              }
            />
          }
        />
        <TooltipContent>Notifications</TooltipContent>
      </Tooltip>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between px-4 py-3">
          <p className="text-sm font-semibold">Notifications</p>
          <Button variant="link" size="sm" onClick={onMarkAllRead} className="h-auto px-0">
            Mark all read
          </Button>
        </div>
        <Separator />
        <ScrollArea className="max-h-80">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
              <BellOff className="size-6 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">No notifications</p>
            </div>
          ) : (
            <ul className="flex flex-col">
              {notifications.map((n) => (
                <li
                  key={n.id}
                  className={cn(
                    "flex gap-3 border-b px-4 py-3 last:border-b-0",
                    !n.isRead && "bg-accent/60",
                  )}
                >
                  <span
                    className={cn(
                      "mt-1.5 size-2 shrink-0 rounded-full",
                      n.isRead ? "bg-muted-foreground/30" : "bg-primary",
                    )}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{n.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{n.message}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}

function ProfileMenu({
  user,
  onLogout,
}: {
  user: { name: string; email: string } | null;
  onLogout: () => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" aria-label="Profile menu" className="gap-2 px-1.5">
            <Avatar className="size-8">
              <AvatarFallback className="bg-primary text-xs font-bold text-primary-foreground">
                {user ? initialsOf(user.name) : "SL"}
              </AvatarFallback>
            </Avatar>
            <ChevronDown data-icon="inline-end" className="text-muted-foreground" />
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          <p className="text-sm font-semibold">{user?.name ?? "…"}</p>
          <p className="text-xs font-normal text-muted-foreground">{user?.email ?? ""}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem render={<Link href="/health-profile" />} className="ripple">
            Health profile
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href="/settings" />} className="ripple">
            Settings
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onLogout} className="text-destructive ripple focus:text-destructive">
          <LogOut data-icon="inline-start" /> Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function PatientShell({ children, title }: { children: React.ReactNode; title: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [notifications, setNotifications] = useState<Notice[]>([]);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    getCurrentUser()
      .then(setUser)
      .catch(() => setUser({ name: "Ayesha Rahman", email: "demo@swastholink.com" }));
    getNotifications()
      .then((notifs) => {
        setNotifications(notifs);
        setUnread(notifs.filter((n: Notice) => !n.isRead).length);
      })
      .catch(() => {});
  }, []);

  async function logout() {
    await apiLogout();
    router.push("/dashboard");
    router.refresh();
  }

  async function markAllRead() {
    await markAllNotificationsRead();
    setNotifications((list) => list.map((n) => ({ ...n, isRead: true })));
    setUnread(0);
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex h-14 items-center gap-2 border-b bg-card px-4 lg:hidden">
        <Sheet>
          <SheetTrigger
            render={
              <Button variant="ghost" size="icon" aria-label="Open navigation">
                <Menu />
              </Button>
            }
          />
          <SheetContent side="left" className="w-72 gap-0 p-0">
            <SheetHeader className="border-b px-5 py-4 text-left">
              <Logo />
              <SheetTitle className="sr-only">Patient navigation</SheetTitle>
            </SheetHeader>
            <ScrollArea className="flex-1 px-3 py-4">
              <NavList pathname={pathname} />
            </ScrollArea>
            <div className="border-t p-4">
              <Button variant="ghost" onClick={logout} className="w-full justify-start text-destructive hover:text-destructive">
                <LogOut data-icon="inline-start" /> Sign out
              </Button>
            </div>
          </SheetContent>
        </Sheet>
        <Logo />
        <div className="ml-auto flex items-center gap-1">
          <ModeToggle />
          <Tooltip>
            <TooltipTrigger
              render={
                <Link
                  href="/emergency"
                  aria-label="Emergency information"
                  className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "text-destructive hover:text-destructive")}
                >
                  <Siren />
                </Link>
              }
            />
            <TooltipContent>Emergency info</TooltipContent>
          </Tooltip>
          <NotificationsPopover notifications={notifications} unread={unread} onMarkAllRead={markAllRead} />
        </div>
      </div>

      {/* Sidebar (desktop) */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
        <div className="flex h-16 items-center border-b border-sidebar-border px-5">
          <Logo />
        </div>
        <ScrollArea className="flex-1 px-3 py-4">
          <p className="px-3 pb-2 text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
            Menu
          </p>
          <NavList pathname={pathname} />
          <Card className="mt-6 border-primary/20 bg-accent">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm">
                <Sparkles className="size-4 text-primary" /> AI Assistant
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Ask about your records, medications, and reports.
              </p>
              <Link
                href="/ai-assistant"
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                Ask now <ArrowRight className="size-3.5" />
              </Link>
            </CardContent>
          </Card>
        </ScrollArea>
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <Avatar className="size-9">
              <AvatarFallback className="bg-primary text-xs font-bold text-primary-foreground">
                {user ? initialsOf(user.name) : "SL"}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{user?.name ?? "Loading…"}</p>
              <p className="truncate text-xs text-muted-foreground">{user?.email ?? ""}</p>
            </div>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button variant="ghost" size="icon" aria-label="Sign out" onClick={logout}>
                    <LogOut />
                  </Button>
                }
              />
              <TooltipContent>Sign out</TooltipContent>
            </Tooltip>
          </div>
        </div>
      </aside>

      {/* Main column */}
      <div className="lg:pl-64">
        <div className="sticky top-0 z-30 hidden h-16 items-center gap-4 border-b bg-background/90 px-6 backdrop-blur lg:flex">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href="/dashboard" />}>SwasthoLink</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="ml-auto flex items-center gap-2">
            <Link
              href="/emergency"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "hidden border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive xl:inline-flex",
              )}
            >
              <Siren data-icon="inline-start" /> Emergency info
            </Link>
            <NotificationsPopover notifications={notifications} unread={unread} onMarkAllRead={markAllRead} />
            <ModeToggle />
            <ProfileMenu user={user} onLogout={logout} />
          </div>
        </div>
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
