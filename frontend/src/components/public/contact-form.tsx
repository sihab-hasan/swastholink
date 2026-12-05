"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/icon";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }
  if (sent) {
    return (
      <div className="form-success">
        <span className="form-success__icon">
          <Icon name="circle-check" size={26} />
        </span>
        <h2>Message received</h2>
        <p>
          Thank you for reaching out to SwasthoLink. Your inquiry has been logged for this preview session.
        </p>
        <button type="button" className="text-link button-reset" onClick={() => setSent(false)}>
          Send another message <Icon name="arrow-right" size={16} />
        </button>
      </div>
    );
  }
  return <form className="contact-form" onSubmit={handleSubmit}><div className="form-field-row"><label className="form-field"><span>Your name</span><input required name="name" placeholder="e.g. Amara Morgan" /></label><label className="form-field"><span>Email address</span><input required name="email" type="email" placeholder="you@example.com" /></label></div><label className="form-field"><span>What can we help with?</span><select name="topic" defaultValue="general"><option value="general">General question</option><option value="account">My account</option><option value="privacy">Privacy and security</option><option value="feedback">Share feedback</option></select></label><label className="form-field"><span>Your message</span><textarea required name="message" rows={5} placeholder="Tell us a little about what you need..." /></label><button className="button button--primary" type="submit">Send message <Icon name="arrow-right" size={17} /></button><small className="form-note">Please don’t include personal medical information in this form.</small></form>;
}
