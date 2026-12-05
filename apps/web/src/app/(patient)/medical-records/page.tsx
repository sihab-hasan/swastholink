"use client";

import { useEffect, useMemo, useState } from "react";
import { FileText, Upload, Eye, Trash2, Download, Search, Plus, FileCheck2 } from "lucide-react";
import { addRecord, deleteRecord, getRecords } from "@/lib/api";
import type { MedicalRecord } from "@/types";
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
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  toast,
} from "@/components/ui";

const CATEGORIES = ["Consultation", "Discharge Summary", "Imaging", "Vaccination", "Surgery", "Other"];

const EMPTY_FORM = {
  title: "",
  category: "Consultation",
  provider: "",
  date: new Date().toISOString().slice(0, 10),
  fileName: "",
  notes: "",
};

export default function MedicalRecordsPage() {
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("newest");
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState<MedicalRecord | null>(null);
  const [pendingDelete, setPendingDelete] = useState<MedicalRecord | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function load() {
    try {
      const list = (await getRecords()) as MedicalRecord[];
      setRecords(list);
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
    const list = records.filter(
      (r) =>
        (cat === "All" || r.category === cat) &&
        (r.title.toLowerCase().includes(q) || (r.provider || "").toLowerCase().includes(q)),
    );
    return [...list].sort((a, b) =>
      sort === "newest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date),
    );
  }, [records, search, cat, sort]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.title.trim() || !form.date) {
      setError("Title and date are required.");
      return;
    }
    setSaving(true);
    try {
      await addRecord({
        ...form,
        fileType: form.fileName ? form.fileName.split(".").pop() : null,
      });
      setOpen(false);
      setForm(EMPTY_FORM);
      toast.add({ title: "Record added to your library", type: "success" });
      load();
    } catch {
      setError("Could not save the record. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    await deleteRecord(pendingDelete.id);
    setPendingDelete(null);
    toast.add({ title: "Record deleted", type: "success" });
    load();
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Medical Records"
        description="Your document library — searchable, filterable, and always ready."
        actions={
          <Button onClick={() => setOpen(true)}>
            <Upload data-icon="inline-start" /> Add record
          </Button>
        }
      />

      <Card className="mb-4">
        <CardContent className="flex flex-col gap-3">
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="flex-1">
              <InputGroup>
                <InputGroupAddon align="inline-start">
                  <Search />
                </InputGroupAddon>
                <InputGroupInput
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by title or provider…"
                  aria-label="Search records"
                />
              </InputGroup>
            </div>
            <Select value={sort} onValueChange={(v) => setSort(v ?? "newest")}>
              <SelectTrigger className="w-full md:w-40" aria-label="Sort order">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="newest">Newest first</SelectItem>
                  <SelectItem value="oldest">Oldest first</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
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
            {["All", ...CATEGORIES].map((c) => (
              <ToggleGroupItem key={c} value={c} aria-label={c} className="ripple">
                {c}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </CardContent>
      </Card>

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
              <FileText />
            </EmptyMedia>
            <EmptyTitle>{records.length === 0 ? "No records yet" : "No matching records"}</EmptyTitle>
            <EmptyDescription>
              {records.length === 0
                ? "Add your first medical document — a discharge summary, imaging report, or consultation note — to build your library."
                : "Try a different search term or category."}
            </EmptyDescription>
          </EmptyHeader>
          {records.length === 0 && (
            <EmptyContent>
              <Button onClick={() => setOpen(true)}>
                <Plus data-icon="inline-start" /> Add record
              </Button>
            </EmptyContent>
          )}
        </Empty>
      ) : (
        <Card className="overflow-hidden py-0">
          <div className="overflow-x-auto">
            <Table className="min-w-[680px]">
              <TableHeader>
                <TableRow className="bg-muted/60 hover:bg-muted/60">
                  <TableHead>Document</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Provider</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-primary">
                          <FileText className="size-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-semibold">{r.title}</p>
                          <p className="truncate text-xs text-muted-foreground">
                            {r.fileName || "No file attached"}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusBadge tone="info">{r.category}</StatusBadge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{r.provider || "—"}</TableCell>
                    <TableCell className="text-muted-foreground">{r.date}</TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-1">
                        <Tooltip>
                          <TooltipTrigger
                            render={
                              <Button variant="ghost" size="icon-sm" aria-label="Preview" onClick={() => setPreview(r)}>
                                <Eye />
                              </Button>
                            }
                          />
                          <TooltipContent>Preview</TooltipContent>
                        </Tooltip>
                        <Tooltip>
                          <TooltipTrigger
                            render={
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label="Download"
                                onClick={() => toast.add({ title: "Download started (demo)", type: "success" })}
                              >
                                <Download />
                              </Button>
                            }
                          />
                          <TooltipContent>Download</TooltipContent>
                        </Tooltip>
                        <Tooltip>
                          <TooltipTrigger
                            render={
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                aria-label="Delete"
                                onClick={() => setPendingDelete(r)}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 />
                              </Button>
                            }
                          />
                          <TooltipContent>Delete</TooltipContent>
                        </Tooltip>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Add medical record</DialogTitle>
            <DialogDescription>
              Enter the document details. Files are stored as metadata in this demo.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={submit}>
            <FieldGroup className="gap-4">
              <Field data-invalid={!!error}>
                <FieldLabel htmlFor="rec-title">Document title</FieldLabel>
                <Input
                  id="rec-title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Chest X-Ray Report"
                  aria-invalid={!!error}
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="rec-cat">Category</FieldLabel>
                  <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v ?? "Consultation" })}>
                    <SelectTrigger id="rec-cat" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {CATEGORIES.map((c) => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="rec-date">Date</FieldLabel>
                  <Input id="rec-date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="rec-provider">Provider / hospital</FieldLabel>
                <Input
                  id="rec-provider"
                  value={form.provider}
                  onChange={(e) => setForm({ ...form, provider: e.target.value })}
                  placeholder="e.g. Square Hospital"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="rec-file">Attach file (demo)</FieldLabel>
                <Input
                  id="rec-file"
                  type="file"
                  onChange={(e) => setForm({ ...form, fileName: e.target.files?.[0]?.name || "" })}
                />
                <FieldDescription>PDF, JPG, or PNG up to 10MB.</FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="rec-notes">Notes</FieldLabel>
                <Textarea
                  id="rec-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Any additional context…"
                />
              </Field>
              {error && <FieldError>{error}</FieldError>}
            </FieldGroup>
            <DialogFooter className="mt-6">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? "Saving…" : "Save record"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!preview} onOpenChange={(o) => !o && setPreview(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>{preview?.title}</DialogTitle>
            <DialogDescription>Document preview and metadata.</DialogDescription>
          </DialogHeader>
          {preview && (
            <div className="grid gap-6 md:grid-cols-[1fr_260px]">
              <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed bg-muted/50 p-8 text-center">
                <FileCheck2 className="size-12 text-primary" />
                <p className="mt-3 font-semibold">{preview.title}</p>
                <p className="text-sm text-muted-foreground">
                  {preview.fileName || "Metadata-only record (demo)"}
                </p>
                <p className="mt-2 max-w-sm text-xs leading-relaxed text-muted-foreground">
                  This is a document preview placeholder for the demo. In production, the original
                  PDF or image would render here.
                </p>
              </div>
              <dl className="flex flex-col gap-3 text-sm">
                <div>
                  <dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">Category</dt>
                  <dd className="mt-0.5 font-semibold">{preview.category}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">Provider</dt>
                  <dd className="mt-0.5 font-semibold">{preview.provider || "—"}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">Date</dt>
                  <dd className="mt-0.5 font-semibold">{preview.date}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">Notes</dt>
                  <dd className="mt-0.5 text-muted-foreground">{preview.notes || "—"}</dd>
                </div>
                <Button variant="outline" className="mt-2 w-full" onClick={() => toast.add({ title: "Download started (demo)", type: "success" })}>
                  <Download data-icon="inline-start" /> Download
                </Button>
              </dl>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!pendingDelete} onOpenChange={(o) => !o && setPendingDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this record?</AlertDialogTitle>
            <AlertDialogDescription>
              “{pendingDelete?.title}” will be permanently removed from your library. This action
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
