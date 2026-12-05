"use client";

import { useEffect, useMemo, useState } from "react";
import { Pill, Plus, Trash2, Clock, CheckCircle2 } from "lucide-react";
import { addMedication, deleteMedication, getMedications, patchMedication } from "@/lib/api";
import type { Medication } from "@/types";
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
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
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
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
  Progress,
  ProgressLabel,
  ProgressValue,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  Textarea,
  ToggleGroup,
  ToggleGroupItem,
  toast,
} from "@/components/ui";

const EMPTY_FORM = {
  name: "",
  dosage: "",
  frequency: "",
  schedule: "",
  startDate: "",
  endDate: "",
  status: "Active",
  notes: "",
};

export default function MedicationsPage() {
  const [items, setItems] = useState<Medication[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState<Medication | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Medication | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  async function load() {
    try {
      const list = (await getMedications()) as Medication[];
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

  const filtered = useMemo(
    () => items.filter((m) => filter === "All" || m.status === filter),
    [items, filter],
  );
  const avgAdherence = items.length
    ? Math.round(items.reduce((s, m) => s + (m.adherence || 0), 0) / items.length)
    : 0;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.dosage.trim() || !form.frequency.trim()) {
      setError("Name, dosage and frequency are required.");
      return;
    }
    const schedule = form.schedule.split(",").map((s) => s.trim()).filter(Boolean);
    try {
      await addMedication({
        ...form,
        schedule,
        startDate: form.startDate || null,
        endDate: form.endDate || null,
        adherence: 90,
      });
      setOpen(false);
      setForm(EMPTY_FORM);
      toast.add({ title: "Medication added", type: "success" });
      load();
    } catch {
      setError("Could not save the medication. Please try again.");
    }
  }

  async function markTaken(m: Medication) {
    await patchMedication(m.id, { adherence: Math.min(100, (m.adherence || 0) + 5) });
    toast.add({ title: `${m.name} marked as taken`, type: "success" });
    load();
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    await deleteMedication(pendingDelete.id);
    setPendingDelete(null);
    toast.add({ title: "Medication removed", type: "success" });
    load();
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Medications"
        description="Dosage, frequency, schedule, reminders, and adherence."
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus data-icon="inline-start" /> Add medication
          </Button>
        }
      />

      <div className="mb-4 grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Active medications
            </CardTitle>
            <p className="text-2xl font-bold">{items.filter((m) => m.status === "Active").length}</p>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Average adherence
            </CardTitle>
            <p className="text-2xl font-bold">{avgAdherence}%</p>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Doses today
            </CardTitle>
            <p className="text-2xl font-bold">
              {items.reduce((s, m) => s + (m.schedule?.length || 0), 0)}
            </p>
          </CardHeader>
        </Card>
      </div>

      <ToggleGroup
        variant="outline"
        value={[filter]}
        onValueChange={(vals) => {
          const v = vals[0];
          if (typeof v === "string") setFilter(v);
        }}
        aria-label="Filter by status"
        className="mb-4 flex-wrap"
      >
        {["All", "Active", "Paused", "Completed"].map((s) => (
          <ToggleGroupItem key={s} value={s} aria-label={s} className="ripple">
            {s}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2].map((i) => (
            <Skeleton key={i} className="h-52" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Pill />
            </EmptyMedia>
            <EmptyTitle>
              {items.length === 0 ? "No medications tracked" : "No medications in this filter"}
            </EmptyTitle>
            <EmptyDescription>
              {items.length === 0
                ? "Add your current medications to get reminders and track adherence."
                : "Try a different filter."}
            </EmptyDescription>
          </EmptyHeader>
          {items.length === 0 && (
            <EmptyContent>
              <Button onClick={() => setOpen(true)}>
                <Plus data-icon="inline-start" /> Add medication
              </Button>
            </EmptyContent>
          )}
        </Empty>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((m) => (
            <Card key={m.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
                      <Pill className="size-5" />
                    </span>
                    <div>
                      <CardTitle className="text-base">{m.name}</CardTitle>
                      <CardDescription>
                        {m.dosage} · {m.frequency}
                      </CardDescription>
                    </div>
                  </div>
                  <StatusBadge tone={m.status === "Active" ? "success" : "neutral"}>
                    {m.status || "Active"}
                  </StatusBadge>
                </div>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {(m.schedule || []).map((s, i) => (
                    <Badge key={i} variant="secondary" className="gap-1 font-medium">
                      <Clock className="size-3" />
                      {s}
                    </Badge>
                  ))}
                  {(m.schedule || []).length === 0 && (
                    <span className="text-xs text-muted-foreground">No daily schedule set</span>
                  )}
                </div>
                <Progress
                  value={m.adherence}
                  aria-label={`${m.name} adherence`}
                  className={m.adherence < 80 ? "[&_[data-slot=progress-indicator]]:bg-warning" : ""}
                >
                  <ProgressLabel>Adherence</ProgressLabel>
                  <ProgressValue />
                </Progress>
              </CardContent>
              <CardFooter className="gap-2">
                <Button variant="outline" className="flex-1" onClick={() => setDetail(m)}>
                  Details
                </Button>
                <Button variant="secondary" onClick={() => markTaken(m)}>
                  <CheckCircle2 data-icon="inline-start" /> Mark taken
                </Button>
                <Button variant="ghost" size="icon" aria-label="Delete medication" onClick={() => setPendingDelete(m)} className="text-destructive hover:text-destructive">
                  <Trash2 />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Add medication</DialogTitle>
            <DialogDescription>Track dosage, schedule, and adherence.</DialogDescription>
          </DialogHeader>
          <form onSubmit={submit}>
            <FieldGroup className="gap-4">
              <Field data-invalid={!!error}>
                <FieldLabel htmlFor="med-name">Medication name</FieldLabel>
                <Input
                  id="med-name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Metformin"
                  aria-invalid={!!error}
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="med-dosage">Dosage</FieldLabel>
                  <Input
                    id="med-dosage"
                    value={form.dosage}
                    onChange={(e) => setForm({ ...form, dosage: e.target.value })}
                    placeholder="e.g. 500mg"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="med-freq">Frequency</FieldLabel>
                  <Input
                    id="med-freq"
                    value={form.frequency}
                    onChange={(e) => setForm({ ...form, frequency: e.target.value })}
                    placeholder="e.g. Twice daily"
                  />
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="med-schedule">Daily schedule</FieldLabel>
                <Input
                  id="med-schedule"
                  value={form.schedule}
                  onChange={(e) => setForm({ ...form, schedule: e.target.value })}
                  placeholder="08:00, 20:00"
                />
                <FieldDescription>Comma-separated times for reminders.</FieldDescription>
              </Field>
              <div className="grid gap-4 sm:grid-cols-3">
                <Field>
                  <FieldLabel htmlFor="med-start">Start date</FieldLabel>
                  <Input id="med-start" type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
                </Field>
                <Field>
                  <FieldLabel htmlFor="med-end">End date</FieldLabel>
                  <Input id="med-end" type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
                </Field>
                <Field>
                  <FieldLabel htmlFor="med-status">Status</FieldLabel>
                  <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v ?? "Active" })}>
                    <SelectTrigger id="med-status" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {["Active", "Paused", "Completed"].map((s) => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="med-notes">Notes</FieldLabel>
                <Textarea
                  id="med-notes"
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="e.g. Take with food"
                />
              </Field>
              {error && <FieldError>{error}</FieldError>}
            </FieldGroup>
            <DialogFooter className="mt-6">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Save medication</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!detail} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{detail?.name}</DialogTitle>
            <DialogDescription>
              {detail?.dosage} · {detail?.frequency}
            </DialogDescription>
          </DialogHeader>
          {detail && (
            <div className="flex flex-col gap-4 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-muted/60 p-3.5">
                  <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">Schedule</p>
                  <p className="mt-1 font-semibold">{(detail.schedule || []).join(", ") || "—"}</p>
                </div>
                <div className="rounded-lg bg-muted/60 p-3.5">
                  <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">Adherence</p>
                  <p className="mt-1 font-semibold">{detail.adherence}%</p>
                </div>
              </div>
              <Progress value={detail.adherence} aria-label={`${detail.name} adherence`}>
                <ProgressLabel>Adherence</ProgressLabel>
                <ProgressValue />
              </Progress>
              {detail.notes && (
                <p className="rounded-lg border border-warning/30 bg-warning/10 p-4">
                  <strong>Notes:</strong> {detail.notes}
                </p>
              )}
              <p className="text-xs text-muted-foreground">
                Never change dosage or stop medication without consulting your doctor.
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!pendingDelete} onOpenChange={(o) => !o && setPendingDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove this medication?</AlertDialogTitle>
            <AlertDialogDescription>
              {pendingDelete?.name} ({pendingDelete?.dosage}) will be removed from tracking. This
              action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={confirmDelete}>
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
