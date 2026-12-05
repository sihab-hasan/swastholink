"use client";

import { useEffect } from "react";

const HOST_SELECTOR = ".ripple";
const UNBOUNDED_CLASS = "ripple-unbounded";
const INK_CLASS = "ripple-ink";
const OPT_OUT_ATTR = "data-no-ripple";
const EDITABLE_SELECTOR = "input, textarea, select";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
/** Safety net in case `animationend` never fires. */
const INK_MAX_LIFE_MS = 1200;

function findHost(target: EventTarget | null): HTMLElement | null {
  if (!(target instanceof Element)) return null;
  // Never steal presses that start inside editable controls.
  if (target.closest(EDITABLE_SELECTOR)) return null;
  const host = target.closest(HOST_SELECTOR);
  if (!(host instanceof HTMLElement)) return null;
  if (host.closest(`[${OPT_OUT_ATTR}]`)) return null;
  if (host.hasAttribute("disabled") || host.getAttribute("aria-disabled") === "true") return null;
  return host;
}

function spawn(host: HTMLElement, clientX: number, clientY: number) {
  if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
  const rect = host.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  // Ink is absolutely positioned: ensure a positioned ancestor without
  // disturbing hosts that are already absolute/fixed/sticky.
  if (getComputedStyle(host).position === "static") {
    host.style.position = "relative";
  }
  const unbounded = host.classList.contains(UNBOUNDED_CLASS);
  let diameter: number;
  let x: number;
  let y: number;
  if (unbounded) {
    diameter = Math.max(rect.width, rect.height);
    x = rect.width / 2;
    y = rect.height / 2;
  } else {
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    // Radius to the farthest corner guarantees full coverage.
    const radius = Math.hypot(Math.max(px, rect.width - px), Math.max(py, rect.height - py));
    diameter = Math.max(radius * 2, 1);
    x = px;
    y = py;
  }
  const ink = document.createElement("span");
  ink.className = INK_CLASS;
  ink.setAttribute("aria-hidden", "true");
  ink.style.width = `${diameter}px`;
  ink.style.height = `${diameter}px`;
  ink.style.left = `${x}px`;
  ink.style.top = `${y}px`;
  host.appendChild(ink);
  const cleanup = () => ink.remove();
  ink.addEventListener("animationend", cleanup, { once: true });
  window.setTimeout(cleanup, INK_MAX_LIFE_MS);
}

/**
 * Global ripple press feedback, mounted once in the root layout.
 *
 * A single delegated `pointerdown`/`keydown` listener spawns ink inside the
 * closest `.ripple` ancestor, so every present and future pressable with the
 * class gets feedback with zero per-component code. Add `data-no-ripple` to
 * opt a subtree out. Respects `prefers-reduced-motion`.
 */
export function RippleHost() {
  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      // Primary button / touch / pen only — never on right-click.
      if (event.pointerType === "mouse" && event.button !== 0) return;
      const host = findHost(event.target);
      if (!host) return;
      spawn(host, event.clientX, event.clientY);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;
      if (event.key !== "Enter" && event.key !== " ") return;
      const host = findHost(event.target);
      if (!host) return;
      // Keyboard presses have no pointer: ripple from the center.
      const rect = host.getBoundingClientRect();
      spawn(host, rect.left + rect.width / 2, rect.top + rect.height / 2);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return null;
}
