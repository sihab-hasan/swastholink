import type { ReactNode } from "react";
import { HospitalPortalShell } from "@/components/hospital-portal-shell";

export default function HospitalLayout({ children }: { children: ReactNode }) {
  return <HospitalPortalShell>{children}</HospitalPortalShell>;
}
