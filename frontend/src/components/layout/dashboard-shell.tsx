"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeToggle } from "@/components/shared/theme-provider";
import { Icon, type IconName } from "@/components/ui/icon";

const navigation: { label: string; items: { label: string; href: string; icon: IconName }[] }[] = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: "dashboard" },
      { label: "Health profile", href: "/health-profile", icon: "user" },
    ],
  },
  {
    label: "My health",
    items: [
      { label: "Medical records", href: "/medical-records", icon: "file" },
      { label: "Prescriptions", href: "/prescriptions", icon: "prescription" },
      { label: "Lab reports", href: "/lab-reports", icon: "flask" },
      { label: "Medications", href: "/medications", icon: "pill" },
      { label: "Health timeline", href: "/health-timeline", icon: "activity" },
      { label: "Family health", href: "/family-health", icon: "users" },
    ],
  },
  {
    label: "Care & support",
    items: [
      { label: "Appointments", href: "/appointments", icon: "calendar" },
      { label: "AI assistant", href: "/ai-assistant", icon: "sparkles" },
      { label: "Health insights", href: "/health-insights", icon: "heart-pulse" },
      { label: "Emergency", href: "/emergency", icon: "warning" },
    ],
  },
  {
    label: "Account",
    items: [{ label: "Settings", href: "/settings", icon: "settings" }],
  },
];

const allLinks = navigation.flatMap((group) => group.items);

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(true);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  const searchResults = useMemo(
    () =>
      searchTerm.trim()
        ? allLinks.filter((item) => item.label.toLowerCase().includes(searchTerm.toLowerCase()))
        : [],
    [searchTerm]
  );

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as Node;
      if (notificationsRef.current && !notificationsRef.current.contains(target)) {
        setNotificationsOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(target)) {
        setSearchTerm("");
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setNotificationsOpen(false);
        setSearchTerm("");
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  const currentPageLabel =
    allLinks.find((link) => (link.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(link.href)))
      ?.label ?? "Dashboard";

  return (
    <div className="portal-shell">
      <aside className={`portal-sidebar${menuOpen ? " portal-sidebar--open" : ""}`}>
        <div className="portal-sidebar__brand">
          <BrandLogo href="/dashboard" />
          <button
            type="button"
            className="icon-button sidebar-close"
            aria-label="Close navigation"
            onClick={closeMenu}
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        <Link className="sidebar-patient" href="/health-profile" onClick={closeMenu}>
          <span className="patient-avatar">AM</span>
          <span>
            <strong>Amara Morgan</strong>
            <small>Primary profile · ID #4821</small>
          </span>
          <Icon name="chevron-right" size={15} />
        </Link>

        <nav className="side-navigation" aria-label="Patient portal navigation">
          {navigation.map((group) => (
            <div className="side-nav-group" key={group.label}>
              <span className="side-nav-group__label">{group.label}</span>
              {group.items.map((item) => {
                const active =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    className={`side-nav-link${active ? " side-nav-link--active" : ""}`}
                  >
                    <Icon name={item.icon} size={18} />
                    <span>{item.label}</span>
                    {item.label === "Appointments" && <i className="side-nav-count">2</i>}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-support">
          <div className="sidebar-support__icon">
            <Icon name="heart" size={17} />
          </div>
          <strong>Care support</strong>
          <p>Questions about your records or upcoming visits?</p>
          <Link href="/contact" onClick={closeMenu}>
            Contact support <Icon name="arrow-right" size={14} />
          </Link>
        </div>

        <div className="sidebar-bottom">
          <Link className="sidebar-bottom__link" href="/login">
            <Icon name="external-link" size={16} /> Sign out
          </Link>
          <span>SWASTHOLINK · PATIENT PORTAL</span>
        </div>
      </aside>

      {menuOpen && (
        <button
          type="button"
          className="portal-backdrop"
          aria-label="Close navigation overlay"
          onClick={closeMenu}
        />
      )}

      <div className="portal-main">
        <header className="portal-topbar">
          <button
            type="button"
            className="icon-button mobile-menu-button"
            aria-label="Open navigation"
            onClick={() => setMenuOpen(true)}
          >
            <Icon name="menu" size={21} />
          </button>

          <div className="portal-breadcrumb">
            <span>Patient portal</span>
            <Icon name="chevron-right" size={14} />
            <strong>{currentPageLabel}</strong>
          </div>

          <div className="portal-topbar__actions">
            <div className="portal-search-wrap" ref={searchRef}>
              <Icon name="search" size={16} />
              <input
                aria-label="Search the portal"
                placeholder="Jump to section..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
              {searchTerm && (
                <button
                  type="button"
                  className="search-clear"
                  aria-label="Clear search"
                  onClick={() => setSearchTerm("")}
                >
                  <Icon name="close" size={14} />
                </button>
              )}
              {searchTerm && (
                <div className="search-results">
                  {searchResults.length ? (
                    searchResults.map((result) => (
                      <Link key={result.href} href={result.href} onClick={() => setSearchTerm("")}>
                        <Icon name={result.icon} size={16} />
                        <span>{result.label}</span>
                        <Icon name="arrow-right" size={14} />
                      </Link>
                    ))
                  ) : (
                    <p>No sections found for “{searchTerm}”</p>
                  )}
                </div>
              )}
            </div>

            <ThemeToggle />

            <div className="notification-wrap" ref={notificationsRef}>
              <button
                type="button"
                className={`icon-button notification-button${notificationsOpen ? " is-open" : ""}`}
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                onClick={() => setNotificationsOpen((open) => !open)}
              >
                <Icon name="bell" size={19} />
                {unreadNotifications && <i />}
              </button>
              {notificationsOpen && (
                <div className="notification-popover">
                  <div className="notification-popover__title">
                    <strong>Notifications</strong>
                    <button
                      type="button"
                      className="notification-popover__action"
                      onClick={() => setUnreadNotifications(false)}
                    >
                      {unreadNotifications ? "Mark all read" : "All caught up"}
                    </button>
                  </div>
                  <div className="notification-item">
                    <span className="notification-item__icon">
                      <Icon name="calendar" size={16} />
                    </span>
                    <p>
                      <strong>Appointment reminder</strong>
                      <small>Dr. Priya Shah · Thu, May 22 at 10:30 AM</small>
                    </p>
                  </div>
                  <div className="notification-item">
                    <span className="notification-item__icon notification-item__icon--blue">
                      <Icon name="flask" size={16} />
                    </span>
                    <p>
                      <strong>New lab report added</strong>
                      <small>Your annual wellness panel is ready to review.</small>
                    </p>
                  </div>
                  <Link href="/appointments" onClick={() => setNotificationsOpen(false)}>
                    View care schedule <Icon name="arrow-right" size={14} />
                  </Link>
                </div>
              )}
            </div>

            <Link className="topbar-profile" href="/health-profile">
              <span className="patient-avatar patient-avatar--small">AM</span>
              <span>Amara</span>
              <Icon name="chevron-down" size={14} />
            </Link>
          </div>
        </header>

        <main className="portal-content">{children}</main>
      </div>
    </div>
  );
}
