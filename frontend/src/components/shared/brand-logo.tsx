import Link from "next/link";
import { Icon } from "@/components/ui/icon";

export function BrandLogo({ href = "/", compact = false, light = false }: { href?: string; compact?: boolean; light?: boolean }) {
  return (
    <Link className={`brand-logo${light ? " brand-logo--light" : ""}`} href={href} aria-label="SwasthoLink home">
      <span className="brand-logo__mark"><Icon name="heart-pulse" size={21} /></span>
      {!compact && <span className="brand-logo__name">swastho<span>link</span></span>}
    </Link>
  );
}
