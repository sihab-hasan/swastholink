"use client";
import { PatientShell } from "@/components/layout";
import { usePathname } from "next/navigation";

const TITLES: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/health-profile": "Health Profile",
  "/medical-records": "Medical Records",
  "/prescriptions": "Prescriptions",
  "/lab-reports": "Lab Reports",
  "/appointments": "Appointments",
  "/medications": "Medications",
  "/health-timeline": "Health Timeline",
  "/family-health": "Family Health",
  "/ai-assistant": "AI Assistant",
  "/health-insights": "Health Insights",
  "/emergency": "Emergency Information",
  "/settings": "Settings",
  "/find-doctor": "Find a doctor",
};

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return <PatientShell title={TITLES[pathname] || "SwasthoLink"}>{children}</PatientShell>;
}
