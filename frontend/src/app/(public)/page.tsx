import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaqSection } from "@/components/marketing/faq-section";
import { buttonVariants } from "@/components/ui";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/reveal";

const FAQS = [
  {
    q: "Does SwasthoLink replace my doctor?",
    a: "No. It helps you organize records and understand general information. It does not diagnose or replace professional medical advice.",
  },
  {
    q: "Is this using real patient information?",
    a: "No. The names and health details shown here are fictional examples.",
  },
  {
    q: "What can I keep here?",
    a: "Medical records, prescriptions, lab reports, medication schedules, appointments, family history, and emergency details.",
  },
];

export default function LandingPage() {
  return (
    <div className="landing-page">
      <section className="landing-hero">
        <div className="landing-hero__inner">
          <Reveal className="landing-copy" trigger="load">
            <p className="landing-eyebrow">
              <span className="landing-eyebrow__mark" aria-hidden="true" />
              A clearer view between appointments
            </p>
            <h1 className="landing-title">
              Your health history,
              <em> ready for your next visit.</em>
            </h1>
            <p className="landing-intro">
              Find medical records, prescriptions, lab reports and follow-ups
              before you sit down with your doctor.
            </p>
            <div className="landing-actions">
              <Link
                href="/dashboard"
                className={cn(buttonVariants({ variant: "default", size: "lg" }), "landing-primary-button")}
              >
                Explore the dashboard <ArrowRight data-icon="inline-end" />
              </Link>
              <Link href="#product" className="landing-text-link">
                See what&apos;s inside <span aria-hidden="true">↓</span>
              </Link>
            </div>
          </Reveal>

          <Reveal className="landing-hero-art" variant="image" trigger="load" delay={100}>
            <div className="landing-note" aria-hidden="true">
              <span>Everything from</span>
              <strong>the last visit</strong>
            </div>
            <div className="dashboard-preview" aria-label="Sample SwasthoLink health overview for Ayesha Rahman">
              <div className="dashboard-preview__topline">
                <span className="preview-wordmark"><span aria-hidden="true">s</span> swastholink</span>
                <span className="preview-sample">EXAMPLE ACCOUNT</span>
              </div>
              <div className="dashboard-preview__body">
                <div className="preview-greeting">
                  <div>
                    <p className="preview-overline">YOUR HEALTH OVERVIEW</p>
                    <h2>Good morning, Ayesha</h2>
                    <p>Here&apos;s what you have on file.</p>
                  </div>
                  <span className="preview-initials" aria-hidden="true">AR</span>
                </div>

                <div className="preview-facts">
                  <div>
                    <span>Blood group</span>
                    <strong>B+</strong>
                  </div>
                  <div>
                    <span>Next visit</span>
                    <strong>Dr. Farhana Islam</strong>
                  </div>
                </div>

                <div className="preview-records">
                  <div className="preview-section-heading">
                    <strong>Recently added</strong>
                    <span>YOUR RECORDS</span>
                  </div>
                  <div className="preview-record-row">
                    <span className="document-stamp document-stamp--lab" aria-hidden="true">LAB</span>
                    <span className="preview-record-copy">
                      <strong>HbA1c &amp; Fasting Glucose</strong>
                      <span>BIRDEM Lab · 20 Oct 2025</span>
                    </span>
                    <span className="preview-row-arrow" aria-hidden="true">↗</span>
                  </div>
                  <div className="preview-record-row">
                    <span className="document-stamp document-stamp--note" aria-hidden="true">NOTE</span>
                    <span className="preview-record-copy">
                      <strong>Diabetes consultation</strong>
                      <span>Dr. Farhana Islam · 20 Oct 2025</span>
                    </span>
                    <span className="preview-row-arrow" aria-hidden="true">↗</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="medication-slip">
              <div className="medication-slip__heading">
                <span>ON YOUR PRESCRIPTION</span>
                <span className="slip-mark" aria-hidden="true">+</span>
              </div>
              <p><strong>Metformin</strong> <span>500 mg · twice daily</span></p>
              <p><strong>Losartan</strong> <span>50 mg · once daily</span></p>
              <small>Dr. Farhana Islam · 20 Oct 2025</small>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="landing-ribbon" aria-label="What SwasthoLink keeps together">
        <Reveal className="landing-ribbon__inner" stagger>
          <p>One place for the details that travel with you</p>
          <ul>
            <li data-reveal-item>Medical records</li>
            <li data-reveal-item>Prescriptions</li>
            <li data-reveal-item>Lab reports</li>
            <li data-reveal-item>Appointments</li>
            <li data-reveal-item>Emergency information</li>
          </ul>
        </Reveal>
      </section>

      <section className="landing-story" id="how-it-works">
        <Reveal className="landing-story__heading" variant="left">
          <p className="landing-eyebrow">The problem is familiar</p>
          <h2>A report in your inbox. A prescription in a drawer. A date you meant to remember.</h2>
        </Reveal>
        <Reveal className="landing-story__body" variant="right" stagger>
          <p>
            SwasthoLink brings those pieces into one record. Keep the original
            document, see the important details at a glance, and bring the right
            questions to your next visit.
          </p>
          <ol className="landing-steps">
            <li data-reveal-item>
              <span>01</span>
              <div><strong>Add what you have</strong><p>Enter a visit, prescription or lab result in a few fields.</p></div>
            </li>
            <li data-reveal-item>
              <span>02</span>
              <div><strong>Find it when you need it</strong><p>Browse records by type, provider or date.</p></div>
            </li>
            <li data-reveal-item>
              <span>03</span>
              <div><strong>Take a clearer list to your doctor</strong><p>See medicines, results and follow-ups together.</p></div>
            </li>
          </ol>
        </Reveal>
      </section>

      <section className="landing-product" id="product">
        <Reveal className="landing-product__heading" variant="right">
          <div>
            <p className="landing-eyebrow">A closer look</p>
            <h2>Useful details, kept with their source.</h2>
          </div>
          <p>
            Open the original record, check what a prescription says, or read a
            plain-language note beside a lab result.
          </p>
        </Reveal>

        <Reveal className="product-showcase" stagger>
          <article className="lab-preview" data-reveal-item>
            <div className="lab-preview__top">
              <div>
                <p className="screen-label">LAB REPORT · EXAMPLE</p>
                <h3>HbA1c &amp; Fasting Glucose</h3>
                <p>BIRDEM Lab <span>·</span> 20 Oct 2025</p>
              </div>
              <span className="paper-clip" aria-hidden="true">PDF</span>
            </div>
            <div className="lab-results">
              <div className="lab-result lab-result--flagged">
                <div className="lab-result__title">
                  <strong>HbA1c</strong>
                  <span>Above reference</span>
                </div>
                <div className="lab-result__value">
                  <strong>7.1 <small>%</small></strong>
                  <span>Lab reference: &lt; 5.7%</span>
                </div>
              </div>
              <div className="lab-result">
                <div className="lab-result__title">
                  <strong>Fasting glucose</strong>
                  <span>Above reference</span>
                </div>
                <div className="lab-result__value">
                  <strong>118 <small>mg/dL</small></strong>
                  <span>Lab reference: 70–99 mg/dL</span>
                </div>
              </div>
            </div>
            <div className="lab-explanation">
              <div className="explanation-heading">
                <span className="explanation-mark" aria-hidden="true">i</span>
                <span>Plain-language note</span>
                <small>ABOUT THIS RESULT</small>
              </div>
              <p>
                Both values are above the reference ranges printed by the lab.
                A result on its own cannot explain why. Review it with your
                clinician, who can consider your health history.
              </p>
              <span className="explanation-source">Based on the BIRDEM report · Not a diagnosis</span>
            </div>
          </article>

          <div className="product-side">
            <article className="records-preview" data-reveal-item>
              <div className="small-screen-heading">
                <div><p className="screen-label">YOUR LIBRARY</p><h3>Medical records</h3></div>
                <span className="record-count">05 ITEMS</span>
              </div>
              <div className="record-list-row">
                <span className="document-stamp document-stamp--imaging" aria-hidden="true">IMG</span>
                <span><strong>Chest X-Ray Report</strong><small>Evercare Hospital · 02 Nov 2025</small></span>
              </div>
              <div className="record-list-row">
                <span className="document-stamp document-stamp--note" aria-hidden="true">NOTE</span>
                <span><strong>Diabetes consultation</strong><small>Dr. Farhana Islam · 20 Oct 2025</small></span>
              </div>
              <div className="record-list-row">
                <span className="document-stamp document-stamp--lab" aria-hidden="true">LAB</span>
                <span><strong>Complete blood count</strong><small>Evercare Hospital · 02 Nov 2025</small></span>
              </div>
            </article>

            <article className="prescription-preview" data-reveal-item>
              <div className="prescription-preview__top">
                <div>
                  <p className="screen-label">PRESCRIPTION · ACTIVE</p>
                  <h3>Dr. Farhana Islam</h3>
                  <p>MBBS, FCPS (Medicine) · 20 Oct 2025</p>
                </div>
                <span className="prescription-seal" aria-hidden="true">Rx</span>
              </div>
              <div className="prescription-med">
                <span className="dose-dot dose-dot--rust" aria-hidden="true" />
                <div><strong>Metformin</strong><small>500 mg · Twice daily</small></div>
                <span className="dose-time">08:00&nbsp; / &nbsp;20:00</span>
              </div>
              <div className="prescription-med">
                <span className="dose-dot dose-dot--green" aria-hidden="true" />
                <div><strong>Losartan</strong><small>50 mg · Once daily</small></div>
                <span className="dose-time">08:00</span>
              </div>
              <p className="prescription-note">“Take Metformin with food.” <span>From prescription note</span></p>
            </article>
          </div>
        </Reveal>
        <p className="showcase-caption">Example profile · Ayesha Rahman</p>
      </section>

      <section className="landing-ai">
        <div className="landing-ai__stamp" aria-hidden="true">A<br />I</div>
        <Reveal className="landing-ai__copy" variant="left">
          <p className="landing-eyebrow">A careful assistant</p>
          <h2>Helpful context. Clear limits.</h2>
          <p>
            Ask what a test generally measures or find a medicine in your
            records. Answers point back to their sources and do not diagnose,
            prescribe or replace your clinician.
          </p>
        </Reveal>
        <Reveal className="landing-ai__sample" variant="right">
          <span>YOU ASKED</span>
          <p>“What does HbA1c measure?”</p>
          <hr />
          <span>FROM YOUR LAB REPORT</span>
          <p>“This report lists HbA1c as 7.1%. I can explain what the test measures, but your clinician should interpret your result.”</p>
        </Reveal>
      </section>

      <Reveal
        className="landing-portals"
        role="region"
        aria-label="Explore SwasthoLink by role"
        stagger
      >
        <article className="landing-portal-card landing-portal-card--patient" data-reveal-item>
          <p className="landing-eyebrow">For patients</p>
          <h2>Looking for the right specialist?</h2>
          <p>
            Preview a specialty suggestion, then browse sample clinicians by
            hospital, area and availability.
          </p>
          <Link href="/find-doctor" className="landing-portal-link">
            Find a doctor <ArrowRight aria-hidden="true" />
          </Link>
        </article>
        <article className="landing-portal-card landing-portal-card--hospital" data-reveal-item>
          <p className="landing-eyebrow">For hospital teams</p>
          <h2>Keep the front desk and care team in sync.</h2>
          <p>
            Review appointments, move the sample queue forward and update
            clinician availability in a separate workspace.
          </p>
          <Link href="/hospital" className="landing-portal-link">
            Open hospital portal <ArrowRight aria-hidden="true" />
          </Link>
        </article>
      </Reveal>

      <section className="landing-faq" id="faq">
        <Reveal className="landing-faq__heading" variant="left">
          <p className="landing-eyebrow">Before you explore</p>
          <h2>Good to know.</h2>
        </Reveal>
        <Reveal className="landing-faq__content" variant="right">
          <FaqSection items={FAQS} />
        </Reveal>
      </section>

      <section className="landing-cta">
        <Reveal variant="left">
          <p className="landing-eyebrow">Take a look around</p>
          <h2>See your records in context.</h2>
          <p>See how records, prescriptions and lab results work together.</p>
        </Reveal>
        <Link
          href="/dashboard"
          className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "landing-cta__button")}
        >
          Open the dashboard <ArrowRight data-icon="inline-end" />
        </Link>
      </section>
    </div>
  );
}
