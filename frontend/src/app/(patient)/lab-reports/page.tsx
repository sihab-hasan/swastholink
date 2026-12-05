"use client";

import { useEffect, useMemo, useState } from "react";
import { FlaskConical, Plus, Eye, Trash2, Info, ShieldCheck, Search } from "lucide-react";
import { addLab, deleteLab, getLabs } from "@/lib/api";
import type { LabReport } from "@/types";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import {
  Alert,
  AlertDescription,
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
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Textarea,
  ToggleGroup,
  ToggleGroupItem,
  toast,
} from "@/components/ui";

const CATS = ["Blood Test", "Lipid Profile", "Diabetes", "Kidney", "Liver", "Thyroid", "Vitamin", "Other"];

const EMPTY_FORM = {
  title: "",
  category: "Blood Test",
  date: new Date().toISOString().slice(0, 10),
  labName: "",
  summary: "",
  resultsText: "",
};

function flagTone(flag: string): "success" | "warning" | "neutral" {
  if (flag === "Normal") return "success";
  if (flag === "High" || flag === "Low") return "warning";
  return "neutral";
}

export default function LabReportsPage() {
  const [items, setItems] = useState<LabReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState<LabReport | null>(null);
  const [pendingDelete, setPendingDelete] = useState<LabReport | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  async function load() {
    try {
      const list = (await getLabs()) as LabReport[];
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
      (l) => (cat === "All" || l.category === cat) && l.title.toLowerCase().includes(q),
    );
  }, [items, search, cat]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.title.trim() || !form.date) {
      setError("Title and date are required.");
      return;
    }
    const results = form.resultsText
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        const p = line.split("|").map((s) => s.trim());
        return { test: p[0] || "", value: p[1] || "", unit: p[2] || "", range: p[3] || "", flag: p[4] || "Normal" };
      });
    try {
      await addLab({ ...form, results });
      setOpen(false);
      setForm(EMPTY_FORM);
      toast.add({ title: "Lab report added", type: "success" });
      load();
    } catch {
      setError("Could not save the report. Please try again.");
    }
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    await deleteLab(pendingDelete.id);
    setPendingDelete(null);
    toast.add({ title: "Report deleted", type: "success" });
    load();
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Lab Reports"
        description="Test results with reference ranges. Source data and AI interpretation are kept separate."
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus data-icon="inline-start" /> Add report
          </Button>
        }
      />

      <Alert className="mb-4 border-primary/25 bg-primary/5">
        <Info />
        <AlertDescription>
          <strong>Source data vs. interpretation:</strong> results below are exactly as reported by
          your lab. AI summaries are labeled separately and never replace your doctor&apos;s
          interpretation.
        </AlertDescription>
      </Alert>

      <Card className="mb-4">
        <CardContent className="flex flex-col gap-3">
          <InputGroup>
            <InputGroupAddon align="inline-start">
              <Search />
            </InputGroupAddon>
            <InputGroupInput
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search reports…"
              aria-label="Search reports"
            />
          </InputGroup>
          <ToggleGroup
            variant="outline"
            value={[cat]}
            onValueChange={(vals) => {
              const v = vals[0];
              if (typeof v === "string") setCat(v);
            }}
            aria-label="Filter by category"
            className="flex-wrap"
          >
            {["All", ...CATS].map((c) => (
              <ToggleGroupItem key={c} value={c} aria-label={c} className="ripple">
                {c}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </CardContent>
      </Card>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2].map((i) => (
            <Skeleton key={i} className="h-44" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FlaskConical />
            </EmptyMedia>
            <EmptyTitle>{items.length === 0 ? "No lab reports yet" : "No matching reports"}</EmptyTitle>
            <EmptyDescription>
              {items.length === 0
                ? "Add your first lab report to see results, reference ranges, and trends."
                : "Try a different search or category."}
            </EmptyDescription>
          </EmptyHeader>
          {items.length === 0 && (
            <EmptyContent>
              <Button onClick={() => setOpen(true)}>
                <Plus data-icon="inline-start" /> Add report
              </Button>
            </EmptyContent>
          )}
        </Empty>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((l) => {
            const abnormal = (l.results || []).filter((r) => r.flag !== "Normal").length;
            return (
              <Card key={l.id} className="flex flex-col">
                <CardHeader>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
                        <FlaskConical className="size-5" />
                      </span>
                      <div>
                        <CardTitle className="text-base">{l.title}</CardTitle>
                        <CardDescription>
                          {l.labName || "Lab"} · {l.date}
                        </CardDescription>
                      </div>
                    </div>
                    <StatusBadge tone={abnormal > 0 ? "warning" : "success"}>
                      {abnormal > 0 ? `${abnormal} flagged` : "All normal"}
                    </StatusBadge>
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-muted-foreground">
                    {l.summary || "No summary provided."}
                  </p>
                </CardContent>
                <CardFooter className="gap-2">
                  <Button variant="outline" className="flex-1" onClick={() => setDetail(l)}>
                    <Eye data-icon="inline-start" /> View results
                  </Button>
                  <Button variant="ghost" size="icon" aria-label="Delete report" onClick={() => setPendingDelete(l)} className="text-destructive hover:text-destructive">
                    <Trash2 />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Add lab report</DialogTitle>
            <DialogDescription>Record results exactly as your lab reported them.</DialogDescription>
          </DialogHeader>
          <form onSubmit={submit}>
            <FieldGroup className="gap-4">
              <Field data-invalid={!!error}>
                <FieldLabel htmlFor="lab-title">Report title</FieldLabel>
                <Input
                  id="lab-title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Complete Blood Count (CBC)"
                  aria-invalid={!!error}
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="lab-cat">Category</FieldLabel>
                  <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v ?? "Blood Test" })}>
                    <SelectTrigger id="lab-cat" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {CATS.map((c) => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="lab-date">Date</FieldLabel>
                  <Input id="lab-date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="lab-name">Lab / facility</FieldLabel>
                <Input
                  id="lab-name"
                  value={form.labName}
                  onChange={(e) => setForm({ ...form, labName: e.target.value })}
                  placeholder="e.g. Evercare Hospital Lab"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="lab-results">Results</FieldLabel>
                <Textarea
                  id="lab-results"
                  rows={5}
                  value={form.resultsText}
                  onChange={(e) => setForm({ ...form, resultsText: e.target.value })}
                  placeholder={"Hemoglobin | 13.2 | g/dL | 12.0–15.5 | Normal\nWBC | 7.4 | ×10⁹/L | 4.0–11.0 | Normal"}
                />
                <FieldDescription>One per line: Test | Value | Unit | Reference range | Flag</FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="lab-summary">Summary (as reported by the lab)</FieldLabel>
                <Textarea
                  id="lab-summary"
                  rows={2}
                  value={form.summary}
                  onChange={(e) => setForm({ ...form, summary: e.target.value })}
                  placeholder="Brief summary as reported…"
                />
              </Field>
              {error && <FieldError>{error}</FieldError>}
            </FieldGroup>
            <DialogFooter className="mt-6">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Save report</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!detail} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>{detail?.title}</DialogTitle>
            <DialogDescription>
              {detail?.category} · {detail?.date} · {detail?.labName || "Lab"}
            </DialogDescription>
          </DialogHeader>
          {detail && (
            <div className="flex flex-col gap-5">
              <div>
                <h4 className="flex items-center gap-2 text-sm font-semibold">
                  <ShieldCheck className="size-4 text-primary" /> Source data — as reported by lab
                </h4>
                <div className="mt-2 overflow-x-auto rounded-lg border">
                  <Table className="min-w-[560px]">
                    <TableHeader>
                      <TableRow className="bg-muted/60 hover:bg-muted/60">
                        <TableHead>Test</TableHead>
                        <TableHead>Result</TableHead>
                        <TableHead>Unit</TableHead>
                        <TableHead>Reference range</TableHead>
                        <TableHead>Flag</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {(detail.results || []).map((r, i) => (
                        <TableRow key={i}>
                          <TableCell className="font-semibold">{r.test}</TableCell>
                          <TableCell className="font-bold">{r.value}</TableCell>
                          <TableCell>{r.unit}</TableCell>
                          <TableCell className="text-muted-foreground">{r.range}</TableCell>
                          <TableCell>
                            <StatusBadge tone={flagTone(r.flag)}>{r.flag}</StatusBadge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
              <Alert className="border-primary/25 bg-primary/5">
                <Info />
                <AlertDescription>
                  <strong>AI-assisted explanation (not a diagnosis):</strong>{" "}
                  {detail.summary || "No summary available."} Flagged results should be discussed
                  with your doctor, who can interpret them in the context of your full health
                  history. This explanation is general information only.
                </AlertDescription>
              </Alert>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!pendingDelete} onOpenChange={(o) => !o && setPendingDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this report?</AlertDialogTitle>
            <AlertDialogDescription>
              “{pendingDelete?.title}” ({pendingDelete?.date}) will be permanently removed. This
              action cannot be undone.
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
