"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Plus, Trash2, MapPin, Clock, Video, CheckCircle2, XCircle } from "lucide-react";
import { addAppointment, deleteAppointment, getAppointments, setAppointmentStatus } from "@/lib/api";
import type { Appointment } from "@/types";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  toast,
} from "@/components/ui";

const EMPTY_FORM = {
  provider: "",
  specialty: "",
  date: "",
  time: "10:00",
  location: "",
  type: "In-person",
  reason: "",
};

function statusTone(status: string | null): "success" | "info" | "destructive" {
  if (status === "Upcoming") return "success";
  if (status === "Completed") return "info";
  return "destructive";
}

export default function AppointmentsPage() {
  const [items, setItems] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("upcoming");
  const [open, setOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<Appointment | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  async function load() {
    try {
      const list = (await getAppointments()) as Appointment[];
      setItems(list);
    } catch {
      /* keep previous */
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const upcoming = useMemo(
    () => items.filter((a) => a.status === "Upcoming").sort((a, b) => a.date.localeCompare(b.date)),
    [items],
  );
  const past = useMemo(
    () => items.filter((a) => a.status !== "Upcoming").sort((a, b) => b.date.localeCompare(a.date)),
    [items],
  );

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.provider.trim() || !form.date || !form.time) {
      setError("Provider, date and time are required.");
      return;
    }
    try {
      await addAppointment(form);
      setOpen(false);
      setForm(EMPTY_FORM);
      toast.add({ title: "Appointment booked", type: "success" });
      load();
    } catch {
      setError("Could not book the appointment. Please try again.");
    }
  }

  async function changeStatus(id: string, status: string) {
    await setAppointmentStatus(id, status);
    toast.add({
      title: status === "Completed" ? "Marked as completed" : "Appointment cancelled",
      type: "success",
    });
    load();
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    await deleteAppointment(pendingDelete.id);
    setPendingDelete(null);
    toast.add({ title: "Appointment deleted", type: "success" });
    load();
  }

  function renderList(list: Appointment[], emptyTitle: string, emptyDescription: string, showBook: boolean) {
    if (loading) {
      return (
        <div className="flex flex-col gap-3">
          {[1, 2].map((i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
      );
    }
    if (list.length === 0) {
      return (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <CalendarDays />
            </EmptyMedia>
            <EmptyTitle>{emptyTitle}</EmptyTitle>
            <EmptyDescription>{emptyDescription}</EmptyDescription>
          </EmptyHeader>
          {showBook && (
            <EmptyContent>
              <Button onClick={() => setOpen(true)}>
                <Plus data-icon="inline-start" /> Book appointment
              </Button>
            </EmptyContent>
          )}
        </Empty>
      );
    }
    return (
      <div className="flex flex-col gap-3">
        {list.map((a) => (
          <Card key={a.id}>
            <CardContent>
              <Item>
                <ItemMedia>
                  <span className="flex size-14 flex-col items-center justify-center rounded-xl bg-accent text-primary">
                    <span className="text-[10px] font-bold uppercase">
                      {new Date(a.date).toLocaleDateString("en", { month: "short" })}
                    </span>
                    <span className="text-xl leading-none font-extrabold">
                      {new Date(a.date).getDate()}
                    </span>
                  </span>
                </ItemMedia>
                <ItemContent>
                  <ItemTitle className="text-base">{a.provider}</ItemTitle>
                  <ItemDescription>
                    {a.specialty || "General"} · {a.date} at {a.time}
                  </ItemDescription>
                  <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3.5" /> {a.location || "—"}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      {a.type === "Telehealth" ? <Video className="size-3.5" /> : <Clock className="size-3.5" />}{" "}
                      {a.type || "In-person"}
                    </span>
                  </div>
                  {a.reason && <p className="mt-1 text-xs">Reason: {a.reason}</p>}
                </ItemContent>
                <ItemActions className="flex-wrap">
                  <StatusBadge tone={statusTone(a.status)}>{a.status || "Upcoming"}</StatusBadge>
                  {a.status === "Upcoming" && (
                    <>
                      <Button variant="outline" size="sm" onClick={() => changeStatus(a.id, "Completed")}>
                        <CheckCircle2 data-icon="inline-start" /> Complete
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => changeStatus(a.id, "Cancelled")}>
                        <XCircle data-icon="inline-start" /> Cancel
                      </Button>
                    </>
                  )}
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Delete appointment"
                    onClick={() => setPendingDelete(a)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 />
                  </Button>
                </ItemActions>
              </Item>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Appointments"
        description="Upcoming and past visits with provider details."
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus data-icon="inline-start" /> Book appointment
          </Button>
        }
      />

      <Tabs value={tab} onValueChange={(v) => setTab(String(v))}>
        <TabsList>
          <TabsTrigger value="upcoming" className="ripple">Upcoming ({upcoming.length})</TabsTrigger>
          <TabsTrigger value="past" className="ripple">Past & cancelled ({past.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming" className="mt-5">
          {renderList(upcoming, "No upcoming appointments", "Book your next visit to stay on top of your care.", true)}
        </TabsContent>
        <TabsContent value="past" className="mt-5">
          {renderList(past, "No past appointments", "Your completed and cancelled appointments will appear here.", false)}
        </TabsContent>
      </Tabs>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Book appointment</DialogTitle>
            <DialogDescription>Schedule a visit with your provider.</DialogDescription>
          </DialogHeader>
          <form onSubmit={submit}>
            <FieldGroup className="gap-4">
              <Field data-invalid={!!error}>
                <FieldLabel htmlFor="appt-provider">Provider / doctor</FieldLabel>
                <Input
                  id="appt-provider"
                  value={form.provider}
                  onChange={(e) => setForm({ ...form, provider: e.target.value })}
                  placeholder="e.g. Dr. Farhana Islam"
                  aria-invalid={!!error}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="appt-specialty">Specialty</FieldLabel>
                <Input
                  id="appt-specialty"
                  value={form.specialty}
                  onChange={(e) => setForm({ ...form, specialty: e.target.value })}
                  placeholder="e.g. Internal Medicine"
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="appt-date">Date</FieldLabel>
                  <Input id="appt-date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </Field>
                <Field>
                  <FieldLabel htmlFor="appt-time">Time</FieldLabel>
                  <Input id="appt-time" type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
                </Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="appt-location">Location</FieldLabel>
                  <Input
                    id="appt-location"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g. Evercare Hospital"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="appt-type">Type</FieldLabel>
                  <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v ?? "In-person" })}>
                    <SelectTrigger id="appt-type" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="In-person">In-person</SelectItem>
                        <SelectItem value="Telehealth">Telehealth</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="appt-reason">Reason for visit</FieldLabel>
                <Textarea
                  id="appt-reason"
                  rows={2}
                  value={form.reason}
                  onChange={(e) => setForm({ ...form, reason: e.target.value })}
                  placeholder="e.g. Diabetes follow-up, review HbA1c"
                />
              </Field>
              {error && <FieldError>{error}</FieldError>}
            </FieldGroup>
            <DialogFooter className="mt-6">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Confirm booking</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!pendingDelete} onOpenChange={(o) => !o && setPendingDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this appointment?</AlertDialogTitle>
            <AlertDialogDescription>
              The visit with {pendingDelete?.provider} on {pendingDelete?.date} will be permanently
              removed. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={confirmDelete}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
