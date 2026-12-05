import Link from "next/link";
import { HeartPulse, ShieldCheck, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  buttonVariants,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { cn } from "@/lib/utils";

const VALUES = [
  {
    icon: HeartPulse,
    title: "Patient-first",
    desc: "Designed around real patient journeys — from registration to building a health profile to managing care day to day.",
  },
  {
    icon: ShieldCheck,
    title: "Trust & safety",
    desc: "Clear boundaries: AI supports understanding and organization. It never diagnoses or replaces professional advice.",
  },
  {
    icon: Sparkles,
    title: "Intelligent, not magic",
    desc: "Every AI answer shows its sources and limitations. No fabricated results, no false certainty.",
  },
];

const AUDIENCES = [
  "Patients managing chronic conditions and multiple medications",
  "Families coordinating care for parents and children",
  "Anyone preparing for appointments with organized records",
  "Caregivers who need emergency information at their fingertips",
];

const PRINCIPLES = [
  { t: "Clarity over decoration.", d: "Healthcare interfaces must be scannable, accessible, and calm — especially when patients are stressed." },
  { t: "Provenance matters.", d: "Source data and AI interpretation are always visually distinct. You should always know where information came from." },
  { t: "Progressive disclosure.", d: "Essential information first; details on demand. No overwhelming dashboards." },
  { t: "Mobile-first critical workflows.", d: "Emergency details, prescriptions, and appointments must work on any phone." },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-bold tracking-widest text-primary uppercase">About SwasthoLink</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight">
        Your Health, Connected.
        <br />
        Your Care, Simplified.
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
        SwasthoLink is a unified personal health platform built for patients who are tired of
        scattered papers, forgotten prescriptions, and last-minute searches before every
        appointment. We centralize medical records, prescriptions, laboratory reports,
        medications, appointments, health history, emergency information, and family health —
        with AI as an integrated capability, not a replacement for doctors.
      </p>

      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {VALUES.map((c) => (
          <Card key={c.title}>
            <CardHeader>
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
                <c.icon className="size-5" />
              </span>
              <CardTitle className="mt-4 text-base">{c.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{c.desc}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-extrabold tracking-tight">Who it&apos;s for</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {AUDIENCES.map((t) => (
          <Card key={t}>
            <CardContent className="flex gap-2.5 text-sm">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
              {t}
            </CardContent>
          </Card>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-extrabold tracking-tight">Our principles</h2>
      <Card className="mt-5">
        <CardContent>
          <ul className="flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground">
            {PRINCIPLES.map((p) => (
              <li key={p.t}>
                <strong className="text-foreground">{p.t}</strong> {p.d}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="mt-12 border-primary bg-primary text-center text-primary-foreground">
        <CardContent className="py-8">
          <h3 className="text-2xl font-extrabold tracking-tight">Experience it yourself</h3>
          <p className="mx-auto mt-2 max-w-md text-sm opacity-80">
            Explore the full platform with realistic demo data — no real medical information needed.
          </p>
          <Link href="/register" className={cn(buttonVariants({ variant: "secondary" }), "mt-6")}>
            Create free account <ArrowRight data-icon="inline-end" />
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
