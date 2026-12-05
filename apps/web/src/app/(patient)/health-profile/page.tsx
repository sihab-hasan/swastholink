"use client";

import { useEffect, useState } from "react";
import { User, Droplets, AlertTriangle, Stethoscope, Phone, Pencil, Save, X, Plus, Trash2 } from "lucide-react";
import { getProfile, saveProfile } from "@/lib/api";
import { PageHeader } from "@/components/page-header";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  Input,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Skeleton,
  Textarea,
  toast,
} from "@/components/ui";

type Profile = Awaited<ReturnType<typeof getProfile>>;
type EditableProfile = Omit<Profile, "heightCm" | "weightKg"> & {
  heightCm: number | null;
  weightKg: number | null;
};

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const GENDERS = ["Female", "Male", "Other", "Prefer not to say"];

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-muted/60 px-3.5 py-3">
      <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">{label}</p>
      <p className="mt-1 text-sm font-semibold">{value}</p>
    </div>
  );
}

export default function HealthProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [form, setForm] = useState<EditableProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newAllergy, setNewAllergy] = useState("");
  const [newCondition, setNewCondition] = useState("");
  const [newSurgery, setNewSurgery] = useState({ name: "", year: "" });
  const [newContact, setNewContact] = useState({ name: "", relation: "", phone: "" });

  useEffect(() => {
    getProfile()
      .then((p) => {
        setProfile(p);
        setForm(p);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  async function save() {
    if (!form) return;
    setSaving(true);
    try {
      const saved = (await saveProfile(form)) as Profile;
      setProfile(saved);
      setForm(saved);
      setEditing(false);
      toast.add({ title: "Health profile saved", type: "success" });
    } catch {
      toast.add({ title: "Could not save profile", type: "error" });
    } finally {
      setSaving(false);
    }
  }

  function cancel() {
    setForm(profile);
    setEditing(false);
  }

  if (loading || !form || !profile) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  const view = editing ? form : profile;

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Health Profile"
        description="Your personal and medical information — kept up to date and ready for care."
        actions={
          editing ? (
            <>
              <Button variant="outline" onClick={cancel}>
                <X data-icon="inline-start" /> Cancel
              </Button>
              <Button onClick={save} disabled={saving}>
                <Save data-icon="inline-start" /> {saving ? "Saving…" : "Save changes"}
              </Button>
            </>
          ) : (
            <Button onClick={() => setEditing(true)}>
              <Pencil data-icon="inline-start" /> Edit profile
            </Button>
          )
        }
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <User className="size-5 text-primary" /> Personal information
            </CardTitle>
            <CardDescription>Used across your record and emergency card.</CardDescription>
          </CardHeader>
          <CardContent>
            {editing ? (
              <FieldGroup className="gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor="dob">Date of birth</FieldLabel>
                    <Input id="dob" type="date" value={form.dob || ""} onChange={(e) => setForm({ ...form, dob: e.target.value })} />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="gender">Gender</FieldLabel>
                    <Select value={form.gender || ""} onValueChange={(v) => setForm({ ...form, gender: v ?? "" })}>
                      <SelectTrigger id="gender" className="w-full">
                        <SelectValue placeholder="Select…" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {GENDERS.map((g) => (
                            <SelectItem key={g} value={g}>{g}</SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <Field>
                    <FieldLabel htmlFor="phone">Phone</FieldLabel>
                    <Input id="phone" value={form.phone || ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+880 1XXX-XXXXXX" />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="height">Height (cm)</FieldLabel>
                    <Input id="height" type="number" value={form.heightCm ?? ""} onChange={(e) => setForm({ ...form, heightCm: e.target.value ? Number(e.target.value) : null })} />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="weight">Weight (kg)</FieldLabel>
                    <Input id="weight" type="number" value={form.weightKg ?? ""} onChange={(e) => setForm({ ...form, weightKg: e.target.value ? Number(e.target.value) : null })} />
                  </Field>
                </div>
                <Field>
                  <FieldLabel htmlFor="address">Address</FieldLabel>
                  <Textarea id="address" rows={2} value={form.address || ""} onChange={(e) => setForm({ ...form, address: e.target.value })} />
                </Field>
              </FieldGroup>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                <InfoRow label="Date of birth" value={view.dob || "—"} />
                <InfoRow label="Gender" value={view.gender || "—"} />
                <InfoRow label="Phone" value={view.phone || "—"} />
                <InfoRow label="Height" value={view.heightCm ? `${view.heightCm} cm` : "—"} />
                <InfoRow label="Weight" value={view.weightKg ? `${view.weightKg} kg` : "—"} />
                <InfoRow label="Address" value={view.address || "—"} />
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Droplets className="size-5 text-primary" /> Blood group & conditions
            </CardTitle>
            <CardDescription>Critical details shown on your emergency card.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            {editing ? (
              <Field>
                <FieldLabel htmlFor="blood">Blood group</FieldLabel>
                <Select value={form.bloodGroup || ""} onValueChange={(v) => setForm({ ...form, bloodGroup: v ?? "" })}>
                  <SelectTrigger id="blood" className="w-full sm:w-48">
                    <SelectValue placeholder="Select…" />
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
            ) : (
              <div className="flex items-center gap-4">
                <span className="flex size-16 items-center justify-center rounded-xl bg-destructive/10 text-xl font-extrabold text-destructive">
                  {view.bloodGroup || "—"}
                </span>
                <div>
                  <p className="text-sm font-semibold">
                    {view.bloodGroup ? `Blood group ${view.bloodGroup}` : "Blood group not recorded"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Shown on the Emergency page and shared with providers with your consent.
                  </p>
                </div>
              </div>
            )}

            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <AlertTriangle className="size-4 text-warning" /> Allergies
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {(view.allergies || []).map((a, i) => (
                  <Badge key={i} variant="secondary" className="border-warning/40 bg-warning/10 py-1 text-warning">
                    {a}
                    {editing && (
                      <button
                        onClick={() => setForm({ ...form, allergies: form.allergies.filter((_, j) => j !== i) })}
                        aria-label={`Remove ${a}`}
                        className="ml-1 rounded-full hover:opacity-70"
                      >
                        <X className="size-3" />
                      </button>
                    )}
                  </Badge>
                ))}
                {(view.allergies || []).length === 0 && (
                  <p className="text-sm text-muted-foreground">No allergies recorded.</p>
                )}
              </div>
              {editing && (
                <div className="mt-3 flex gap-2">
                  <Input value={newAllergy} onChange={(e) => setNewAllergy(e.target.value)} placeholder="e.g. Penicillin" aria-label="New allergy" />
                  <Button variant="outline" onClick={() => { if (newAllergy.trim()) { setForm({ ...form, allergies: [...form.allergies, newAllergy.trim()] }); setNewAllergy(""); } }}>
                    <Plus data-icon="inline-start" /> Add
                  </Button>
                </div>
              )}
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <Stethoscope className="size-4 text-primary" /> Existing conditions
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {(view.conditions || []).map((c, i) => (
                  <Badge key={i} variant="secondary" className="border-primary/30 bg-primary/10 py-1 text-primary">
                    {c}
                    {editing && (
                      <button
                        onClick={() => setForm({ ...form, conditions: form.conditions.filter((_, j) => j !== i) })}
                        aria-label={`Remove ${c}`}
                        className="ml-1 rounded-full hover:opacity-70"
                      >
                        <X className="size-3" />
                      </button>
                    )}
                  </Badge>
                ))}
                {(view.conditions || []).length === 0 && (
                  <p className="text-sm text-muted-foreground">No conditions recorded.</p>
                )}
              </div>
              {editing && (
                <div className="mt-3 flex gap-2">
                  <Input value={newCondition} onChange={(e) => setNewCondition(e.target.value)} placeholder="e.g. Hypertension" aria-label="New condition" />
                  <Button variant="outline" onClick={() => { if (newCondition.trim()) { setForm({ ...form, conditions: [...form.conditions, newCondition.trim()] }); setNewCondition(""); } }}>
                    <Plus data-icon="inline-start" /> Add
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Surgeries & procedures</CardTitle>
            <CardDescription>Your surgical history in one list.</CardDescription>
          </CardHeader>
          <CardContent>
            {(view.surgeries || []).length === 0 && !editing ? (
              <p className="py-4 text-sm text-muted-foreground">No surgeries recorded.</p>
            ) : (
              <ItemGroup>
                {(view.surgeries || []).map((s, i) => (
                  <Item key={i} size="sm">
                    <ItemContent>
                      <ItemTitle>{s.name}</ItemTitle>
                      <ItemDescription>{s.year}</ItemDescription>
                    </ItemContent>
                    {editing && (
                      <ItemActions>
                        <Button variant="ghost" size="icon-sm" aria-label="Remove surgery" onClick={() => setForm({ ...form, surgeries: form.surgeries.filter((_, j) => j !== i) })} className="text-destructive hover:text-destructive">
                          <Trash2 />
                        </Button>
                      </ItemActions>
                    )}
                  </Item>
                ))}
              </ItemGroup>
            )}
            {editing && (
              <>
                <Separator className="my-4" />
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Input value={newSurgery.name} onChange={(e) => setNewSurgery({ ...newSurgery, name: e.target.value })} placeholder="Procedure name" aria-label="Procedure name" />
                  <Input value={newSurgery.year} onChange={(e) => setNewSurgery({ ...newSurgery, year: e.target.value })} placeholder="Year" aria-label="Year" className="sm:w-28" />
                  <Button variant="outline" onClick={() => { if (newSurgery.name.trim() && newSurgery.year.trim()) { setForm({ ...form, surgeries: [...form.surgeries, { name: newSurgery.name.trim(), year: newSurgery.year.trim() }] }); setNewSurgery({ name: "", year: "" }); } }}>
                    <Plus data-icon="inline-start" /> Add
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Phone className="size-5 text-primary" /> Emergency contacts
            </CardTitle>
            <CardDescription>People to reach if something happens to you.</CardDescription>
          </CardHeader>
          <CardContent>
            {(view.emergencyContacts || []).length === 0 && !editing ? (
              <p className="py-4 text-sm text-muted-foreground">
                No emergency contacts. Add at least one for your Emergency card.
              </p>
            ) : (
              <ItemGroup>
                {(view.emergencyContacts || []).map((c, i) => (
                  <Item key={i} variant="outline" size="sm">
                    <ItemContent>
                      <ItemTitle>
                        {c.name}{" "}
                        <Badge variant="secondary" className="ml-1 font-medium">{c.relation}</Badge>
                      </ItemTitle>
                      <ItemDescription>{c.phone}</ItemDescription>
                    </ItemContent>
                    {editing && (
                      <ItemActions>
                        <Button variant="ghost" size="icon-sm" aria-label="Remove contact" onClick={() => setForm({ ...form, emergencyContacts: form.emergencyContacts.filter((_, j) => j !== i) })} className="text-destructive hover:text-destructive">
                          <Trash2 />
                        </Button>
                      </ItemActions>
                    )}
                  </Item>
                ))}
              </ItemGroup>
            )}
            {editing && (
              <>
                <Separator className="my-4" />
                <FieldGroup className="gap-3">
                  <div className="grid gap-2 sm:grid-cols-3">
                    <Input value={newContact.name} onChange={(e) => setNewContact({ ...newContact, name: e.target.value })} placeholder="Name" aria-label="Contact name" />
                    <Input value={newContact.relation} onChange={(e) => setNewContact({ ...newContact, relation: e.target.value })} placeholder="Relation" aria-label="Relation" />
                    <Input value={newContact.phone} onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })} placeholder="Phone" aria-label="Phone" />
                  </div>
                  <FieldDescription>Add family, friends, or your doctor.</FieldDescription>
                  <div>
                    <Button variant="outline" onClick={() => { if (newContact.name.trim() && newContact.relation.trim() && newContact.phone.trim()) { setForm({ ...form, emergencyContacts: [...form.emergencyContacts, { name: newContact.name.trim(), relation: newContact.relation.trim(), phone: newContact.phone.trim() }] }); setNewContact({ name: "", relation: "", phone: "" }); } }}>
                      <Plus data-icon="inline-start" /> Add contact
                    </Button>
                  </div>
                </FieldGroup>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
