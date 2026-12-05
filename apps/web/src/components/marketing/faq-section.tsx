"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Separator,
} from "@/components/ui";

export type FaqItem = { q: string; a: string };

export function FaqSection({
  items,
  moreHref = "/faq",
  moreLabel = "View all questions",
}: {
  items: FaqItem[];
  moreHref?: string;
  moreLabel?: string;
}) {
  return (
    <div className="rounded-xl border bg-card px-6 py-2 shadow-xs">
      <Accordion defaultValue={["0"]}>
        {items.map((f, i) => (
          <AccordionItem key={f.q} value={String(i)} className="py-1">
            <AccordionTrigger className="py-4 text-left text-sm font-semibold ripple hover:no-underline">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <Separator />
      <div className="px-1 pt-4 pb-3">
        <Link
          href={moreHref}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          {moreLabel} <ChevronRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}
