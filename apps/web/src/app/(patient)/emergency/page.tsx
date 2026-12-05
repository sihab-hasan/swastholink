"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Siren, Droplets, AlertTriangle, Pill, Phone, Share2, Printer, ShieldCheck } from "lucide-react";
import { getCurrentUser, getMedications, getProfile } from "@/lib/api";
import type { Medication } from "@/types";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import {
  cn,
  Alert,
  AlertDescription,
  Avatar,
  AvatarFallback,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
  Separator,
  Skeleton,
  buttonVariants,
  toast,
} from "@/components/ui";

type Profile = Awaited<ReturnType<typeof getProfile>>;

export default function EmergencyPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [meds, setMeds] = useState<Medication[]>([]);
  const [user, setUser] = useState<{ name: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getProfile(), getMedications(), getCurrentUser()])
      .then(([p, m, u]) => {
        setProfile(p);
        setMeds(m as Medication[]);
        setUser(u);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  function share() {
    const text = `EMERGENCY HEALTH INFO — ${user?.name || "Patient"}\nBlood group: ${profile?.bloodGroup || "Unknown"}\nAllergies: ${(profile?.allergies || []).join(", ") || "None recorded"}\nConditions: ${(profile?.conditions || []).join(", ") || "None recorded"}\nMedications: ${meds.map((x) => `${x.name} ${x.dosage}`).join("; ") || "None recorded"}`;
    const nav = navigator as Navigator & {
      share?: (data: { title: string; text: string }) => Promise<void>;
    };
    if (nav.share) {
      nav.share({ title: "Emergency health information", text }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(text).catch(() => {});
      toast.add({ title: "Emergency info copied to clipboard", type: "success" });
    }
  }

  if (loading || !profile) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Emergency Information"
        description="Mobile-friendly summary for first responders and ER staff. Keep it updated."
        actions={
          <>
            <Button variant="outline" onClick={share}>
              <Share2 data-icon="inline-start" /> Share
            </Button>
            <Button variant="outline" onClick={() => window.print()}>
              <Printer data-icon="inline-start" /> Print
            </Button>
          </>
        }
      />

      <Alert variant="destructive" className="mb-4 bg-destructive/5">
        <AlertTriangle />
        <AlertDescription>
          <strong>In a medical emergency, call your local emergency number first.</strong> This
          card supports faster care — it does not replace emergency services.
        </AlertDescription>
      </Alert>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="border-destructive/40 lg:col-span-2">
          <CardHeader>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <span className="flex size-24 shrink-0 flex-col items-center justify-center gap-1 rounded-2xl bg-destructive/10 text-destructive">
                <Droplets className="size-6" />
                <span className="text-2xl font-extrabold">{profile.bloodGroup || "—"}</span>
              </span>
              <div>
                <p className="flex items-center gap-1.5 text-xs font-bold tracking-widest text-destructive uppercase">
                  <Siren className="size-3.5" /> Emergency card
                </p>
                <CardTitle className="mt-1 text-2xl">{user?.name || "Patient"}</CardTitle>
                <CardDescription>
                  {profile.gender || "—"}
                  {profile.dob ? ` · Born ${profile.dob}` : ""}
                </CardDescription>
                <div className="mt-3 flex flex-wrap gap-2">
                  <StatusBadge tone="destructive">
                    Blood group: {profile.bloodGroup || "Not recorded"}
                  </StatusBadge>
                  <StatusBadge tone="warning">{(profile.allergies || []).length} allergies</StatusBadge>
                  <StatusBadge tone="info">{(profile.conditions || []).length} conditions</StatusBadge>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-destructive">
                  <AlertTriangle className="size-4" /> Allergies
                </h3>
                <ul className="mt-2 flex flex-col gap-1">
                  {(profile.allergies || []).map((a, i) => (
                    <li key={i} className="text-sm font-medium">• {a}</li>
                  ))}
                  {(profile.allergies || []).length === 0 && (
                    <li className="text-sm text-muted-foreground">None recorded</li>
                  )}
                </ul>
              </div>
              <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
                <h3 className="text-sm font-semibold text-primary">Existing conditions</h3>
                <ul className="mt-2 flex flex-col gap-1">
                  {(profile.conditions || []).map((c, i) => (
                    <li key={i} className="text-sm font-medium">• {c}</li>
                  ))}
                  {(profile.conditions || []).length === 0 && (
                    <li className="text-sm text-muted-foreground">None recorded</li>
                  )}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <Pill className="size-4 text-primary" /> Current medications
              </h3>
              {meds.length === 0 ? (
                <p className="mt-2 text-sm text-muted-foreground">No medications recorded.</p>
              ) : (
                <ItemGroup className="mt-2">
                  {meds.map((m, i) => (
                    <Item key={i} size="sm">
                      <ItemContent>
                        <ItemTitle>{m.name}</ItemTitle>
                      </ItemContent>
                      <ItemDescription className="ml-auto">
                        {m.dosage} · {m.frequency}
                      </ItemDescription>
                    </Item>
                  ))}
                </ItemGroup>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Phone className="size-5 text-primary" /> Emergency contacts
              </CardTitle>
            </CardHeader>
            <CardContent>
              {(profile.emergencyContacts || []).length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No contacts.{" "}
                  <Link href="/health-profile" className="font-semibold text-primary hover:underline">
                    Add one now
                  </Link>
                </p>
              ) : (
                <ItemGroup>
                  {(profile.emergencyContacts || []).map((c, i) => (
                    <Item key={i} variant="outline" size="sm">
                      <ItemContent>
                        <ItemTitle>{c.name}</ItemTitle>
                        <ItemDescription>{c.relation}</ItemDescription>
                        <a href={`tel:${c.phone}`} className="mt-1 block text-sm font-semibold text-primary hover:underline">
                          {c.phone}
                        </a>
                      </ItemContent>
                    </Item>
                  ))}
                </ItemGroup>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Keep this card accurate</CardTitle>
              <CardDescription>
                Update allergies, medications, and contacts whenever they change. First responders
                rely on this information.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/health-profile" className={cn(buttonVariants({ variant: "default" }))}>
                Update health profile
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>

      <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
        <ShieldCheck className="size-3.5" /> This card is generated from your Health Profile and
        Medications. Demo data — verify accuracy before relying on it.
      </p>
    </div>
  );
}
