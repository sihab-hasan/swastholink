"use client";

import { useMemo, useState } from "react";
import { Check, PhoneCall } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button, Card, CardContent } from "@/components/ui";
import { DEMO_HOSPITAL_QUEUE, type DemoQueueEntry, type QueueStatus } from "@/data/clinic-demo";

const FILTERS = ["All", "Waiting", "Called", "With clinician", "Complete"] as const;
type QueueFilter = (typeof FILTERS)[number];

function nextStatus(status: QueueStatus): QueueStatus | null {
  if (status === "Waiting") return "Called";
  if (status === "Called") return "With clinician";
  if (status === "With clinician") return "Complete";
  return null;
}

function actionLabel(status: QueueStatus) {
  if (status === "Waiting") return "Call patient";
  if (status === "Called") return "Start visit";
  if (status === "With clinician") return "Complete visit";
  return "Visit complete";
}

function statusClass(status: QueueStatus) {
  if (status === "Complete") return "border-success/25 bg-success/5 text-success";
  if (status === "With clinician") return "border-primary/25 bg-primary/10 text-primary";
  if (status === "Called") return "border-warning/30 bg-warning/10 text-foreground";
  return "border-border bg-muted text-muted-foreground";
}

export default function HospitalAppointmentsPage() {
  const [appointments, setAppointments] = useState(DEMO_HOSPITAL_QUEUE);
  const [filter, setFilter] = useState<QueueFilter>("All");
  const [notice, setNotice] = useState("");

  const filteredAppointments = useMemo(
    () => appointments.filter((appointment) => filter === "All" || appointment.status === filter),
    [appointments, filter],
  );

  function advanceAppointment(appointment: DemoQueueEntry) {
    const updatedStatus = nextStatus(appointment.status);
    if (!updatedStatus) return;

    setAppointments((current) =>
      current.map((entry) =>
        entry.token === appointment.token ? { ...entry, status: updatedStatus } : entry,
      ),
    );
    setNotice(`${appointment.token} · ${appointment.patient} moved to “${updatedStatus}” in this demo.`);
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Appointments & queue"
        description="Review check-ins and move sample patients through the clinic queue."
      />

      <div role="note" className="mb-5 rounded-lg border border-warning/30 bg-warning/10 px-4 py-3 text-sm">
        Demo workflow only. Status changes are held in page state and do not send calls, messages or appointment confirmations.
      </div>

      {notice && (
        <p role="status" className="mb-4 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-primary">
          {notice}
        </p>
      )}

      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filter appointments by queue status">
        {FILTERS.map((status) => (
          <Button
            key={status}
            type="button"
            size="sm"
            variant={filter === status ? "default" : "outline"}
            aria-pressed={filter === status}
            onClick={() => setFilter(status)}
          >
            {status}
          </Button>
        ))}
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          {filteredAppointments.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-muted/70 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                  <tr>
                    <th scope="col" className="px-5 py-3">Token / patient</th>
                    <th scope="col" className="px-4 py-3">Visit reason</th>
                    <th scope="col" className="px-4 py-3">Clinician</th>
                    <th scope="col" className="px-4 py-3">Check-in</th>
                    <th scope="col" className="px-4 py-3">Status</th>
                    <th scope="col" className="px-4 py-3"><span className="sr-only">Queue action</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredAppointments.map((appointment) => {
                    const isComplete = appointment.status === "Complete";
                    const next = nextStatus(appointment.status);
                    return (
                      <tr key={appointment.token}>
                        <td className="px-5 py-3.5">
                          <span className="block text-xs font-semibold">{appointment.patient}</span>
                          <span className="mt-0.5 block text-[11px] text-muted-foreground">{appointment.token}</span>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-muted-foreground">{appointment.reason}</td>
                        <td className="px-4 py-3.5">
                          <span className="block text-xs font-medium">{appointment.clinician}</span>
                          <span className="mt-0.5 block text-[11px] text-muted-foreground">{appointment.department}</span>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-muted-foreground">{appointment.checkIn}</td>
                        <td className="px-4 py-3.5">
                          <span className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-medium ${statusClass(appointment.status)}`}>
                            {appointment.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <Button
                            type="button"
                            size="xs"
                            variant={isComplete ? "ghost" : "outline"}
                            disabled={!next}
                            onClick={() => advanceAppointment(appointment)}
                          >
                            {isComplete ? <Check data-icon="inline-start" /> : <PhoneCall data-icon="inline-start" />}
                            {actionLabel(appointment.status)}
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-10 text-center">
              <p className="text-sm font-medium">No appointments in this status.</p>
              <p className="mt-1 text-xs text-muted-foreground">Choose another filter to see the sample queue.</p>
            </div>
          )}
        </CardContent>
      </Card>

      <p className="mt-4 text-xs text-muted-foreground">
        Queue entries are fictional. This page does not notify patients or update a real hospital system.
      </p>
    </div>
  );
}
