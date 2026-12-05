"use client";

import { useEffect, useState } from "react";
import { User, Bell, ShieldCheck, Lock, Database, Save, Info } from "lucide-react";
import { getSettings, saveSettings } from "@/lib/api";
import { PageHeader } from "@/components/page-header";
import {
  Alert,
  AlertDescription,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  Input,
  Separator,
  Skeleton,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  toast,
} from "@/components/ui";

type SettingsData = Record<string, boolean>;

function SwitchRow({
  id,
  label,
  description,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <Field orientation="horizontal" className="py-3">
      <FieldContent>
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
        <FieldDescription>{description}</FieldDescription>
      </FieldContent>
      <Switch id={id} checked={checked} onCheckedChange={(v) => onChange(Boolean(v))} aria-label={label} />
    </Field>
  );
}

export default function SettingsPage() {
  const [tab, setTab] = useState("account");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [settings, setSettings] = useState<SettingsData>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getSettings()
      .then((d) => {
        setName(d.user?.name || "");
        setEmail(d.user?.email || "");
        setSettings(d.settings as SettingsData);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  async function save() {
    setSaving(true);
    try {
      await saveSettings(name, settings);
      toast.add({ title: "Settings saved", type: "success" });
    } catch {
      toast.add({ title: "Could not save settings", type: "error" });
    } finally {
      setSaving(false);
    }
  }

  function set(key: string, value: boolean) {
    setSettings((s) => ({ ...s, [key]: value }));
  }

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-80" />
      </div>
    );
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        title="Settings"
        description="Account, preferences, privacy, security, and data management."
        actions={
          <Button onClick={save} disabled={saving}>
            <Save data-icon="inline-start" /> {saving ? "Saving…" : "Save changes"}
          </Button>
        }
      />

      <Tabs value={tab} onValueChange={(v) => setTab(String(v))}>
        <TabsList className="flex-wrap">
          <TabsTrigger className="ripple" value="account">Account</TabsTrigger>
          <TabsTrigger className="ripple" value="notifications">Notifications</TabsTrigger>
          <TabsTrigger className="ripple" value="privacy">Privacy & consent</TabsTrigger>
          <TabsTrigger className="ripple" value="security">Security</TabsTrigger>
          <TabsTrigger className="ripple" value="data">Data management</TabsTrigger>
        </TabsList>

        <div className="mt-5 max-w-2xl">
          <TabsContent value="account">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <User className="size-5 text-primary" /> Account details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FieldGroup className="gap-4">
                  <Field>
                    <FieldLabel htmlFor="set-name">Full name</FieldLabel>
                    <Input id="set-name" value={name} onChange={(e) => setName(e.target.value)} />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="set-email">Email address</FieldLabel>
                    <Input id="set-email" value={email} disabled />
                    <FieldDescription>Email cannot be changed in this demo.</FieldDescription>
                  </Field>
                  <Separator />
                  <div>
                    <p className="text-sm font-semibold">Profile preferences</p>
                    <div className="divide-y">
                      <SwitchRow id="showSummaries" label="Show health summaries on dashboard" description="Display key indicators at the top of your dashboard." checked={!!settings.showSummaries} onChange={(v) => set("showSummaries", v)} />
                      <SwitchRow id="compactTables" label="Compact tables" description="Use denser rows in records and reports." checked={!!settings.compactTables} onChange={(v) => set("compactTables", v)} />
                    </div>
                  </div>
                </FieldGroup>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Bell className="size-5 text-primary" /> Notification preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="divide-y">
                <SwitchRow id="medicationReminders" label="Medication reminders" description="Remind me at scheduled dose times." checked={!!settings.medicationReminders} onChange={(v) => set("medicationReminders", v)} />
                <SwitchRow id="appointmentReminders" label="Appointment reminders" description="Remind me 24 hours before appointments." checked={!!settings.appointmentReminders} onChange={(v) => set("appointmentReminders", v)} />
                <SwitchRow id="labAlerts" label="Lab report alerts" description="Notify me when new results are available." checked={!!settings.labAlerts} onChange={(v) => set("labAlerts", v)} />
                <SwitchRow id="emailUpdates" label="Email updates" description="Receive product and health tips by email." checked={!!settings.emailUpdates} onChange={(v) => set("emailUpdates", v)} />
                <SwitchRow id="smsUpdates" label="SMS updates" description="Receive critical alerts by SMS." checked={!!settings.smsUpdates} onChange={(v) => set("smsUpdates", v)} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="privacy">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <ShieldCheck className="size-5 text-primary" /> Privacy & consent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="divide-y">
                  <SwitchRow id="aiPersonalization" label="AI personalization" description="Allow AI to reference your records for personalized answers. You can turn this off anytime." checked={!!settings.aiPersonalization} onChange={(v) => set("aiPersonalization", v)} />
                  <SwitchRow id="familySharing" label="Family sharing" description="Allow designated family members to view shared information." checked={!!settings.familySharing} onChange={(v) => set("familySharing", v)} />
                  <SwitchRow id="publicProfile" label="Public profile" description="Make your profile discoverable. Off by default — recommended." checked={!!settings.publicProfile} onChange={(v) => set("publicProfile", v)} />
                </div>
                <Alert className="mt-4 border-primary/25 bg-primary/5">
                  <Info />
                  <AlertDescription className="text-xs">
                    Your health data is never sold. AI responses cite your records as sources, and
                    you can export or delete your data at any time.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Lock className="size-5 text-primary" /> Security
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="divide-y">
                  <SwitchRow id="twoFactor" label="Two-factor authentication" description="Require a second code when signing in on new devices." checked={!!settings.twoFactor} onChange={(v) => set("twoFactor", v)} />
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button variant="outline" onClick={() => toast.add({ title: "Password reset link sent to your email (demo)", type: "success" })}>
                    Change password
                  </Button>
                  <Button variant="outline" onClick={() => toast.add({ title: "Active sessions: 1 (this device)", type: "success" })}>
                    View active sessions
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Sessions are encrypted and expire after 7 days. Sign out of shared devices after use.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="data">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Database className="size-5 text-primary" /> Data management
                </CardTitle>
                <CardDescription>
                  You own your data. Export a copy or request deletion at any time.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button variant="outline" onClick={() => toast.add({ title: "Data export prepared (demo)", type: "success" })}>
                    Export my data
                  </Button>
                  <Button variant="destructive" onClick={() => toast.add({ title: "Deletion request received. This demo keeps your data intact.", type: "success" })}>
                    Delete my data
                  </Button>
                </div>
                <p className="rounded-lg bg-muted/60 p-4 text-xs leading-relaxed text-muted-foreground">
                  Demo note: data is stored locally in your browser with fictional records. Export
                  and deletion are simulated in this experience.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
