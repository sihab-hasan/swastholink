"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

type RevealProps = Omit<HTMLAttributes<HTMLDivElement>, "children" | "className" | "style"> & {
  children: ReactNode;
  className?: string;
  variant?: "up" | "left" | "right" | "image";
  trigger?: "scroll" | "load";
  stagger?: boolean;
  delay?: number;
  staggerInterval?: number;
  threshold?: number;
};

type RevealStyle = CSSProperties & {
  "--reveal-delay": string;
  "--reveal-stagger": string;
};

export function Reveal({
  children,
  className = "",
  variant = "up",
  trigger = "scroll",
  stagger = false,
  delay = 0,
  staggerInterval = 100,
  threshold = 0.18,
  ...attributes
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || trigger === "load") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;

        if (!entry.isIntersecting) {
          element.dataset.revealReady = "true";
          return;
        }

        if (stagger) {
          element.querySelectorAll<HTMLElement>("[data-reveal-item]").forEach((item, index) => {
            item.style.setProperty("--reveal-item-delay", `${index * staggerInterval}ms`);
          });
        }

        element.dataset.revealed = "true";
        observer.disconnect();
      },
      { threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [stagger, staggerInterval, threshold, trigger]);

  const style: RevealStyle = {
    "--reveal-delay": `${delay}ms`,
    "--reveal-stagger": `${staggerInterval}ms`,
  };

  return (
    <div
      {...attributes}
      ref={ref}
      className={`reveal${stagger ? " reveal--stagger" : ""}${className ? ` ${className}` : ""}`}
      data-reveal-variant={variant}
      data-reveal-trigger={trigger}
      style={style}
    >
      {children}
    </div>
  );
}
