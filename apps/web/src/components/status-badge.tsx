import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Tone = "success" | "warning" | "destructive" | "info" | "neutral";

const TONE_CLASSES: Record<Tone, string | undefined> = {
  success: "border-success/30 bg-success/10 text-success",
  warning: "border-warning/40 bg-warning/10 text-warning",
  destructive: undefined,
  info: "border-primary/30 bg-primary/10 text-primary",
  neutral: undefined,
};

export function StatusBadge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Badge
      variant={tone === "destructive" ? "destructive" : "secondary"}
      className={cn(TONE_CLASSES[tone], className)}
    >
      {children}
    </Badge>
  );
}
