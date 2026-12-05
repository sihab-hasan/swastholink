import Link from "next/link";
import { Icon } from "@/components/ui/icon";

const values = [
  { icon: "heart" as const, title: "People before paperwork", text: "Your health story belongs to you. We make it easier to understand, organize, and share on your terms." },
  { icon: "shield" as const, title: "Trust, built in", text: "Privacy and clear choices are part of the experience from the very first step — not an afterthought." },
  { icon: "users" as const, title: "Better, together", text: "Care works best when people can work together. We help your trusted care circle stay connected." },
];

export default function AboutPage() {
  return (
    <main className="public-page">
      <section className="public-page-hero public-page-hero--about"><span className="section-kicker">A little about us</span><h1>Health care should feel <em>more human.</em></h1><p>We believe everyone deserves to feel informed, included, and at home in their own health journey.</p><div className="about-hero-art"><span className="about-hero-art__circle"><Icon name="heart-pulse" size={46} /></span><span className="about-art-dot about-art-dot--one" /><span className="about-art-dot about-art-dot--two" /><span className="about-art-label">Care, connected.</span></div></section>
      <section className="about-story section-wrap"><div className="about-story__marker"><span>01</span><i /></div><div><span className="section-kicker">Why SwasthoLink</span><h2>We’re here to make the complicated feel <em>a little clearer.</em></h2><p>Between appointments, test results, and questions that come up later, it can be hard to keep the whole picture in view. SwasthoLink is designed to bring those pieces together in a place that feels calm, useful, and truly yours.</p><p>Not another thing to keep up with. A little more support for the life you’re already living.</p><Link className="text-link" href="/faq">See how it works <Icon name="arrow-right" size={16} /></Link></div></section>
      <section className="values-section"><div className="section-wrap"><div className="section-heading section-heading--center"><div><span className="section-kicker">What matters to us</span><h2>Care starts with <em>connection.</em></h2></div></div><div className="feature-grid">{values.map((value) => <article key={value.title} className="feature-card feature-card--soft"><span className="feature-card__icon feature-card__icon--1"><Icon name={value.icon} size={21} /></span><h3>{value.title}</h3><p>{value.text}</p></article>)}</div></div></section>
      <section className="simple-cta"><h2>Let’s make your health feel <em>more connected.</em></h2><Link className="button button--primary" href="/register">Get started <Icon name="arrow-right" size={17} /></Link></section>
    </main>
  );
}
