"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeToggle } from "@/components/shared/theme-provider";
import { Icon } from "@/components/ui/icon";

const navItems = [
  { href: "/about", label: "About" },
  { href: "/faq", label: "How it works" },
  { href: "/contact", label: "Contact" },
];

export function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="public-shell">
      <header className="public-header">
        <div className="public-header__inner">
          <BrandLogo />
          <nav className="public-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={pathname === item.href ? "is-active" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="public-header__actions">
            <ThemeToggle />
            <Link className="public-signin" href="/login">
              Sign in
            </Link>
            <Link className="button button--primary button--small" href="/register">
              Get started <Icon name="arrow-right" size={16} />
            </Link>
          </div>
          <div className="public-mobile-controls">
            <ThemeToggle />
            <button
              type="button"
              className="icon-button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            >
              <Icon name={mobileOpen ? "close" : "menu"} size={21} />
            </button>
          </div>
        </div>
        {mobileOpen && (
          <nav className="public-mobile-drawer" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={pathname === item.href ? "is-active" : undefined}
                onClick={() => setMobileOpen(false)}
              >
                <span>{item.label}</span>
                <Icon name="chevron-right" size={16} />
              </Link>
            ))}
            <div className="public-mobile-drawer__actions">
              <Link
                className="button button--outline button--small"
                href="/login"
                onClick={() => setMobileOpen(false)}
              >
                Sign in
              </Link>
              <Link
                className="button button--primary button--small"
                href="/register"
                onClick={() => setMobileOpen(false)}
              >
                Get started
              </Link>
            </div>
          </nav>
        )}
      </header>
      {children}
      <footer className="public-footer">
        <div className="public-footer__top">
          <div className="public-footer__brand">
            <BrandLogo light />
            <p>Your health journey, thoughtfully connected. Built to keep your records, care team, and next steps clear.</p>
          </div>
          <div className="public-footer__links">
            <div>
              <span>Explore</span>
              <Link href="/about">About us</Link>
              <Link href="/faq">How it works</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div>
              <span>Patient portal</span>
              <Link href="/dashboard">Portal preview</Link>
              <Link href="/login">Sign in</Link>
              <Link href="/register">Create an account</Link>
            </div>
          </div>
        </div>
        <div className="public-footer__bottom">
          <span>© 2026 SwasthoLink. Care starts with connection.</span>
          <span>
            <Icon name="shield" size={15} /> Private by design · Your information stays yours.
          </span>
        </div>
      </footer>
    </div>
  );
}
