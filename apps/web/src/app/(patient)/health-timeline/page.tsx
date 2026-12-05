"use client";

import { useEffect, useMemo, useState } from "react";
import { History, Plus, Trash2, Stethoscope, Pill, FlaskConical, CalendarDays, FileText, Activity } from "lucide-react";
import { addTimelineEvent, deleteTimelineEvent, getTimeline } from "@/lib/api";
import type { TimelineEvent } from "@/types";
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

const TYPE_ICON: Record<string, React.ReactNode> = {
  Consultation: <Stethoscope className="size-4" />,
  Prescription: <Pill className="size-4" />,
  "Lab Report": <FlaskConical className="size-4" />,
  Appointment: <CalendarDays className="size-4" />,
  Record: <FileText className="size-4" />,
  Diagnosis: <Activity className="size-4" />,
};
const TYPES = ["Consultation", "Prescription", "Lab Report", "Appointment", "Record", "Diagnosis", "Other"];

const EMPTY_FORM = {
  type: "Consultation",
  title: "",
  description: "",
  date: new Date().toISOString().slice(0, 10),
  category: "",
};

export default function HealthTimelinePage() {
  const [items, setItems] = useState<TimelineEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<TimelineEvent | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  async function load() {
    try {
      const list = (await getTimeline()) as TimelineEvent[];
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

  const filtered = useMemo(() => {
    const list = filter === "All" ? items : items.filter((e) => e.type === filter);
    return [...list].sort((a, b) => b.date.localeCompare(a.date));
  }, [items, filter]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.title.trim() || !form.date) {
      setError("Title and date are required.");
      return;
    }
    try {
      await addTimelineEvent(form);
      setOpen(false);
      setForm(EMPTY_FORM);
      toast.add({ title: "Event added to timeline", type: "success" });
      load();
    } catch {
      setError("Could not save the event. Please try again.");
    }
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    await deleteTimelineEvent(pendingDelete.id);
    setPendingDelete(null);
    toast.add({ title: "Event deleted", type: "success" });
    load();
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Health Timeline"
        description="Your health story in chronological order."
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus data-icon="inline-start" /> Add event
          </Button>
        }
      />

      <ToggleGroup
        variant="outline"
        value={[filter]}
        onValueChange={(vals) => {
          const v = vals[0];
          if (typeof v === "string") setFilter(v);
        }}
        aria-label="Filter by event type"
        className="mb-6 flex-wrap"
      >
        {["All", ...TYPES].map((t) => (
          <ToggleGroupItem key={t} value={t} aria-label={t} className="ripple">
            {t}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      {loading ? (
        <div className="flex flex-col gap-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <History />
            </EmptyMedia>
            <EmptyTitle>No timeline events</EmptyTitle>
            <EmptyDescription>
              Your consultations, prescriptions, reports, and diagnoses will appear here in order.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button onClick={() => setOpen(true)}>
              <Plus data-icon="inline-start" /> Add event
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <Card>
          <CardContent>
            <div className="relative">
              <span className="absolute top-2 bottom-2 left-[19px] w-px bg-border" aria-hidden />
              <ul className="flex flex-col gap-6">
                {filtered.map((e) => (
                  <li key={e.id} className="relative flex gap-4">
                    <span className="z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-primary ring-4 ring-card">
                      {TYPE_ICON[e.type] || <Activity className="size-4" />}
                    </span>
                    <div className="min-w-0 flex-1 rounded-lg border bg-card p-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold">{e.title}</p>
                        <StatusBadge tone="info">{e.type}</StatusBadge>
                        <span className="ml-auto text-xs text-muted-foreground">{e.date}</span>
                      </div>
                      {e.description && (
                        <p className="mt-1.5 text-sm text-muted-foreground">{e.description}</p>
                      )}
                      {e.category && <p className="mt-1 text-xs text-muted-foreground">{e.category}</p>}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label="Delete event"
                      onClick={() => setPendingDelete(e)}
                      className="self-start text-destructive hover:text-destructive"
                    >
                      <Trash2 />
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Add timeline event</DialogTitle>
            <DialogDescription>Record a moment in your health story.</DialogDescription>
          </DialogHeader>
          <form onSubmit={submit}>
            <FieldGroup className="gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="tl-type">Event type</FieldLabel>
                  <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v ?? "Consultation" })}>
                    <SelectTrigger id="tl-type" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {TYPES.map((t) => (
                          <SelectItem key={t} value={t}>{t}</SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="tl-date">Date</FieldLabel>
                  <Input id="tl-date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </Field>
              </div>
              <Field data-invalid={!!error}>
                <FieldLabel htmlFor="tl-title">Title</FieldLabel>
                <Input
                  id="tl-title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Diabetes diagnosis confirmed"
                  aria-invalid={!!error}
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="tl-category">Category</FieldLabel>
                <Input
                  id="tl-category"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  placeholder="e.g. Endocrinology"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="tl-desc">Description</FieldLabel>
                <Textarea
                  id="tl-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </Field>
              {error && <FieldError>{error}</FieldError>}
            </FieldGroup>
            <DialogFooter className="mt-6">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Add event</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!pendingDelete} onOpenChange={(o) => !o && setPendingDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this event?</AlertDialogTitle>
            <AlertDialogDescription>
              “{pendingDelete?.title}” will be permanently removed from your timeline. This action
              cannot be undone.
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
