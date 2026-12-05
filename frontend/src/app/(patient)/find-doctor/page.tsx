"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Building2,
  CalendarClock,
  Check,
  Clock3,
  MapPin,
  Search,
  Sparkles,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button, Input } from "@/components/ui";
import { DEMO_CLINICIANS } from "@/data/clinic-demo";

const VISIT_GUIDES = [
  {
    id: "lab-review",
    label: "Review a lab result",
    specialty: "Internal Medicine",
    explanation:
      "A general physician can review a report alongside your history and help plan the next conversation.",
  },
  {
    id: "diabetes",
    label: "Discuss diabetes care",
    specialty: "Endocrinology",
    explanation:
      "An endocrinologist focuses on conditions involving hormones and blood sugar regulation.",
  },
  {
    id: "blood-pressure",
    label: "Follow up on blood pressure",
    specialty: "Internal Medicine",
    explanation:
      "An internal medicine clinician can review routine blood-pressure follow-ups and your current care plan.",
  },
  {
    id: "heart-health",
    label: "Discuss heart health",
    specialty: "Cardiology",
    explanation:
      "A cardiologist focuses on heart and circulation care. They can discuss your concerns and existing records.",
  },
  {
    id: "joint-pain",
    label: "Ask about joint or back pain",
    specialty: "Orthopedics",
    explanation:
      "An orthopedics clinician can assess bone, joint and muscle concerns in person.",
  },
  {
    id: "child-wellness",
    label: "Plan a child wellness visit",
    specialty: "Pediatrics",
    explanation:
      "A pediatrician provides care focused on children and their development.",
  },
];

export default function FindDoctorPage() {
  const [selectedGuideId, setSelectedGuideId] = useState(VISIT_GUIDES[0].id);
  const [suggestionId, setSuggestionId] = useState(VISIT_GUIDES[0].id);
  const [search, setSearch] = useState("");
  const [savedClinicians, setSavedClinicians] = useState<string[]>([]);
  const [notice, setNotice] = useState("");

  const suggestion = VISIT_GUIDES.find((guide) => guide.id === suggestionId);
  const recommendedSpecialty = suggestion?.specialty;

  const clinicians = useMemo(() => {
    const term = search.trim().toLowerCase();
    return [...DEMO_CLINICIANS]
      .filter((clinician) => {
        const searchable = [
          clinician.name,
          clinician.specialty,
          clinician.hospital,
          clinician.area,
        ].join(" ").toLowerCase();
        return !term || searchable.includes(term);
      })
      .sort((a, b) => {
        if (a.specialty === recommendedSpecialty && b.specialty !== recommendedSpecialty) return -1;
        if (b.specialty === recommendedSpecialty && a.specialty !== recommendedSpecialty) return 1;
        if (a.available !== b.available) return a.available ? -1 : 1;
        return a.name.localeCompare(b.name);
      });
  }, [recommendedSpecialty, search]);

  function saveClinician(id: string) {
    const clinician = DEMO_CLINICIANS.find((item) => item.id === id);
    if (!clinician) return;

    const alreadySaved = savedClinicians.includes(id);
    setSavedClinicians((current) =>
      alreadySaved ? current.filter((savedId) => savedId !== id) : [...current, id],
    );
    setNotice(
      alreadySaved
        ? `${clinician.name} removed from your visit list.`
        : `${clinician.name} added to your visit list. This demo does not contact a clinic.`,
    );
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Find a doctor"
        description="Browse sample clinicians by specialty, clinic or area. You can also preview a specialty suggestion."
      />

      <section className="grid gap-5 rounded-2xl border bg-card p-5 sm:p-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)]">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <Sparkles className="size-4" />
            Specialty suggestion preview · demo
          </div>
          <h2 className="mt-3 text-xl font-semibold tracking-tight">
            What would you like to discuss?
          </h2>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Choose a visit reason to see a suggested specialty and matching clinicians.
          </p>
          <label htmlFor="visit-guide" className="mt-5 block text-sm font-medium">
            Visit reason
          </label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <select
              id="visit-guide"
              value={selectedGuideId}
              onChange={(event) => setSelectedGuideId(event.target.value)}
              className="h-10 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {VISIT_GUIDES.map((guide) => (
                <option key={guide.id} value={guide.id}>{guide.label}</option>
              ))}
            </select>
            <Button
              type="button"
              onClick={() => {
                setSuggestionId(selectedGuideId);
                setNotice("");
              }}
            >
              Show suggestion <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
        </div>

        <aside className="rounded-xl border border-primary/20 bg-primary/5 p-5">
          <p className="text-[11px] font-bold tracking-[0.12em] text-primary uppercase">
            Suggested starting point
          </p>
          {suggestion ? (
            <>
              <h3 className="mt-2 text-lg font-semibold">{suggestion.specialty}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {suggestion.explanation}
              </p>
              <p className="mt-4 border-t border-primary/15 pt-3 text-xs leading-relaxed text-muted-foreground">
                Demo only: this preview uses the selected visit reason, not an AI service.
                It is not a diagnosis or urgent-care assessment.
              </p>
            </>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">
              Choose a visit reason to see a specialty suggestion.
            </p>
          )}
        </aside>
      </section>

      <div className="mt-7 flex flex-col gap-3 border-b pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Clinician directory</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {clinicians.length} fictional clinicians · Dhaka sample listings
          </p>
        </div>
        <label className="relative block w-full sm:max-w-sm">
          <span className="sr-only">Search clinicians, specialties, hospitals or areas</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search doctors, specialties or areas"
            className="pl-9"
          />
        </label>
      </div>

      {notice && (
        <p role="status" className="mt-4 rounded-lg border border-success/25 bg-success/5 px-4 py-3 text-sm text-success">
          {notice}
        </p>
      )}

      {clinicians.length > 0 ? (
        <div className="mt-5 grid gap-4 xl:grid-cols-2">
          {clinicians.map((clinician) => {
            const isSuggested = clinician.specialty === recommendedSpecialty;
            const isSaved = savedClinicians.includes(clinician.id);
            return (
              <article key={clinician.id} className="rounded-2xl border bg-card p-5 transition-colors hover:border-primary/35">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold">{clinician.name}</h3>
                      {isSuggested && (
                        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
                          Suggested
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-primary">{clinician.specialty}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{clinician.title}</p>
                  </div>
                  <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${clinician.available ? "border-success/25 bg-success/5 text-success" : "border-border bg-muted text-muted-foreground"}`}>
                    {clinician.available ? "Accepting visits" : "Next availability tomorrow"}
                  </span>
                </div>

                <div className="mt-4 grid gap-2 border-t pt-4 text-sm text-muted-foreground sm:grid-cols-2">
                  <p className="flex items-start gap-2">
                    <Building2 className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{clinician.hospital}<small className="mt-0.5 block">{clinician.area}</small></span>
                  </p>
                  <p className="flex items-start gap-2">
                    <CalendarClock className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{clinician.nextSlot}<small className="mt-0.5 block">{clinician.experience} years in practice</small></span>
                  </p>
                  <p className="flex items-center gap-2 sm:col-span-2">
                    <Clock3 className="size-4 shrink-0 text-primary" />
                    Sample queue estimate: about {clinician.waitMinutes} minutes
                  </p>
                </div>

                <div className="mt-4 flex justify-end">
                  <Button
                    type="button"
                    variant={isSaved ? "secondary" : "outline"}
                    size="sm"
                    onClick={() => saveClinician(clinician.id)}
                  >
                    {isSaved ? <><Check data-icon="inline-start" /> Added to visit list</> : "Save for my visit"}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-dashed p-8 text-center">
          <MapPin className="mx-auto size-5 text-muted-foreground" />
          <p className="mt-2 text-sm font-medium">No sample clinicians match that search.</p>
          <p className="mt-1 text-xs text-muted-foreground">Try a specialty, hospital or Dhaka area.</p>
        </div>
      )}

      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
        Clinician names, availability and queue estimates are fictional demo data.
        No appointment request or health information is sent to a clinic.
      </p>
    </div>
  );
}
