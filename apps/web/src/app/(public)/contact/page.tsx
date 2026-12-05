"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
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
  Textarea,
  toast,
} from "@/components/ui";

const CONTACT_ROWS = [
  { icon: Mail, t: "Email us", d: "hello@swastholink.com", s: "Replies within 1–2 business days" },
  { icon: Phone, t: "Call us", d: "+880 1700-000000", s: "Mon–Fri, 9am–6pm (GMT+6)" },
  { icon: MapPin, t: "Visit us", d: "Dhaka, Bangladesh", s: "Demo team — hackathon edition" },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "General question", message: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes("@") || !form.message.trim()) {
      setError("Please complete all fields with a valid email.");
      return;
    }
    setError("");
    setSent(true);
    toast.add({ title: "Message sent — we'll reply within 1–2 business days", type: "success" });
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-bold tracking-widest text-primary uppercase">Contact</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight">We&apos;d love to hear from you</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Questions about SwasthoLink, feedback, or partnership inquiries — send us a message.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card>
          <CardContent>
            {sent ? (
              <div className="flex flex-col items-center py-10 text-center">
                <span className="flex size-14 items-center justify-center rounded-full bg-success/10 text-success">
                  <CheckCircle2 className="size-7" />
                </span>
                <h2 className="mt-4 text-xl font-bold">Message received</h2>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  Thanks, {form.name}. We&apos;ll reply to {form.email} shortly. For urgent medical
                  needs, please contact a healthcare professional or emergency services.
                </p>
                <Button
                  className="mt-6"
                  onClick={() => {
                    setSent(false);
                    setForm({ name: "", email: "", subject: "General question", message: "" });
                  }}
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <FieldGroup className="gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field>
                      <FieldLabel htmlFor="contact-name">Full name</FieldLabel>
                      <Input
                        id="contact-name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="contact-email">Email</FieldLabel>
                      <Input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                      />
                    </Field>
                  </div>
                  <Field>
                    <FieldLabel htmlFor="contact-subject">Subject</FieldLabel>
                    <Select value={form.subject} onValueChange={(v) => setForm({ ...form, subject: v ?? "General question" })}>
                      <SelectTrigger id="contact-subject" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {["General question", "Account help", "Privacy & data", "Partnership", "Feedback"].map((s) => (
                            <SelectItem key={s} value={s}>{s}</SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="contact-message">Message</FieldLabel>
                    <Textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="How can we help?"
                    />
                  </Field>
                  {error && <FieldError>{error}</FieldError>}
                  <div>
                    <Button type="submit">
                      <Send data-icon="inline-start" /> Send message
                    </Button>
                  </div>
                </FieldGroup>
              </form>
            )}
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4">
          {CONTACT_ROWS.map((c) => (
            <Card key={c.t}>
              <CardHeader>
                <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-primary">
                  <c.icon className="size-5" />
                </span>
                <CardTitle className="mt-3 text-base">{c.t}</CardTitle>
                <CardDescription className="font-semibold text-foreground">{c.d}</CardDescription>
                <CardDescription>{c.s}</CardDescription>
              </CardHeader>
            </Card>
          ))}
          <Alert variant="destructive" className="bg-destructive/5">
            <AlertDescription>
              <strong>Medical emergency?</strong> Call your local emergency number immediately.
              SwasthoLink is not an emergency service.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    </div>
  );
}
