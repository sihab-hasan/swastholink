import Link from "next/link";
import { Icon } from "@/components/ui/icon";

const features = [
  { icon: "folder" as const, title: "Your records, together", text: "Keep test results, prescriptions, and care notes organized and ready when you need them." },
  { icon: "users" as const, title: "Care that connects", text: "Bring your health story to every appointment and keep the people you trust in the loop." },
  { icon: "sparkles" as const, title: "Clarity for what’s next", text: "Turn your health information into simple, helpful next steps — at your own pace." },
];

export default function HomePage() {
  return (
    <main>
      <section className="landing-hero">
        <div className="landing-hero__inner">
          <div className="landing-hero__copy">
            <div className="eyebrow-pill"><span className="eyebrow-pill__dot" /> A more connected kind of care</div>
            <h1>Your whole health story. <em>In one place.</em></h1>
            <p className="landing-hero__intro">Health care can feel like a lot to keep track of. SwasthoLink brings your records, care team, and next steps together — so you can focus on feeling your best.</p>
            <div className="landing-hero__actions">
              <Link className="button button--primary" href="/register">Create your free account <Icon name="arrow-right" size={18} /></Link>
              <Link className="button button--quiet" href="/about">Get to know us</Link>
            </div>
            <div className="landing-proof"><div className="avatar-stack"><span>AS</span><span>MR</span><span>JL</span><span>+</span></div><div><strong>Made for your real life</strong><small>Simple, supportive, and always yours.</small></div></div>
          </div>
          <div className="landing-hero__visual" aria-label="Preview of the SwasthoLink health dashboard">
            <div className="hero-orbit hero-orbit--one" /><div className="hero-orbit hero-orbit--two" />
            <div className="preview-card">
              <div className="preview-card__top"><span className="preview-greeting"><span className="preview-avatar">AM</span><span><small>Good morning,</small><strong>Amara Morgan</strong></span></span><span className="preview-status-badge"><i /> All synced</span></div>
              <div className="preview-welcome"><span className="preview-welcome__spark"><Icon name="sparkles" size={17} /></span><div><strong>You’re doing great, Amara</strong><small>Your health is moving in a positive direction.</small></div></div>
              <div className="preview-stat-row">
                <div className="preview-stat"><span className="preview-stat__label"><span className="mini-dot mini-dot--mint" /> Heart rate</span><strong>72 <small>bpm</small></strong><div className="mini-chart"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div></div>
                <div className="preview-stat"><span className="preview-stat__label"><span className="mini-dot mini-dot--blue" /> Blood pressure</span><strong>118/76 <small>mmHg</small></strong><span className="preview-stat__tag">In healthy range</span></div>
              </div>
              <div className="preview-next"><span className="preview-next__icon"><Icon name="calendar" size={17} /></span><span><small>UP NEXT · THURSDAY, MAY 22</small><strong>Annual wellness visit</strong></span><Icon name="chevron-right" size={17} /></div>
            </div>
            <div className="floating-note floating-note--care"><span className="floating-note__icon"><Icon name="shield" size={18} /></span><span><strong>Always in your hands</strong><small>Your health, your say.</small></span></div>
            <div className="floating-note floating-note--score"><span className="score-ring"><Icon name="heart" size={16} /></span><span><strong>All in one place</strong><small>One calmer health journey</small></span></div>
          </div>
        </div>
        <div className="landing-hero__bottom"><span><Icon name="shield" size={16} /> Private by design</span><span><Icon name="heart" size={16} /> Built around you</span><span><Icon name="users" size={16} /> Care that feels connected</span></div>
      </section>

      <section className="feature-section section-wrap">
        <div className="section-heading"><div><span className="section-kicker">A little more peace of mind</span><h2>Everything you need to feel <em>in control.</em></h2></div><p>Less time searching for answers. More time feeling supported through every part of your health journey.</p></div>
        <div className="feature-grid">{features.map((feature, index) => <article className="feature-card" key={feature.title}><span className={`feature-card__icon feature-card__icon--${index + 1}`}><Icon name={feature.icon} size={22} /></span><h3>{feature.title}</h3><p>{feature.text}</p><Link href={index === 0 ? "/medical-records" : "/about"}>Explore <Icon name="arrow-right" size={16} /></Link></article>)}</div>
      </section>

      <section className="landing-callout"><div className="landing-callout__leaf landing-callout__leaf--one" /><div className="landing-callout__leaf landing-callout__leaf--two" /><div className="landing-callout__content"><span className="section-kicker section-kicker--light">A better way to be in the know</span><h2>Feel more at home<br />in your health.</h2><p>Start with what matters to you. We’ll help you make sense of the rest.</p><Link className="button button--white" href="/register">Let’s get started <Icon name="arrow-right" size={17} /></Link></div><div className="callout-note"><span className="callout-note__heart"><Icon name="heart" size={22} /></span><strong>One small step at a time.</strong><span>Your journey is your own.</span></div></section>
      <section className="closing-note"><Icon name="heart-pulse" size={22} /><p>Care is a journey. <strong>You don’t have to navigate it alone.</strong></p><Link href="/faq">Learn how SwasthoLink works <Icon name="arrow-right" size={16} /></Link></section>
    </main>
  );
}
