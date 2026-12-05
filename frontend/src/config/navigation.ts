import { LayoutDashboard, User, FileText, Pill, FlaskConical, CalendarDays, Clock, History, Users, Sparkles, BarChart3, Siren, Settings, Stethoscope } from "lucide-react";

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/health-profile", label: "Health Profile", icon: User },
  { href: "/medical-records", label: "Medical Records", icon: FileText },
  { href: "/prescriptions", label: "Prescriptions", icon: Pill },
  { href: "/lab-reports", label: "Lab Reports", icon: FlaskConical },
  { href: "/appointments", label: "Appointments", icon: CalendarDays },
  { href: "/find-doctor", label: "Find a doctor", icon: Stethoscope },
  { href: "/medications", label: "Medications", icon: Clock },
  { href: "/health-timeline", label: "Health Timeline", icon: History },
  { href: "/family-health", label: "Family Health", icon: Users },
  { href: "/ai-assistant", label: "AI Assistant", icon: Sparkles },
  { href: "/health-insights", label: "Health Insights", icon: BarChart3 },
  { href: "/emergency", label: "Emergency", icon: Siren },
  { href: "/settings", label: "Settings", icon: Settings },
];

export const PAGE_TITLES: Record<string, string> = Object.fromEntries(NAV_ITEMS.map(i => [i.href, i.label]));
