"use client";

import { useEffect, useMemo, useState } from "react";
import { Pill, Plus, Eye, Trash2, Stethoscope, CalendarDays, Search } from "lucide-react";
import { addPrescription, deletePrescription, getPrescriptions } from "@/lib/api";
import type { Prescription } from "@/types";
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
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Textarea,
  toast,
} from "@/components/ui";

const EMPTY_FORM = {
  doctorName: "",
  doctorTitle: "",
  date: new Date().toISOString().slice(0, 10),
  diagnosis: "",
  notes: "",
  status: "Active",
  medsText: "",
};

function statusTone(status: string | null): "success" | "neutral" | "warning" {
  if (status === "Active") return "success";
  if (status === "Expired") return "warning";
  return "neutral";
}

export default function PrescriptionsPage() {
  const [items, setItems] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState<Prescription | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Prescription | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  async function load() {
    try {
      const list = (await getPrescriptions()) as Prescription[];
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
    const q = search.toLowerCase();
    return items.filter(
      (p) =>
        (status === "All" || p.status === status) &&
        (p.doctorName.toLowerCase().includes(q) || (p.diagnosis || "").toLowerCase().includes(q)),
    );
  }, [items, search, status]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.doctorName.trim() || !form.date) {
      setError("Doctor name and date are required.");
      return;
    }
    const medications = form.medsText
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        const parts = line.split("|").map((s) => s.trim());
        return { name: parts[0] || line, dosage: parts[1] || "", frequency: parts[2] || "" };
      });
    try {
      await addPrescription({ ...form, medications });
      setOpen(false);
      setForm(EMPTY_FORM);
      toast.add({ title: "Prescription added", type: "success" });
      load();
    } catch {
      setError("Could not save the prescription. Please try again.");
    }
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    await deletePrescription(pendingDelete.id);
    setPendingDelete(null);
    toast.add({ title: "Prescription deleted", type: "success" });
    load();
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Prescriptions"
        description="Prescribing doctors, diagnoses, and medications — in one place."
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus data-icon="inline-start" /> Add prescription
          </Button>
        }
      />

      <Card className="mb-4">
        <CardContent className="flex flex-col gap-3 md:flex-row">
          <div className="flex-1">
            <InputGroup>
              <InputGroupAddon align="inline-start">
                <Search />
              </InputGroupAddon>
              <InputGroupInput
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by doctor or diagnosis…"
                aria-label="Search prescriptions"
              />
            </InputGroup>
          </div>
          <Select value={status} onValueChange={(v) => setStatus(v ?? "All")}>
            <SelectTrigger className="w-full md:w-44" aria-label="Filter by status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {["All", "Active", "Completed", "Expired"].map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2].map((i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Pill />
            </EmptyMedia>
            <EmptyTitle>{items.length === 0 ? "No prescriptions yet" : "No matching prescriptions"}</EmptyTitle>
            <EmptyDescription>
              {items.length === 0
                ? "Add a prescription to keep your medication history organized and shareable with your doctor."
                : "Try a different search or filter."}
            </EmptyDescription>
          </EmptyHeader>
          {items.length === 0 && (
            <EmptyContent>
              <Button onClick={() => setOpen(true)}>
                <Plus data-icon="inline-start" /> Add prescription
              </Button>
            </EmptyContent>
          )}
        </Empty>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((p) => (
            <Card key={p.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
                    <Stethoscope className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <CardTitle className="truncate text-base">{p.doctorName}</CardTitle>
                    <CardDescription className="truncate">{p.doctorTitle || "Prescribing doctor"}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="size-3.5" /> {p.date}
                  </span>
                  <Separator orientation="vertical" className="h-3" />
                  <StatusBadge tone={statusTone(p.status)}>{p.status || "Active"}</StatusBadge>
                </div>
                {p.diagnosis && (
                  <p className="text-sm">
                    Diagnosis: <span className="font-semibold">{p.diagnosis}</span>
                  </p>
                )}
                <ul className="flex flex-col gap-1.5">
                  {(p.medications || []).map((m, i) => (
                    <li key={i} className="flex items-center gap-2 rounded-lg bg-muted/60 px-3 py-2 text-xs">
                      <Pill className="size-3.5 shrink-0 text-primary" />
                      <span className="font-semibold">{m.name}</span>
                      <span className="text-muted-foreground">
                        {m.dosage} · {m.frequency}
                      </span>
                    </li>
                  ))}
                  {(p.medications || []).length === 0 && (
                    <li className="text-xs text-muted-foreground">No medications listed.</li>
                  )}
                </ul>
              </CardContent>
              <CardFooter className="gap-2">
                <Button variant="outline" className="flex-1" onClick={() => setDetail(p)}>
                  <Eye data-icon="inline-start" /> View details
                </Button>
                <Button variant="ghost" size="icon" aria-label="Delete prescription" onClick={() => setPendingDelete(p)} className="text-destructive hover:text-destructive">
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
            <DialogTitle>Add prescription</DialogTitle>
            <DialogDescription>Record who prescribed what, and when.</DialogDescription>
          </DialogHeader>
          <form onSubmit={submit}>
            <FieldGroup className="gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field data-invalid={!!error}>
                  <FieldLabel htmlFor="rx-doctor">Doctor name</FieldLabel>
                  <Input
                    id="rx-doctor"
                    value={form.doctorName}
                    onChange={(e) => setForm({ ...form, doctorName: e.target.value })}
                    placeholder="Dr. …"
                    aria-invalid={!!error}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="rx-title">Doctor title / specialty</FieldLabel>
                  <Input
                    id="rx-title"
                    value={form.doctorTitle}
                    onChange={(e) => setForm({ ...form, doctorTitle: e.target.value })}
                    placeholder="e.g. MBBS, FCPS (Medicine)"
                  />
                </Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="rx-date">Date</FieldLabel>
                  <Input id="rx-date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </Field>
                <Field>
                  <FieldLabel htmlFor="rx-status">Status</FieldLabel>
                  <Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v ?? "Active" })}>
                    <SelectTrigger id="rx-status" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {["Active", "Completed", "Expired"].map((s) => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="rx-diagnosis">Diagnosis</FieldLabel>
                <Input
                  id="rx-diagnosis"
                  value={form.diagnosis}
                  onChange={(e) => setForm({ ...form, diagnosis: e.target.value })}
                  placeholder="e.g. Type 2 Diabetes, Hypertension"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="rx-meds">Medications</FieldLabel>
                <Textarea
                  id="rx-meds"
                  rows={4}
                  value={form.medsText}
                  onChange={(e) => setForm({ ...form, medsText: e.target.value })}
                  placeholder={"Metformin | 500mg | Twice daily\nLosartan | 50mg | Once daily"}
                />
                <FieldDescription>One per line: Name | Dosage | Frequency</FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="rx-notes">Notes</FieldLabel>
                <Textarea id="rx-notes" rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
              </Field>
              {error && <FieldError>{error}</FieldError>}
            </FieldGroup>
            <DialogFooter className="mt-6">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Save prescription</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!detail} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Prescription details</DialogTitle>
            <DialogDescription>
              {detail?.doctorName} · {detail?.date}
            </DialogDescription>
          </DialogHeader>
          {detail && (
            <div className="flex flex-col gap-5">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg bg-muted/60 p-4">
                  <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">Doctor</p>
                  <p className="mt-1 text-sm font-semibold">{detail.doctorName}</p>
                  <p className="text-xs text-muted-foreground">{detail.doctorTitle}</p>
                </div>
                <div className="rounded-lg bg-muted/60 p-4">
                  <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">Date</p>
                  <p className="mt-1 text-sm font-semibold">{detail.date}</p>
                </div>
                <div className="rounded-lg bg-muted/60 p-4">
                  <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">Diagnosis</p>
                  <p className="mt-1 text-sm font-semibold">{detail.diagnosis || "—"}</p>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold">Medications</h4>
                <div className="mt-2 overflow-hidden rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/60 hover:bg-muted/60">
                        <TableHead>Medication</TableHead>
                        <TableHead>Dosage</TableHead>
                        <TableHead>Frequency</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {(detail.medications || []).map((m, i) => (
                        <TableRow key={i}>
                          <TableCell className="font-semibold">{m.name}</TableCell>
                          <TableCell>{m.dosage}</TableCell>
                          <TableCell>{m.frequency}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
              {detail.notes && (
                <p className="rounded-lg border border-warning/30 bg-warning/10 p-4 text-sm">
                  <strong>Doctor&apos;s notes:</strong> {detail.notes}
                </p>
              )}
              <p className="text-xs text-muted-foreground">
                Always follow your doctor&apos;s instructions. Ask your doctor or pharmacist about
                side effects or interactions.
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!pendingDelete} onOpenChange={(o) => !o && setPendingDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this prescription?</AlertDialogTitle>
            <AlertDialogDescription>
              The prescription from {pendingDelete?.doctorName} ({pendingDelete?.date}) will be
              permanently removed. This action cannot be undone.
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
