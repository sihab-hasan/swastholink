import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Inter, Montserrat } from "next/font/google";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RippleHost } from "@/components/ui/ripple";
import { ThemeProvider } from "@/components/theme-provider";

const montserratHeading = Montserrat({subsets:['latin'],variable:'--font-heading'});

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "SwasthoLink — Your Health, Connected",
  description: "Unified personal health platform for medical records, prescriptions, lab reports, medications, appointments, and AI-assisted health understanding.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={cn("font-sans", inter.variable, montserratHeading.variable)} suppressHydrationWarning>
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
