"use client";

import { useMemo, useState } from "react";
import { Building2, Clock3, Search } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button, Input } from "@/components/ui";
import { DEMO_CLINICIANS, type DemoClinician } from "@/data/clinic-demo";

function initials(name: string) {
  return name
    .replace("Dr. ", "")
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function HospitalCliniciansPage() {
  const [clinicians, setClinicians] = useState(DEMO_CLINICIANS);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");

  const filteredClinicians = useMemo(() => {
    const term = search.trim().toLowerCase();
    return clinicians.filter((clinician) =>
      [clinician.name, clinician.specialty, clinician.hospital, clinician.area]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [clinicians, search]);

  function toggleAvailability(clinician: DemoClinician) {
    const updatedAvailability = !clinician.available;
    setClinicians((current) =>
      current.map((item) =>
        item.id === clinician.id ? { ...item, available: updatedAvailability } : item,
      ),
    );
    setNotice(`${clinician.name} marked ${updatedAvailability ? "available" : "off duty"} in this demo.`);
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Clinician roster"
        description="Review sample specialties, clinic locations and availability."
      />

      <div role="note" className="mb-5 rounded-lg border border-warning/30 bg-warning/10 px-4 py-3 text-sm">
        Availability changes are temporary and are not saved to a clinic system.
      </div>

      {notice && (
        <p role="status" className="mb-4 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-primary">
          {notice}
        </p>
      )}

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold">Clinic clinicians</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {filteredClinicians.length} sample listings · Dhaka
          </p>
        </div>
        <label className="relative block w-full sm:max-w-sm">
          <span className="sr-only">Search clinicians, specialties or clinic locations</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search roster"
            className="pl-9"
          />
        </label>
      </div>

      {filteredClinicians.length > 0 ? (
        <div className="grid gap-3 lg:grid-cols-2">
          {filteredClinicians.map((clinician) => (
            <article key={clinician.id} className="rounded-xl border bg-card p-5">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-[42%_58%_48%_52%] bg-accent text-sm font-semibold text-accent-foreground">
                  {initials(clinician.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold">{clinician.name}</h3>
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${clinician.available ? "border-success/25 bg-success/5 text-success" : "border-border bg-muted text-muted-foreground"}`}>
                      {clinician.available ? "Available" : "Off duty"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-primary">{clinician.specialty}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{clinician.title}</p>
                </div>
              </div>

              <div className="mt-4 grid gap-2 border-t pt-4 text-xs text-muted-foreground sm:grid-cols-2">
                <p className="flex items-start gap-2">
                  <Building2 className="mt-0.5 size-3.5 shrink-0 text-primary" />
                  <span>{clinician.hospital}<small className="mt-0.5 block">{clinician.area}</small></span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock3 className="size-3.5 shrink-0 text-primary" />
                  {clinician.nextSlot}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 border-t pt-3">
                <p className="text-[11px] text-muted-foreground">{clinician.experience} years in practice</p>
                <Button
                  type="button"
                  size="sm"
                  variant={clinician.available ? "outline" : "secondary"}
                  onClick={() => toggleAvailability(clinician)}
                >
                  {clinician.available ? "Mark off duty" : "Mark available"}
                </Button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed p-8 text-center">
          <p className="text-sm font-medium">No sample clinicians match that search.</p>
          <p className="mt-1 text-xs text-muted-foreground">Try a name, specialty or clinic area.</p>
        </div>
      )}
    </div>
  );
}
