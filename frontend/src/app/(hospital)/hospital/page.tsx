"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  UsersRound,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button, Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import { DEMO_CLINICIANS, DEMO_HOSPITAL_QUEUE } from "@/data/clinic-demo";

function statusClass(status: string) {
  if (status === "Complete") return "border-success/25 bg-success/5 text-success";
  if (status === "With clinician") return "border-primary/25 bg-primary/10 text-primary";
  if (status === "Called") return "border-warning/30 bg-warning/10 text-foreground";
  return "border-border bg-muted text-muted-foreground";
}

export default function HospitalDashboardPage() {
  const [queue, setQueue] = useState(DEMO_HOSPITAL_QUEUE);
  const [notice, setNotice] = useState("");

  const waitingCount = queue.filter((entry) => entry.status === "Waiting").length;
  const calledCount = queue.filter((entry) => entry.status === "Called").length;
  const inConsultationCount = queue.filter((entry) => entry.status === "With clinician").length;
  const nextPatient = queue.find((entry) => entry.status === "Waiting");
  const availableClinicians = DEMO_CLINICIANS.filter((clinician) => clinician.available).length;

  function callNextPatient() {
    if (!nextPatient) {
      setNotice("There are no waiting patients in this sample queue.");
      return;
    }

    setQueue((current) =>
      current.map((entry) =>
        entry.token === nextPatient.token ? { ...entry, status: "Called" } : entry,
      ),
    );
    setNotice(`${nextPatient.token} · ${nextPatient.patient} marked as called in this demo.`);
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Clinic overview"
        description="A front-desk view of today’s sample appointments and clinician availability."
        actions={
          <Link href="/hospital/appointments" className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/85">
            Open appointment queue <ArrowRight className="size-4" />
          </Link>
        }
      />

      <div role="note" className="mb-5 rounded-lg border border-warning/30 bg-warning/10 px-4 py-3 text-sm">
        Sample data only. Queue actions on this page change local demo state; no patients are contacted.
      </div>

      {notice && (
        <p role="status" className="mb-5 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-primary">
          {notice}
        </p>
      )}

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Queue summary">
        <SummaryCard label="Appointments in view" value={String(queue.length)} detail="Sample schedule" icon={<CalendarDays />} />
        <SummaryCard label="Waiting" value={String(waitingCount)} detail="Ready for the next clinician" icon={<UsersRound />} />
        <SummaryCard label="Called" value={String(calledCount)} detail="Patient has been called" icon={<Clock3 />} />
        <SummaryCard label="Clinicians available" value={`${availableClinicians} of ${DEMO_CLINICIANS.length}`} detail={`${inConsultationCount} consultation in progress`} icon={<Check />} />
      </section>

      <div className="mt-5 grid items-start gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(18rem,0.75fr)]">
        <Card className="overflow-hidden">
          <CardHeader className="flex-row items-center justify-between gap-3">
            <div>
              <CardTitle>Today&apos;s queue</CardTitle>
              <p className="mt-1 text-xs text-muted-foreground">Sample check-ins · 09:00–10:00</p>
            </div>
            <Button type="button" size="sm" onClick={callNextPatient} disabled={!nextPatient}>
              Call next
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[690px] text-left text-sm">
                <thead className="bg-muted/70 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                  <tr>
                    <th scope="col" className="px-5 py-3">Token / patient</th>
                    <th scope="col" className="px-4 py-3">Clinician</th>
                    <th scope="col" className="px-4 py-3">Check-in</th>
                    <th scope="col" className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {queue.slice(0, 5).map((entry) => (
                    <tr key={entry.token}>
                      <td className="px-5 py-3.5">
                        <strong className="block text-xs font-semibold">{entry.patient}</strong>
                        <span className="mt-0.5 block text-[11px] text-muted-foreground">{entry.token} · {entry.reason}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="block text-xs font-medium">{entry.clinician}</span>
                        <span className="mt-0.5 block text-[11px] text-muted-foreground">{entry.department}</span>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-muted-foreground">{entry.checkIn}</td>
                      <td className="px-4 py-3.5">
                        <span className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-medium ${statusClass(entry.status)}`}>
                          {entry.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t px-5 py-3">
              <Link href="/hospital/appointments" className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
                See all appointments <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Clinicians on the floor</CardTitle>
            <p className="mt-1 text-xs text-muted-foreground">Availability in the sample roster</p>
          </CardHeader>
          <CardContent className="pt-0">
            <ul className="divide-y">
              {DEMO_CLINICIANS.slice(0, 4).map((clinician) => (
                <li key={clinician.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{clinician.name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{clinician.specialty}</p>
                  </div>
                  <span className={`shrink-0 text-[11px] font-medium ${clinician.available ? "text-success" : "text-muted-foreground"}`}>
                    {clinician.available ? "Available" : "Off today"}
                  </span>
                </li>
              ))}
            </ul>
            <Link href="/hospital/clinicians" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
              Manage clinician roster <ArrowRight className="size-3.5" />
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function SummaryCard({
  label,
  value,
  detail,
  icon,
}: {
  label: string;
  value: string;
  detail: string;
  icon: React.ReactNode;
}) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>
          </div>
          <span className="mt-1 text-primary [&_svg]:size-4">{icon}</span>
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">{detail}</p>
      </CardContent>
    </Card>
  );
}
