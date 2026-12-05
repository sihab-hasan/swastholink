"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/icon";

export type Theme = "light" | "dark";

const STORAGE_KEY = "swastholink-theme";
const THEME_EVENT = "swastholink-theme-change";

function readInitialTheme(): Theme {
  if (typeof document === "undefined") return "light";
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "dark" || attr === "light") return attr;
  if (document.documentElement.classList.contains("dark")) return "dark";
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
    if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) return "dark";
  } catch {
    // Ignore storage errors
  }
  return "light";
}

function getSnapshot(): Theme {
  return readInitialTheme();
}

function getServerSnapshot(): Theme {
  return "light";
}

function subscribe(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function applyTheme(next: Theme, persist = true) {
  const root = document.documentElement;
  root.setAttribute("data-theme", next);
  root.classList.toggle("dark", next === "dark");
  root.style.colorScheme = next;
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    const current = readInitialTheme();
    const root = document.documentElement;
    if (root.getAttribute("data-theme") !== current) {
      root.setAttribute("data-theme", current);
      root.classList.toggle("dark", current === "dark");
      root.style.colorScheme = current;
      window.dispatchEvent(new Event(THEME_EVENT));
    }
  }, []);

  const toggleTheme = useCallback(() => {
    const current = readInitialTheme();
    applyTheme(current === "dark" ? "light" : "dark");
  }, []);

  const setTheme = useCallback((next: Theme) => {
    applyTheme(next);
  }, []);

  return { theme, toggleTheme, setTheme };
}

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={`icon-button theme-toggle${className ? ` ${className}` : ""}`}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
    >
      <Icon name={isDark ? "sun" : "moon"} size={18} />
    </button>
  );
}
