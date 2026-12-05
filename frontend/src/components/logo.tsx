import Link from "next/link";
import { cn } from "@/lib/utils";

const SIZES = {
  sm: { mark: "size-8", name: "text-[13px]", tag: "hidden" },
  md: { mark: "size-9", name: "text-[15px]", tag: "text-[10px]" },
  lg: { mark: "size-11", name: "text-lg", tag: "text-[11px]" },
} as const;

/**
 * SwasthoLink mark: a heartbeat pulse flowing into a connection node —
 * care (swastho) meeting connection (link) — on a primary squircle.
 * Theme-aware via tokens; matches `src/app/icon.svg`.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
      <rect x="2" y="2" width="36" height="36" rx="11" className="fill-primary" />
      <path
        d="M6.5 22H11.5L15.5 13.5L20 28.5L23.5 17.5L25.5 22H29"
        className="stroke-primary-foreground"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="32.5" cy="22" r="2.6" className="fill-primary-foreground" />
    </svg>
  );
}

export function Logo({
  size = "md",
  tagline = true,
  href = "/",
  className,
}: {
  size?: keyof typeof SIZES;
  tagline?: boolean;
  href?: string;
  className?: string;
}) {
  const s = SIZES[size];
  return (
    <Link href={href} aria-label="SwasthoLink home" className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className={cn(s.mark, "shrink-0 shadow-xs")} />
      <span className="leading-tight">
        <span className={cn("font-display block font-extrabold tracking-tight text-foreground", s.name)}>
          Swastho<span className="text-primary">Link</span>
        </span>
        {tagline && (
          <span className={cn("block font-medium tracking-[0.14em] text-muted-foreground uppercase", s.tag)}>
            Records · medicines · visits
          </span>
        )}
      </span>
    </Link>
  );
}
