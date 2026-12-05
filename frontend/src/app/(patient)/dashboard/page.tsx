"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays, FileText, Pill, Sparkles, Droplets, Activity, Weight,
  ArrowRight, ChevronRight, Clock, HeartPulse, Siren,
} from "lucide-react";
import { getDashboard } from "@/lib/api";
import type { Appointment, MedicalRecord, Medication, TimelineEvent } from "@/types";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import {
  cn,
  Button,
  buttonVariants,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
  Progress,
  Separator,
  Skeleton,
} from "@/components/ui";

type Dash = Awaited<ReturnType<typeof getDashboard>>;

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

function StatCard({
  label,
  value,
  sub,
  icon,
}: {
  label: string;
  value: string;
  sub: string;
  icon: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          {label}
        </CardTitle>
        <CardAction>
          <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-primary">
            {icon}
          </span>
        </CardAction>
        <p className="text-2xl font-bold tracking-tight">{value}</p>
        <CardDescription>{sub}</CardDescription>
      </CardHeader>
    </Card>
  );
}

export default function DashboardPage() {
  const [data, setData] = useState<Dash | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard()
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-64" />
      </div>
    );
  }

  const firstName = data.user.name.split(" ")[0];
  const profile = data.profile as {
    bloodGroup: string | null;
    heightCm: number | null;
    weightKg: number | null;
    allergies: string[];
    conditions: string[];
  };
  const bmi =
    profile?.heightCm && profile?.weightKg
      ? (profile.weightKg / Math.pow(profile.heightCm / 100, 2)).toFixed(1)
      : null;
  const records = data.recentRecords as MedicalRecord[];
  const appointments = data.upcomingAppointments as Appointment[];
  const medications = data.medications as Medication[];
  const timeline = data.timeline as TimelineEvent[];

  return (
    <div className="animate-fade-up">
      <PageHeader
        title={`${greeting()}, ${firstName}`}
        description={
          data.counts.upcoming > 0
            ? `Here is your health at a glance. You have ${data.counts.upcoming} upcoming appointment${data.counts.upcoming > 1 ? "s" : ""}.`
            : "Here is your health at a glance. No upcoming appointments."
        }
        actions={
          <Link href="/ai-assistant" className={cn(buttonVariants({ variant: "default" }))}>
            <Sparkles data-icon="inline-start" /> Ask AI Assistant
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Blood group" value={profile?.bloodGroup || "—"} sub="Emergency-ready" icon={<Droplets className="size-5" />} />
        <StatCard label="Active medications" value={String(data.counts.medications)} sub="Across all prescriptions" icon={<Pill className="size-5" />} />
        <StatCard label="Medical records" value={String(data.counts.records)} sub="Documents on file" icon={<FileText className="size-5" />} />
        <StatCard
          label="BMI"
          value={bmi || "—"}
          sub={profile?.weightKg ? `${profile.weightKg} kg · ${profile.heightCm} cm` : "Add height & weight"}
          icon={<Weight className="size-5" />}
        />
      </div>

      <section
        aria-label="Explore patient and hospital tools"
        className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]"
      >
        <Card className="border-primary/20 bg-primary text-primary-foreground">
          <CardHeader>
            <p className="text-xs font-bold tracking-widest uppercase opacity-80">For patients</p>
            <CardTitle className="text-xl">Looking for a clinician?</CardTitle>
            <CardDescription className="max-w-lg text-primary-foreground/80">
              Preview a specialty suggestion and browse sample clinicians by hospital and area.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Link
              href="/find-doctor"
              className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
            >
              Find a doctor <ArrowRight data-icon="inline-end" />
            </Link>
          </CardFooter>
        </Card>

        <Card className="border-border bg-muted/40">
          <CardHeader>
            <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
              For hospital teams · demo
            </p>
            <CardTitle className="text-xl">Hospital workspace</CardTitle>
            <CardDescription>
              Review a sample appointment queue and clinician roster.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Link
              href="/hospital"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
            >
              Open hospital portal <ArrowRight data-icon="inline-end" />
            </Link>
          </CardFooter>
        </Card>
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="border-primary/20 bg-primary text-primary-foreground lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase opacity-80">
              <Sparkles className="size-4" /> AI Assistant
            </CardTitle>
            <CardAction>
              <Link
                href="/ai-assistant"
                className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
              >
                Start chatting <ArrowRight data-icon="inline-end" />
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-bold tracking-tight">Ask about your health records</p>
            <p className="mt-1 max-w-md text-sm opacity-80">
              Summarize medications, explain lab reports, or prepare for your next
              appointment — with sources and safety boundaries.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Summarize my medications", "Explain my recent labs", "What to bring to my appointment?"].map((q) => (
                <span key={q} className="rounded-full bg-primary-foreground/15 px-3 py-1.5 text-xs font-medium">
                  {q}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-destructive/25 bg-destructive/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xs font-bold tracking-widest text-destructive uppercase">
              <Siren className="size-4" /> Emergency
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-bold">Emergency information</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Blood group {profile?.bloodGroup || "—"} · {(profile?.allergies || []).length} allergies ·{" "}
              {(profile?.conditions || []).length} conditions
            </p>
          </CardContent>
          <CardFooter>
            <Link
              href="/emergency"
              className="inline-flex items-center gap-1 text-sm font-semibold text-destructive hover:underline"
            >
              View emergency card <ChevronRight className="size-4" />
            </Link>
          </CardFooter>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <CalendarDays className="size-5 text-primary" /> Upcoming appointments
            </CardTitle>
            <CardAction>
              <Link href="/appointments" className={cn(buttonVariants({ variant: "link", size: "sm" }), "h-auto px-0")}>
                View all
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent>
            {appointments.length === 0 ? (
              <div className="py-6 text-center">
                <p className="text-sm text-muted-foreground">No upcoming appointments.</p>
                <Link href="/appointments" className={cn(buttonVariants({ variant: "default", size: "sm" }), "mt-3")}>
                  Book an appointment
                </Link>
              </div>
            ) : (
              <ItemGroup>
                {appointments.slice(0, 3).map((a) => (
                  <Item key={a.id} variant="outline" size="sm">
                    <ItemMedia>
                      <span className="flex size-12 flex-col items-center justify-center rounded-lg bg-accent text-primary">
                        <span className="text-[10px] font-bold uppercase">
                          {new Date(a.date).toLocaleDateString("en", { month: "short" })}
                        </span>
                        <span className="text-base leading-none font-extrabold">
                          {new Date(a.date).getDate()}
                        </span>
                      </span>
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>{a.provider}</ItemTitle>
                      <ItemDescription>
                        {a.specialty} · {a.time} · {a.location || "—"}
                      </ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <StatusBadge tone="success">Upcoming</StatusBadge>
                    </ItemActions>
                  </Item>
                ))}
              </ItemGroup>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Clock className="size-5 text-primary" /> Today&apos;s medications
            </CardTitle>
            <CardAction>
              <Link href="/medications" className={cn(buttonVariants({ variant: "link", size: "sm" }), "h-auto px-0")}>
                View all
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent>
            {medications.length === 0 ? (
              <div className="py-6 text-center">
                <p className="text-sm text-muted-foreground">No medications tracked yet.</p>
                <Link href="/medications" className={cn(buttonVariants({ variant: "default", size: "sm" }), "mt-3")}>
                  Add medication
                </Link>
              </div>
            ) : (
              <ItemGroup>
                {medications.slice(0, 4).map((m) => (
                  <Item key={m.id} variant="outline" size="sm">
                    <ItemMedia variant="icon">
                      <Pill />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>
                        {m.name} <span className="font-normal text-muted-foreground">{m.dosage}</span>
                      </ItemTitle>
                      <ItemDescription>
                        {m.frequency} · {(m.schedule || []).join(", ") || "No schedule set"}
                      </ItemDescription>
                      <Progress value={m.adherence} aria-label={`${m.name} adherence`} className="mt-2" />
                    </ItemContent>
                    <ItemActions>
                      <StatusBadge tone={m.adherence >= 80 ? "success" : "warning"}>
                        {m.adherence}%
                      </StatusBadge>
                    </ItemActions>
                  </Item>
                ))}
              </ItemGroup>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <FileText className="size-5 text-primary" /> Recent records
            </CardTitle>
            <CardAction>
              <Link href="/medical-records" className={cn(buttonVariants({ variant: "link", size: "sm" }), "h-auto px-0")}>
                View all
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent>
            {records.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No records yet.{" "}
                <Link href="/medical-records" className="font-semibold text-primary hover:underline">
                  Add your first record
                </Link>
              </p>
            ) : (
              <ItemGroup>
                {records.map((r) => (
                  <Item key={r.id} size="sm">
                    <ItemMedia variant="icon">
                      <FileText />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>{r.title}</ItemTitle>
                      <ItemDescription>
                        {r.category} · {r.date}
                      </ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <StatusBadge tone="info">{r.category}</StatusBadge>
                    </ItemActions>
                  </Item>
                ))}
              </ItemGroup>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Activity className="size-5 text-primary" /> Recent health activity
            </CardTitle>
            <CardAction>
              <Link href="/health-timeline" className={cn(buttonVariants({ variant: "link", size: "sm" }), "h-auto px-0")}>
                Full timeline
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent>
            {timeline.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">No activity yet.</p>
            ) : (
              <ul className="flex flex-col">
                {timeline.map((t, i) => (
                  <li key={t.id} className="relative flex gap-4 pb-5 last:pb-0">
                    {i < timeline.length - 1 && (
                      <Separator orientation="vertical" className="absolute top-8 left-[15px] h-[calc(100%-24px)]" />
                    )}
                    <span className="z-10 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                      <HeartPulse className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">{t.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {t.type} · {t.date}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
