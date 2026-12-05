"use client";

import { useEffect, useState } from "react";
import { Users, Plus, Trash2, Info } from "lucide-react";
import { addFamilyMember, deleteFamilyMember, getFamily } from "@/lib/api";
import type { FamilyMember } from "@/types";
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
  Avatar,
  AvatarFallback,
  Button,
  Card,
  CardContent,
  CardHeader,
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
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
  Textarea,
  toast,
} from "@/components/ui";

const RELATIONSHIPS = ["Father", "Mother", "Spouse", "Son", "Daughter", "Brother", "Sister", "Grandfather", "Grandmother", "Other"];
const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const EMPTY_FORM = {
  name: "",
  relationship: "",
  age: "",
  bloodGroup: "",
  conditions: "",
  allergies: "",
  notes: "",
};

function initialsOf(name: string) {
  return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

export default function FamilyHealthPage() {
  const [items, setItems] = useState<FamilyMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<FamilyMember | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  async function load() {
    try {
      const list = (await getFamily()) as FamilyMember[];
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

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.relationship.trim()) {
      setError("Name and relationship are required.");
      return;
    }
    try {
      await addFamilyMember({
        ...form,
        age: form.age ? Number(form.age) : null,
        bloodGroup: form.bloodGroup || null,
        conditions: form.conditions.split(",").map((s) => s.trim()).filter(Boolean),
        allergies: form.allergies.split(",").map((s) => s.trim()).filter(Boolean),
      });
      setOpen(false);
      setForm(EMPTY_FORM);
      toast.add({ title: "Family member added", type: "success" });
      load();
    } catch {
      setError("Could not save the member. Please try again.");
    }
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    await deleteFamilyMember(pendingDelete.id);
    setPendingDelete(null);
    toast.add({ title: "Member removed", type: "success" });
    load();
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Family Health"
        description="Organized family medical history with clear relationship labels."
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus data-icon="inline-start" /> Add family member
          </Button>
        }
      />

      <Alert className="mb-4">
        <Info />
        <AlertDescription>
          Family history helps your doctor understand hereditary risks. Share only what
          you&apos;re comfortable sharing, and only with people you trust.
        </AlertDescription>
      </Alert>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2].map((i) => (
            <Skeleton key={i} className="h-44" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Users />
            </EmptyMedia>
            <EmptyTitle>No family members yet</EmptyTitle>
            <EmptyDescription>
              Add parents, siblings, or dependents to keep family health history organized.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button onClick={() => setOpen(true)}>
              <Plus data-icon="inline-start" /> Add family member
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((m) => (
            <Card key={m.id}>
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-11">
                      <AvatarFallback className="bg-primary text-sm font-bold text-primary-foreground">
                        {initialsOf(m.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{m.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {m.relationship}
                        {m.age ? ` · ${m.age} years` : ""}
                        {m.bloodGroup ? ` · ${m.bloodGroup}` : ""}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Remove member"
                    onClick={() => setPendingDelete(m)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 text-sm">
                <div>
                  <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                    Conditions
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {(m.conditions || []).map((c, i) => (
                      <StatusBadge key={i} tone="warning">{c}</StatusBadge>
                    ))}
                    {(m.conditions || []).length === 0 && (
                      <span className="text-xs text-muted-foreground">None recorded</span>
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                    Allergies
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {(m.allergies || []).map((a, i) => (
                      <StatusBadge key={i} tone="destructive">{a}</StatusBadge>
                    ))}
                    {(m.allergies || []).length === 0 && (
                      <span className="text-xs text-muted-foreground">None recorded</span>
                    )}
                  </div>
                </div>
                {m.notes && <p className="text-xs text-muted-foreground">{m.notes}</p>}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Add family member</DialogTitle>
            <DialogDescription>Record their relationship and health background.</DialogDescription>
          </DialogHeader>
          <form onSubmit={submit}>
            <FieldGroup className="gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field data-invalid={!!error}>
                  <FieldLabel htmlFor="fam-name">Full name</FieldLabel>
                  <Input
                    id="fam-name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Abdul Rahman"
                    aria-invalid={!!error}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="fam-rel">Relationship</FieldLabel>
                  <Select value={form.relationship} onValueChange={(v) => setForm({ ...form, relationship: v ?? "" })}>
                    <SelectTrigger id="fam-rel" className="w-full">
                      <SelectValue placeholder="Select…" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {RELATIONSHIPS.map((r) => (
                          <SelectItem key={r} value={r}>{r}</SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="fam-age">Age</FieldLabel>
                  <Input
                    id="fam-age"
                    type="number"
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                    placeholder="e.g. 62"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="fam-blood">Blood group</FieldLabel>
                  <Select value={form.bloodGroup} onValueChange={(v) => setForm({ ...form, bloodGroup: v ?? "" })}>
                    <SelectTrigger id="fam-blood" className="w-full">
                      <SelectValue placeholder="Unknown" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {BLOOD_GROUPS.map((b) => (
                          <SelectItem key={b} value={b}>{b}</SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="fam-conditions">Conditions</FieldLabel>
                <Input
                  id="fam-conditions"
                  value={form.conditions}
                  onChange={(e) => setForm({ ...form, conditions: e.target.value })}
                  placeholder="e.g. Hypertension, Diabetes"
                />
                <FieldDescription>Separate multiple conditions with commas.</FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="fam-allergies">Allergies</FieldLabel>
                <Input
                  id="fam-allergies"
                  value={form.allergies}
                  onChange={(e) => setForm({ ...form, allergies: e.target.value })}
                  placeholder="e.g. Penicillin"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="fam-notes">Notes</FieldLabel>
                <Textarea id="fam-notes" rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
              </Field>
              {error && <FieldError>{error}</FieldError>}
            </FieldGroup>
            <DialogFooter className="mt-6">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Save member</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!pendingDelete} onOpenChange={(o) => !o && setPendingDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove this member?</AlertDialogTitle>
            <AlertDialogDescription>
              {pendingDelete?.name} ({pendingDelete?.relationship}) will be removed from your family
              health list. This action cannot be undone.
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
