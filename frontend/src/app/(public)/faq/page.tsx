import { FaqSection } from "@/components/marketing/faq-section";
import { Card, CardContent } from "@/components/ui";

const FAQS = [
  { q: "Is SwasthoLink a replacement for my doctor?", a: "No. SwasthoLink helps you organize records, understand general information, and prepare for appointments. It does not diagnose conditions, prescribe treatment, or replace professional medical advice. Always consult a qualified healthcare professional for medical decisions." },
  { q: "What can the AI Assistant do?", a: "It can summarize your medications, explain what lab tests generally measure, help you find documents, prepare questions for your doctor, and surface your allergies and emergency information. Every response includes sources and safety messaging." },
  { q: "Is my health data private?", a: "Yes. Your data is stored securely with encrypted connections, and you control consent and sharing. In this demonstration, all data is fictional and stored locally in your browser." },
  { q: "Can I use SwasthoLink on my phone?", a: "Yes. The platform is fully responsive. Critical workflows — emergency information, prescriptions, appointments, and records — are designed mobile-first." },
  { q: "How do I add my medical records?", a: "Sign in, go to Medical Records, and use the Add record form to enter document details. You can also add prescriptions, lab reports, medications, and appointments — everything stays interconnected." },
  { q: "What should I do in a medical emergency?", a: "Call your local emergency number immediately. The Emergency page in SwasthoLink shows your blood group, allergies, conditions, medications, and contacts so first responders can help faster — but it is not a substitute for emergency services." },
  { q: "Can I manage my family's health information?", a: "Yes. The Family Health section lets you organize family medical history with clear relationship labels and condition history, so hereditary risks are easier to discuss with your doctor." },
  { q: "Is this a real medical service?", a: "This is a demonstration experience built for a hackathon, using fictional data. It is not a medical device and should not be used for clinical decisions." },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-bold tracking-widest text-primary uppercase">FAQ</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Frequently asked questions</h1>
      <p className="mt-4 text-muted-foreground">
        Everything you need to know about SwasthoLink, privacy, and safe use.
      </p>

      <div className="mt-10">
        <FaqSection items={FAQS} moreHref="/contact" moreLabel="Still have questions? Contact us" />
      </div>

      <Card className="mt-8 border-primary/20 bg-primary/5">
        <CardContent className="py-6 text-center">
          <p className="font-semibold">Still have questions?</p>
          <p className="mt-1 text-sm text-muted-foreground">Reach out and we&apos;ll help you get started.</p>
        </CardContent>
      </Card>
    </div>
  );
}
