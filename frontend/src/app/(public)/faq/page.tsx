import Link from "next/link";
import { Icon } from "@/components/ui/icon";

const questions = [
  { q: "What is SwasthoLink?", a: "SwasthoLink is a patient-first health portal that helps you keep health information, appointments, and care notes together in one easy-to-use place." },
  { q: "Is SwasthoLink a replacement for my doctor?", a: "Not at all. SwasthoLink is a companion to the care you receive from licensed professionals. It helps you stay organized and prepared, but it does not diagnose or replace medical advice." },
  { q: "Can I share information with my care team?", a: "You’re in control of what you share. The portal is designed to help you keep your information organized and make it easier to bring the right details to your appointments." },
  { q: "How do I add a medical record?", a: "From your dashboard, choose Medical records and select Add a record. You can organize records by type and date so they’re easy to find again." },
  { q: "Is my health information private?", a: "Privacy is central to the SwasthoLink experience. This frontend demo uses sample information only and does not connect to a backend or store real health data." },
  { q: "What if I need urgent medical help?", a: "SwasthoLink is not an emergency service. If you may be having a medical emergency, contact your local emergency number or go to the nearest emergency department." },
];

export default function FaqPage() {
  return <main className="public-page"><section className="public-page-hero public-page-hero--compact"><span className="section-kicker">Good questions, clear answers</span><h1>A little more <em>clarity.</em></h1><p>Here are a few things people often want to know about SwasthoLink.</p></section><section className="faq-layout section-wrap"><div className="faq-intro"><span className="feature-card__icon feature-card__icon--2"><Icon name="message" size={21} /></span><h2>We’re here to help.</h2><p>Can’t find what you’re looking for? Send us a note and we’ll point you in the right direction.</p><Link className="text-link" href="/contact">Talk to our team <Icon name="arrow-right" size={16} /></Link></div><div className="faq-list">{questions.map((item, index) => <details className="faq-item" key={item.q} open={index === 0}><summary><span>{item.q}</span><span className="faq-chevron"><Icon name="chevron-down" size={17} /></span></summary><p>{item.a}</p></details>)}</div></section><section className="simple-cta"><h2>Ready to bring your health story <em>together?</em></h2><Link className="button button--primary" href="/register">Create your account <Icon name="arrow-right" size={17} /></Link></section></main>;
}
