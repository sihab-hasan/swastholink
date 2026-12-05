import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./landing.css";
import { DM_Sans, Fraunces } from "next/font/google";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RippleHost } from "@/components/ui/ripple";
import { ThemeProvider } from "@/components/theme-provider";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "SwasthoLink — Medical records, kept together",
  description: "Organize medical records, prescriptions, lab reports, medication schedules and appointments. A demonstration using fictional patient data.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={cn("font-sans", dmSans.variable, fraunces.variable)} suppressHydrationWarning>
      <body className="bg-background font-sans text-foreground antialiased">
        <ThemeProvider>
          <TooltipProvider delay={300}>{children}</TooltipProvider>
          <RippleHost />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
