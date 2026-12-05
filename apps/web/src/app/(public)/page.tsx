import Link from "next/link";
import {
  ArrowRight, FileText, Pill, FlaskConical, Siren,
  ShieldCheck, Check, FolderX, CalendarX2, FileQuestion,
} from "lucide-react";
import { FaqSection } from "@/components/marketing/faq-section";
import { Badge, Separator, buttonVariants } from "@/components/ui";
import { cn } from "@/lib/utils";

const STATS = [
  { v: "12,400+", l: "Records organized" },
  { v: "4,800+", l: "Patients & caregivers" },
  { v: "6", l: "Care categories" },
  { v: "4.9/5", l: "Demo-user rating" },
];

const PROBLEMS = [
  { icon: FolderX, t: "Scattered records", d: "Reports, scans, and prescriptions spread across email, phone, and paper." },
  { icon: CalendarX2, t: "Missed care", d: "Follow-ups and doses slip when nothing keeps track of them." },
  { icon: FileQuestion, t: "No context", d: "Lab numbers arrive without a plain-language explanation." },
];

const FEATURES = [
  { icon: FileText, t: "Records", d: "A searchable library of every document, with preview and metadata." },
  { icon: Pill, t: "Medications", d: "Prescriptions, schedules, reminders, and adherence in one place." },
  { icon: FlaskConical, t: "Lab reports", d: "Results with reference ranges — source data kept separate from AI notes." },
  { icon: Siren, t: "Emergency card", d: "Blood group, allergies, and contacts, ready on any phone." },
];

const STEPS = [
  { n: "01", t: "Build your profile", d: "Blood group, allergies, conditions, and contacts." },
  { n: "02", t: "Add your records", d: "Drop in documents, prescriptions, and lab reports." },
  { n: "03", t: "Stay organized", d: "Track medications and visits — and ask the AI anything." },
];

const FAQS = [
  { q: "Does SwasthoLink replace my doctor?", a: "No. It helps you organize records and understand general information. It never diagnoses or replaces professional medical advice." },
  { q: "Is my data private?", a: "Yes. You control what is stored and shared, and can export or delete it at any time. This demo uses fictional data stored in your browser." },
  { q: "Can I use it on my phone?", a: "Yes. Every screen — including the emergency card — is designed mobile-first." },
  { q: "Is this a real medical service?", a: "No. This is a hackathon demonstration with fictional data, not a medical device." },
];

export default function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b bg-card">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">
          <Badge variant="secondary" className="border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <ShieldCheck /> Private by design · Demo data
          </Badge>

          <h1 className="font-display mt-6 text-[clamp(2.25rem,6vw,3.75rem)] leading-[1.05] font-extrabold tracking-tight">
            Your health, <span className="text-primary">connected.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Records, prescriptions, lab reports, medications, and appointments in
            one calm place — with AI that helps you understand, never diagnose.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/register" className={cn(buttonVariants({ variant: "default", size: "lg" }))}>
              Create free account <ArrowRight data-icon="inline-end" />
            </Link>
            <Link href="/dashboard" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
              Explore the demo
            </Link>
          </div>

          <p className="mt-5 text-xs text-muted-foreground">No card required · Set up in minutes</p>
        </div>
      </section>

      {/* Social proof */}
      <section className="border-b bg-muted/50">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-y-8 px-6 py-10 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.l} className="text-center">
              <p className="font-display text-2xl font-extrabold text-primary">{s.v}</p>
              <p className="mt-1 text-xs text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Problem */}
      <section id="problem" className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="font-display max-w-xl text-2xl font-extrabold sm:text-3xl">
          Health information is still scattered
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {PROBLEMS.map((p) => (
            <div key={p.t}>
              <p.icon className="size-5 text-destructive" />
              <h3 className="mt-3 text-sm font-semibold">{p.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Solution */}
      <section id="solution" className="border-y bg-card">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              One record for all of it
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Organized, searchable, and ready when it matters — on any device.
            </p>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div key={f.t}>
                <Separator className="mb-5" />
                <div className="flex gap-4">
                  <f.icon className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="text-sm font-semibold">{f.t}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{f.d}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div id="ai" className="mt-12 rounded-xl border border-primary/25 bg-primary/5 p-6 sm:p-8">
            <h3 className="font-display text-lg font-extrabold">
              AI that knows its limits
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Ask about your own records in plain language. Every answer cites its
              sources and states clearly that it is information, not a diagnosis.
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {["Source-cited answers", "No diagnosis", "You stay in control"].map((t) => (
                <li key={t} className="flex items-center gap-2 text-sm font-medium text-primary">
                  <Check className="size-4" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
          How it works
        </h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="border-t-2 border-primary pt-4">
              <span className="text-xs font-extrabold tracking-widest text-primary">{s.n}</span>
              <h3 className="mt-2 text-sm font-semibold">{s.t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t bg-muted/50">
        <div className="mx-auto max-w-2xl px-6 py-20">
          <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
            Common questions
          </h2>
          <div className="mt-8">
            <FaqSection items={FAQS} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
            Ready to connect your health?
          </h2>
          <p className="mt-3 text-sm leading-relaxed opacity-80">
            Explore the full platform with pre-loaded demo data.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/register" className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}>
              Get started free <ArrowRight data-icon="inline-end" />
            </Link>
            <Link
              href="/login"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground")}
            >
              Sign in
            </Link>
          </div>
          <p className="mt-6 text-xs opacity-60">
            Demonstration experience with fictional data. Not for clinical use.
          </p>
        </div>
      </section>
    </div>
  );
}
