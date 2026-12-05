"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";

const vitals = [
  {
    icon: "heart-pulse" as const,
    label: "Resting heart rate",
    value: "72",
    unit: "bpm",
    note: "Last checked · May 12",
    color: "coral",
    badge: "In range",
  },
  {
    icon: "activity" as const,
    label: "Blood pressure",
    value: "118/76",
    unit: "mmHg",
    note: "Last checked · May 12",
    color: "blue",
    badge: "Optimal",
  },
  {
    icon: "user" as const,
    label: "Body mass index",
    value: "22.4",
    unit: "kg/m²",
    note: "Last updated · May 12",
    color: "purple",
    badge: "Healthy range",
  },
];

const actions = [
  { label: "Upload a record", href: "/medical-records", icon: "upload" as const, color: "green" },
  { label: "Book an appointment", href: "/appointments", icon: "calendar" as const, color: "blue" },
  { label: "Ask your assistant", href: "/ai-assistant", icon: "sparkles" as const, color: "peach" },
  { label: "View medications", href: "/medications", icon: "pill" as const, color: "lavender" },
];

type PeriodKey = "this-week" | "last-week";

const activityPeriods: Record<
  PeriodKey,
  {
    label: string;
    average: string;
    trend: string;
    days: { d: string; steps: number; h: number; highlight?: boolean }[];
  }
> = {
  "this-week": {
    label: "This week",
    average: "6,840 steps",
    trend: "+8.2%",
    days: [
      { d: "Mon", steps: 4520, h: 45 },
      { d: "Tue", steps: 6640, h: 66 },
      { d: "Wed", steps: 5310, h: 53 },
      { d: "Thu", steps: 7820, h: 78 },
      { d: "Fri", steps: 6050, h: 60 },
      { d: "Sat", steps: 8840, h: 88, highlight: true },
      { d: "Sun", steps: 7020, h: 70 },
    ],
  },
  "last-week": {
    label: "Last week",
    average: "6,320 steps",
    trend: "+4.1%",
    days: [
      { d: "Mon", steps: 5100, h: 51 },
      { d: "Tue", steps: 5900, h: 59 },
      { d: "Wed", steps: 6200, h: 62 },
      { d: "Thu", steps: 6800, h: 68 },
      { d: "Fri", steps: 5400, h: 54 },
      { d: "Sat", steps: 7650, h: 77, highlight: true },
      { d: "Sun", steps: 7190, h: 72 },
    ],
  },
};

export function DashboardHome() {
  const [period, setPeriod] = useState<PeriodKey>("this-week");
  const [periodMenuOpen, setPeriodMenuOpen] = useState(false);

  const today = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());

  const activeActivity = activityPeriods[period];
  const score = 84;
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (score / 100) * circumference;

  return (
    <div className="dashboard-page">
      <div className="page-heading-row dashboard-heading">
        <div>
          <span className="page-eyebrow">{today}</span>
          <h1>Good morning, Amara</h1>
          <p>Here is a clear overview of your recent health markers and upcoming care.</p>
        </div>
        <button type="button" className="button button--outline button--download" onClick={() => window.print()}>
          <Icon name="download" size={16} /> Export summary
        </button>
      </div>

      <section className="wellness-banner">
        <div className="wellness-banner__content">
          <span className="wellness-label">
            <span /> WELLNESS OVERVIEW
          </span>
          <h2>
            Steady progress.
            <br />
            <em>Keep it up, Amara.</em>
          </h2>
          <p>
            Your recent vitals, lab results, and weekly movement are tracking consistently within your target ranges.
          </p>
          <Link className="banner-link" href="/health-insights">
            View health insights <Icon name="arrow-right" size={15} />
          </Link>
        </div>
        <div className="wellness-banner__art">
          <div className="wellness-score">
            <div className="score-gauge" role="img" aria-label="Wellness score 84 out of 100">
              <svg viewBox="0 0 108 108">
                <circle className="score-gauge__track" cx="54" cy="54" r={radius} />
                <circle
                  className="score-gauge__fill"
                  cx="54"
                  cy="54"
                  r={radius}
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                />
              </svg>
              <div className="score-gauge__value">
                <strong>{score}</strong>
                <small>/ 100</small>
              </div>
            </div>
            <strong>Wellness index</strong>
            <small>Up 8 pts this month</small>
          </div>
          <span className="banner-leaf banner-leaf--one" />
          <span className="banner-leaf banner-leaf--two" />
          <span className="banner-sun" />
        </div>
      </section>

      <div className="dashboard-section-title">
        <div>
          <h2>Health at a glance</h2>
          <p>Your most recent clinical markers</p>
        </div>
        <Link className="text-link" href="/health-profile">
          Full health profile <Icon name="arrow-right" size={15} />
        </Link>
      </div>

      <div className="vitals-grid">
        {vitals.map((item) => (
          <article className="vital-card" key={item.label}>
            <div className={`vital-card__icon vital-card__icon--${item.color}`}>
              <Icon name={item.icon} size={20} />
            </div>
            <span className="vital-card__label">{item.label}</span>
            <span className="vital-card__badge">{item.badge}</span>
            <strong className="vital-card__value">
              {item.value}
              {item.unit && <small>{item.unit}</small>}
            </strong>
            <span className="vital-card__note">
              <i />
              {item.note}
            </span>
          </article>
        ))}
      </div>

      <div className="dashboard-columns">
        <section className="dashboard-card activity-card">
          <div className="card-heading">
            <div>
              <h2>Weekly activity</h2>
              <p>Daily step count vs. 10,000-step benchmark</p>
            </div>
            <div className="period-select-wrap">
              <button
                type="button"
                className="period-select"
                aria-label="Activity period"
                aria-expanded={periodMenuOpen}
                onClick={() => setPeriodMenuOpen((open) => !open)}
              >
                {activeActivity.label} <Icon name="chevron-down" size={14} />
              </button>
              {periodMenuOpen && (
                <div className="period-menu" role="menu">
                  {(Object.keys(activityPeriods) as PeriodKey[]).map((key) => (
                    <button
                      type="button"
                      key={key}
                      role="menuitem"
                      className={period === key ? "is-selected" : undefined}
                      onClick={() => {
                        setPeriod(key);
                        setPeriodMenuOpen(false);
                      }}
                    >
                      <span>{activityPeriods[key].label}</span>
                      {period === key && <Icon name="check" size={14} />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="activity-chart">
            <div className="chart-grid">
              <span>10k</span>
              <span>7.5k</span>
              <span>5k</span>
              <span>2.5k</span>
              <span>0</span>
            </div>
            <div className="chart-bars">
              {activeActivity.days.map((day) => (
                <div className="chart-day" key={day.d}>
                  <div className="chart-bar-track">
                    <span
                      tabIndex={0}
                      className={day.highlight ? "chart-bar chart-bar--highlight" : "chart-bar"}
                      style={{ height: `${day.h}%` }}
                      aria-label={`${day.d}: ${day.steps.toLocaleString()} steps`}
                    >
                      <span className="chart-tooltip">{day.steps.toLocaleString()}</span>
                    </span>
                  </div>
                  <span>{day.d}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="activity-summary">
            <span className="activity-summary__icon">
              <Icon name="activity" size={18} />
            </span>
            <span>
              <strong>{activeActivity.average}</strong>
              <small>Daily average · {activeActivity.label.toLowerCase()}</small>
            </span>
            <span className="activity-summary__trend">
              <Icon name="arrow-up-right" size={14} /> {activeActivity.trend}
            </span>
          </div>
        </section>

        <section className="dashboard-card appointment-card">
          <div className="card-heading">
            <div>
              <h2>Upcoming visit</h2>
              <p>Next scheduled appointment</p>
            </div>
            <Link href="/appointments" className="small-arrow-link" aria-label="View appointments">
              <Icon name="arrow-up-right" size={17} />
            </Link>
          </div>
          <div className="appointment-feature">
            <div className="appointment-date">
              <strong>22</strong>
              <span>MAY</span>
            </div>
            <div className="appointment-details">
              <span className="appointment-type">Annual check-up</span>
              <strong>Dr. Priya Shah</strong>
              <small>Primary care · Greenway Medical</small>
            </div>
          </div>
          <div className="appointment-meta">
            <span>
              <Icon name="clock" size={15} /> 10:30 AM – 11:15 AM
            </span>
            <span>
              <Icon name="map-pin" size={15} /> In person
            </span>
          </div>
          <Link className="button button--outline button--full" href="/appointments">
            View appointment details <Icon name="arrow-right" size={15} />
          </Link>
        </section>
      </div>

      <section className="dashboard-card quick-actions-card">
        <div className="card-heading">
          <div>
            <h2>Quick actions</h2>
            <p>Jump straight to common tasks in your portal</p>
          </div>
          <span className="soft-icon">
            <Icon name="sparkles" size={18} />
          </span>
        </div>
        <div className="quick-actions-grid">
          {actions.map((action) => (
            <Link className="quick-action" href={action.href} key={action.label}>
              <span className={`quick-action__icon quick-action__icon--${action.color}`}>
                <Icon name={action.icon} size={18} />
              </span>
              <span>{action.label}</span>
              <Icon name="arrow-right" size={15} />
            </Link>
          ))}
        </div>
      </section>

      <div className="dashboard-footnote">
        <Icon name="info" size={15} />
        <span>
          This dashboard provides an informational overview, not medical advice. Reach out to your care team for clinical guidance.
        </span>
        <Link href="/faq">Learn more</Link>
      </div>
    </div>
  );
}
