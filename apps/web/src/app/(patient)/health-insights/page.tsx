"use client";

import { useEffect, useMemo, useState } from "react";
import { BarChart3, TrendingUp, Info, ShieldCheck, Pill, FlaskConical, CalendarDays, FileText } from "lucide-react";
import { getAppointments, getLabs, getMedications } from "@/lib/api";
import type { Appointment, LabReport, Medication } from "@/types";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import {
  Alert,
  AlertDescription,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Progress,
  ProgressLabel,
  ProgressValue,
  Skeleton,
} from "@/components/ui";

export default function HealthInsightsPage() {
  const [labs, setLabs] = useState<LabReport[]>([]);
  const [meds, setMeds] = useState<Medication[]>([]);
  const [appts, setAppts] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getLabs(), getMedications(), getAppointments()])
      .then(([l, m, a]) => {
        setLabs(l as LabReport[]);
        setMeds(m as Medication[]);
        setAppts(a as Appointment[]);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo(() => {
    const totalResults = labs.reduce((s, l) => s + (l.results?.length || 0), 0);
    const flagged = labs.reduce(
      (s, l) => s + (l.results || []).filter((r) => r.flag !== "Normal").length,
      0,
    );
    const avgAdherence = meds.length
      ? Math.round(meds.reduce((s, m) => s + (m.adherence || 0), 0) / meds.length)
      : 0;
    const completed = appts.filter((a) => a.status === "Completed").length;
    const upcoming = appts.filter((a) => a.status === "Upcoming").length;
    return { totalResults, flagged, avgAdherence, completed, upcoming, labCount: labs.length };
  }, [labs, meds, appts]);

  const monthly = useMemo(() => {
    const map: Record<string, number> = {};
    labs.forEach((l) => {
      const k = l.date.slice(0, 7);
      map[k] = (map[k] || 0) + (l.results?.length || 0);
    });
    return Object.entries(map).sort().slice(-6);
  }, [labs]);
  const maxMonthly = Math.max(1, ...monthly.map(([, v]) => v));

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
        <Skeleton className="h-64" />
      </div>
    );
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Health Insights"
        description="Understandable summaries, trends, and observations — with provenance and limits."
      />

      <Alert className="mb-4 border-primary/25 bg-primary/5">
        <Info />
        <AlertDescription>
          <strong>How to read these insights:</strong> insights are generated from your recorded
          data only. They describe patterns, not diagnoses. Always discuss trends and flagged
          results with your doctor.
        </AlertDescription>
      </Alert>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Lab results tracked", value: String(stats.totalResults), sub: `Across ${stats.labCount} reports`, icon: <FlaskConical className="size-5" /> },
          { label: "Flagged results", value: String(stats.flagged), sub: "Outside reference range", icon: <TrendingUp className="size-5" /> },
          { label: "Avg. adherence", value: `${stats.avgAdherence}%`, sub: `${meds.length} medications`, icon: <Pill className="size-5" /> },
          { label: "Visits completed", value: String(stats.completed), sub: `${stats.upcoming} upcoming`, icon: <CalendarDays className="size-5" /> },
        ].map((s) => (
          <Card key={s.label}>
            <CardHeader>
              <CardTitle className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                {s.label}
              </CardTitle>
              <CardAction>
                <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-primary">
                  {s.icon}
                </span>
              </CardAction>
              <p className="text-2xl font-bold tracking-tight">{s.value}</p>
              <CardDescription>{s.sub}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <BarChart3 className="size-5 text-primary" /> Lab results by month
            </CardTitle>
            <CardDescription>Number of individual test results recorded per month.</CardDescription>
          </CardHeader>
          <CardContent>
            {monthly.length === 0 ? (
              <p className="py-10 text-center text-sm text-muted-foreground">
                No lab data yet. Add a report to see trends.
              </p>
            ) : (
              <div className="mt-2 flex h-44 items-end gap-3">
                {monthly.map(([k, v]) => (
                  <div key={k} className="flex flex-1 flex-col items-center justify-end gap-2 self-stretch">
                    <span className="text-xs font-bold text-primary">{v}</span>
                    <div
                      className="w-full rounded-t-md bg-primary"
                      style={{ height: `${(v / maxMonthly) * 110}px` }}
                    />
                    <span className="text-[11px] text-muted-foreground">{k}</span>
                  </div>
                ))}
              </div>
            )}
            <p className="mt-4 flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <FileText className="size-3.5" /> Source: Lab Reports library · {stats.labCount} reports
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Pill className="size-5 text-primary" /> Medication adherence
            </CardTitle>
            <CardDescription>Self-reported adherence per medication.</CardDescription>
          </CardHeader>
          <CardContent>
            {meds.length === 0 ? (
              <p className="py-10 text-center text-sm text-muted-foreground">
                No medications tracked yet.
              </p>
            ) : (
              <ul className="flex flex-col gap-4">
                {meds.map((m) => (
                  <li key={m.id}>
                    <Progress
                      value={m.adherence}
                      aria-label={`${m.name} adherence`}
                      className={m.adherence < 80 ? "[&_[data-slot=progress-indicator]]:bg-warning" : ""}
                    >
                      <ProgressLabel className="font-semibold">{m.name}</ProgressLabel>
                      <ProgressValue />
                    </Progress>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-4 flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <FileText className="size-3.5" /> Source: Medications list · {meds.length} medications
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldCheck className="size-5 text-primary" /> AI-generated observations
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {[
            {
              title: "Consistent tracking",
              body:
                stats.labCount >= 2
                  ? `You have ${stats.labCount} lab reports on file, which gives a good basis for spotting trends over time. Keep adding reports after each test to maintain continuity.`
                  : "Add at least two lab reports to unlock trend observations. Single reports show a snapshot, not a pattern.",
              source: "Lab Reports library",
            },
            {
              title: "Adherence snapshot",
              body:
                stats.avgAdherence >= 85
                  ? `Your average adherence is ${stats.avgAdherence}%, which suggests a steady routine. Continue marking doses as taken to keep this accurate.`
                  : stats.avgAdherence > 0
                    ? `Your average adherence is ${stats.avgAdherence}%. Consider setting daily schedule reminders in Medications to build consistency.`
                    : "No adherence data yet. Track your medications to see this insight.",
              source: "Medications list",
            },
            {
              title: "Care continuity",
              body:
                stats.completed > 0
                  ? `You've completed ${stats.completed} appointment(s) with ${stats.upcoming} upcoming. Bringing your medication list and recent reports to each visit helps your doctor make informed decisions.`
                  : "No completed appointments recorded yet. Book and complete visits to build your care history.",
              source: "Appointments",
            },
          ].map((o) => (
            <div key={o.title} className="rounded-lg border bg-muted/40 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold">{o.title}</p>
                <StatusBadge tone="info">AI observation</StatusBadge>
                <span className="ml-auto text-[11px] text-muted-foreground">Source: {o.source}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{o.body}</p>
            </div>
          ))}
          <Alert variant="destructive" className="border-warning/40 bg-warning/10 text-foreground [&_svg]:text-warning">
            <Info />
            <AlertDescription>
              <strong>Limitations:</strong> insights are based only on data you&apos;ve entered.
              Missing or outdated data produces incomplete insights. Insights never fabricate
              results and never constitute a diagnosis. Discuss any concerns with your healthcare
              provider.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );
}
