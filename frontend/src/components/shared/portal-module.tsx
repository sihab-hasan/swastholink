"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useTheme } from "@/components/shared/theme-provider";
import { Icon, type IconName } from "@/components/ui/icon";

export type PortalSectionKey =
  | "health-profile"
  | "medical-records"
  | "prescriptions"
  | "lab-reports"
  | "appointments"
  | "medications"
  | "health-timeline"
  | "family-health"
  | "health-insights"
  | "emergency"
  | "settings";

type Tone = "green" | "blue" | "amber" | "rose" | "purple" | "neutral";
type PortalRecord = {
  title: string;
  subtitle: string;
  detail: string;
  date: string;
  category: string;
  status: string;
  tone: Tone;
  icon: IconName;
  iconTone: Tone;
  value?: string;
  summary?: string;
};
type ModuleStat = { value: string; label: string; icon: IconName; tone: Tone };
type ModuleConfig = {
  title: string;
  description: string;
  eyebrow: string;
  action: string;
  actionIcon: IconName;
  modalTitle: string;
  modalHint: string;
  inputLabel: string;
  placeholder: string;
  filters: string[];
  stats?: ModuleStat[];
  records: PortalRecord[];
};

const modules: Record<PortalSectionKey, ModuleConfig> = {
  "health-profile": {
    title: "Your health profile",
    eyebrow: "Patient summary",
    description: "Core clinical details that help your care team understand your baseline.",
    action: "Edit profile",
    actionIcon: "edit",
    modalTitle: "Update contact & care details",
    modalHint: "Update your preferred pharmacy or contact note for your profile summary.",
    inputLabel: "Preferred pharmacy",
    placeholder: "e.g. Greenway Pharmacy",
    filters: [],
    stats: [
      { value: "4", label: "Conditions tracked", icon: "heart-pulse", tone: "green" },
      { value: "2", label: "Known allergies", icon: "warning", tone: "amber" },
      { value: "A+", label: "Blood type", icon: "activity", tone: "rose" },
      { value: "May 12", label: "Last updated", icon: "clock", tone: "blue" },
    ],
    records: [],
  },
  "medical-records": {
    title: "Medical records",
    eyebrow: "Clinical archive",
    description: "Visit summaries, imaging studies, and key clinical documents in one organized space.",
    action: "Add record",
    actionIcon: "upload",
    modalTitle: "Add a medical record",
    modalHint: "Log a new clinical document or visit summary to your personal archive.",
    inputLabel: "Record title",
    placeholder: "e.g. Annual physical summary",
    filters: ["All", "Visits", "Imaging", "Documents"],
    stats: [
      { value: "12", label: "Records saved", icon: "file", tone: "green" },
      { value: "3", label: "Added this month", icon: "clock", tone: "blue" },
      { value: "4", label: "Care providers", icon: "users", tone: "purple" },
      { value: "100%", label: "Organized", icon: "folder", tone: "amber" },
    ],
    records: [
      {
        title: "Annual wellness visit",
        subtitle: "Greenway Medical · Dr. Priya Shah",
        detail: "Visit summary",
        date: "May 12, 2025",
        category: "Visits",
        status: "Reviewed",
        tone: "green",
        icon: "stethoscope",
        iconTone: "green",
        summary:
          "Routine preventive check-in. Blood pressure and resting heart rate within normal limits; annual blood panel ordered.",
      },
      {
        title: "Chest X-ray",
        subtitle: "Greenway Imaging Center",
        detail: "Imaging report",
        date: "Apr 28, 2025",
        category: "Imaging",
        status: "Reviewed",
        tone: "green",
        icon: "flask",
        iconTone: "blue",
        summary: "Clear lung fields and normal cardiac silhouette. No acute cardiopulmonary findings reported.",
      },
      {
        title: "Immunization record",
        subtitle: "Updated by Amara Morgan",
        detail: "Health document",
        date: "Apr 14, 2025",
        category: "Documents",
        status: "On file",
        tone: "blue",
        icon: "shield",
        iconTone: "purple",
        summary: "Verified seasonal influenza and Tdap booster dates recorded for primary care file.",
      },
      {
        title: "Cardiology consultation",
        subtitle: "Lakeside Heart Clinic · Dr. Evan Chen",
        detail: "Visit summary",
        date: "Mar 22, 2025",
        category: "Visits",
        status: "Reviewed",
        tone: "green",
        icon: "heart-pulse",
        iconTone: "rose",
        summary: "Baseline EKG unremarkable. Continue routine moderate exercise and annual follow-up.",
      },
      {
        title: "Vision screening",
        subtitle: "Oak & Iris Optometry",
        detail: "Visit summary",
        date: "Feb 17, 2025",
        category: "Visits",
        status: "On file",
        tone: "blue",
        icon: "file",
        iconTone: "amber",
        summary: "Mild myopia prescription unchanged. Next routine exam scheduled for June.",
      },
    ],
  },
  prescriptions: {
    title: "Prescriptions",
    eyebrow: "Active therapy",
    description: "Review active prescriptions, prescribers, and upcoming refill dates.",
    action: "Request refill",
    actionIcon: "plus",
    modalTitle: "Request a prescription refill",
    modalHint: "Submit a refill request note for your care team to review.",
    inputLabel: "Medication name",
    placeholder: "e.g. Fluticasone nasal spray",
    filters: ["All", "Active", "Refill soon", "Completed"],
    stats: [
      { value: "3", label: "Active prescriptions", icon: "prescription", tone: "green" },
      { value: "1", label: "Refill coming up", icon: "clock", tone: "amber" },
      { value: "2", label: "Care providers", icon: "users", tone: "blue" },
      { value: "May 15", label: "Last reviewed", icon: "check", tone: "purple" },
    ],
    records: [
      {
        title: "Vitamin D3",
        subtitle: "1,000 IU · Once daily",
        detail: "Prescribed by Dr. Priya Shah",
        date: "Refill by Jun 18",
        category: "Active",
        status: "Active",
        tone: "green",
        icon: "pill",
        iconTone: "green",
        summary: "Take one softgel daily with a meal. 2 refills remaining at Greenway Pharmacy.",
      },
      {
        title: "Loratadine",
        subtitle: "10 mg · As needed",
        detail: "Prescribed by Dr. Evan Chen",
        date: "Refill by Jul 02",
        category: "Active",
        status: "Active",
        tone: "green",
        icon: "pill",
        iconTone: "blue",
        summary: "Use as needed for seasonal allergy symptoms, up to once daily.",
      },
      {
        title: "Fluticasone nasal spray",
        subtitle: "One spray · Once daily",
        detail: "Prescribed by Dr. Priya Shah",
        date: "Refill in 5 days",
        category: "Refill soon",
        status: "Refill soon",
        tone: "amber",
        icon: "pill",
        iconTone: "amber",
        summary: "0 refills remaining. Contact Greenway Medical prior to May 20 for renewal.",
      },
    ],
  },
  "lab-reports": {
    title: "Lab reports",
    eyebrow: "Diagnostics",
    description: "Track recent laboratory panels and flag items to discuss with your clinician.",
    action: "Add report",
    actionIcon: "upload",
    modalTitle: "Add a lab report",
    modalHint: "Log a test result entry to keep your diagnostic history together.",
    inputLabel: "Report name",
    placeholder: "e.g. Lipid panel",
    filters: ["All", "In range", "Review with care team"],
    stats: [
      { value: "8", label: "Reports on file", icon: "flask", tone: "blue" },
      { value: "2", label: "New this month", icon: "sparkles", tone: "purple" },
      { value: "6", label: "In healthy range", icon: "circle-check", tone: "green" },
      { value: "May 15", label: "Latest result", icon: "calendar", tone: "amber" },
    ],
    records: [
      {
        title: "Complete blood count",
        subtitle: "Greenway Lab · Dr. Priya Shah",
        detail: "CBC with differential",
        date: "May 15, 2025",
        category: "In range",
        status: "In range",
        tone: "green",
        icon: "flask",
        iconTone: "blue",
        value: "All values in range",
        summary: "WBC, RBC, hemoglobin, and platelet counts all within standard adult reference intervals.",
      },
      {
        title: "Lipid panel",
        subtitle: "Greenway Lab · Dr. Priya Shah",
        detail: "Cholesterol, HDL, LDL",
        date: "May 15, 2025",
        category: "In range",
        status: "In range",
        tone: "green",
        icon: "activity",
        iconTone: "green",
        value: "Optimal range",
        summary: "Total cholesterol 174 mg/dL, HDL 62 mg/dL, LDL 96 mg/dL, Triglycerides 80 mg/dL.",
      },
      {
        title: "Vitamin D",
        subtitle: "Greenway Lab · Dr. Priya Shah",
        detail: "25-hydroxy vitamin D",
        date: "May 15, 2025",
        category: "Review with care team",
        status: "Review together",
        tone: "amber",
        icon: "flask",
        iconTone: "amber",
        value: "Discuss at next visit",
        summary: "Result 26 ng/mL (slightly below 30 ng/mL target). Review daily supplementation at May 22 check-up.",
      },
      {
        title: "Thyroid function",
        subtitle: "Lakeside Diagnostics",
        detail: "TSH and free T4",
        date: "Mar 08, 2025",
        category: "In range",
        status: "In range",
        tone: "green",
        icon: "activity",
        iconTone: "purple",
        value: "All values in range",
        summary: "TSH 1.9 mIU/L and free T4 1.2 ng/dL, indicating normal thyroid function.",
      },
    ],
  },
  appointments: {
    title: "Appointments",
    eyebrow: "Care schedule",
    description: "Manage upcoming visits, telehealth check-ins, and past consultation summaries.",
    action: "Book appointment",
    actionIcon: "plus",
    modalTitle: "Request an appointment",
    modalHint: "Add a visit request to your schedule with preferred provider or reason.",
    inputLabel: "Visit reason or provider",
    placeholder: "e.g. Annual check-up with primary care",
    filters: ["All", "Upcoming", "Completed"],
    stats: [
      { value: "2", label: "Upcoming visits", icon: "calendar", tone: "blue" },
      { value: "6", label: "Visits this year", icon: "stethoscope", tone: "green" },
      { value: "1", label: "Follow-up to plan", icon: "clock", tone: "amber" },
      { value: "3", label: "Care providers", icon: "users", tone: "purple" },
    ],
    records: [
      {
        title: "Annual wellness visit",
        subtitle: "Dr. Priya Shah · Primary care",
        detail: "Greenway Medical · In person",
        date: "Thu, May 22 · 10:30 AM",
        category: "Upcoming",
        status: "Upcoming",
        tone: "blue",
        icon: "stethoscope",
        iconTone: "green",
        summary: "45-minute comprehensive wellness exam. Bring questions regarding recent Vitamin D lab results.",
      },
      {
        title: "Eye exam",
        subtitle: "Dr. Nina Patel · Optometry",
        detail: "Oak & Iris Optometry · In person",
        date: "Tue, Jun 03 · 2:00 PM",
        category: "Upcoming",
        status: "Upcoming",
        tone: "blue",
        icon: "user",
        iconTone: "purple",
        summary: "Routine annual refraction check and retinal screening. Bring current glasses.",
      },
      {
        title: "Cardiology follow-up",
        subtitle: "Dr. Evan Chen · Cardiology",
        detail: "Lakeside Heart Clinic · Telehealth",
        date: "Apr 18, 2025 · Completed",
        category: "Completed",
        status: "Completed",
        tone: "green",
        icon: "heart-pulse",
        iconTone: "rose",
        summary: "Reviewed resting blood pressure log and baseline EKG. No medication adjustments needed.",
      },
    ],
  },
  medications: {
    title: "Medications",
    eyebrow: "Daily routine",
    description: "Stay consistent with daily doses, schedules, and upcoming refills.",
    action: "Add medication",
    actionIcon: "plus",
    modalTitle: "Add a medication",
    modalHint: "Add a prescription or supplement to your personal medication schedule.",
    inputLabel: "Medication name & dosage",
    placeholder: "e.g. Vitamin D3, 1,000 IU",
    filters: ["All", "Active", "Refill soon"],
    stats: [
      { value: "4", label: "Current medications", icon: "pill", tone: "green" },
      { value: "92%", label: "Taken this week", icon: "circle-check", tone: "blue" },
      { value: "1", label: "Refill coming up", icon: "clock", tone: "amber" },
      { value: "9:00 AM", label: "Next reminder", icon: "sun", tone: "purple" },
    ],
    records: [
      {
        title: "Vitamin D3",
        subtitle: "1,000 IU · Take with breakfast",
        detail: "Once daily · Dr. Priya Shah",
        date: "Next dose · 9:00 AM",
        category: "Active",
        status: "Taken today",
        tone: "green",
        icon: "pill",
        iconTone: "green",
        summary: "Supports vitamin D levels; take alongside a morning meal for best absorption.",
      },
      {
        title: "Loratadine",
        subtitle: "10 mg · As needed",
        detail: "Once daily when needed · Dr. Evan Chen",
        date: "As needed",
        category: "Active",
        status: "As needed",
        tone: "blue",
        icon: "pill",
        iconTone: "blue",
        summary: "Non-drowsy antihistamine for seasonal pollen sensitivity.",
      },
      {
        title: "Fluticasone nasal spray",
        subtitle: "50 mcg · One spray per nostril",
        detail: "Once daily · Dr. Priya Shah",
        date: "Refill in 5 days",
        category: "Refill soon",
        status: "Refill soon",
        tone: "amber",
        icon: "pill",
        iconTone: "amber",
        summary: "Daily corticosteroid nasal spray. Renewal requested at Greenway Pharmacy.",
      },
      {
        title: "Magnesium glycinate",
        subtitle: "200 mg · Take in the evening",
        detail: "Once daily · Self-managed",
        date: "Next dose · 8:00 PM",
        category: "Active",
        status: "Scheduled",
        tone: "purple",
        icon: "pill",
        iconTone: "purple",
        summary: "Evening supplement to support muscle relaxation and sleep quality.",
      },
    ],
  },
  "health-timeline": {
    title: "Health timeline",
    eyebrow: "Chronological log",
    description: "A unified timeline of visits, lab results, medication updates, and wellness milestones.",
    action: "Add health event",
    actionIcon: "plus",
    modalTitle: "Add a timeline milestone",
    modalHint: "Record a notable health event, symptom note, or personal wellness milestone.",
    inputLabel: "Event or milestone",
    placeholder: "e.g. Started a new walking routine",
    filters: ["All", "Visits", "Tests", "Medication", "Personal"],
    stats: [
      { value: "16", label: "Recorded events", icon: "activity", tone: "green" },
      { value: "3", label: "This month", icon: "calendar", tone: "blue" },
      { value: "5", label: "Care milestones", icon: "star", tone: "purple" },
      { value: "2021", label: "Tracking since", icon: "heart", tone: "rose" },
    ],
    records: [
      {
        title: "Annual wellness visit",
        subtitle: "Dr. Priya Shah · Greenway Medical",
        detail: "Completed yearly preventive check-in and updated care plan.",
        date: "May 12, 2025",
        category: "Visits",
        status: "Visit",
        tone: "green",
        icon: "stethoscope",
        iconTone: "green",
      },
      {
        title: "Blood work completed",
        subtitle: "Greenway Lab",
        detail: "CBC, lipid panel, and Vitamin D results uploaded to your records.",
        date: "May 15, 2025",
        category: "Tests",
        status: "Test",
        tone: "blue",
        icon: "flask",
        iconTone: "blue",
      },
      {
        title: "Updated daily medication routine",
        subtitle: "Personal note",
        detail: "Added a morning reminder for Vitamin D3 with breakfast.",
        date: "Apr 28, 2025",
        category: "Medication",
        status: "Medication",
        tone: "purple",
        icon: "pill",
        iconTone: "purple",
      },
      {
        title: "Started weekly walks",
        subtitle: "Personal milestone",
        detail: "Established a consistent 30-minute afternoon walking habit.",
        date: "Apr 06, 2025",
        category: "Personal",
        status: "Milestone",
        tone: "amber",
        icon: "activity",
        iconTone: "amber",
      },
      {
        title: "Eye exam",
        subtitle: "Oak & Iris Optometry",
        detail: "Routine vision screening with stable prescription.",
        date: "Feb 17, 2025",
        category: "Visits",
        status: "Visit",
        tone: "green",
        icon: "user",
        iconTone: "blue",
      },
    ],
  },
  "family-health": {
    title: "Family health",
    eyebrow: "Care circle",
    description: "Coordinate appointments and shared health summaries with trusted family members.",
    action: "Invite member",
    actionIcon: "user-plus",
    modalTitle: "Invite a care-circle member",
    modalHint: "Add a trusted family member or caregiver to your circle.",
    inputLabel: "Name or email address",
    placeholder: "e.g. Jordan Morgan",
    filters: [],
    stats: [
      { value: "3", label: "Connected profiles", icon: "users", tone: "green" },
      { value: "4", label: "Care circle members", icon: "heart", tone: "rose" },
      { value: "2", label: "Upcoming family visits", icon: "calendar", tone: "blue" },
      { value: "You", label: "Sharing permissions", icon: "shield", tone: "purple" },
    ],
    records: [
      {
        title: "Amara Morgan",
        subtitle: "You · Primary profile",
        detail: "Profile updated May 12, 2025",
        date: "Primary",
        category: "You",
        status: "Primary",
        tone: "green",
        icon: "user",
        iconTone: "green",
        summary: "Full access to medical records, lab reports, prescriptions, and emergency profile.",
      },
      {
        title: "Jordan Morgan",
        subtitle: "Partner · Shared with permission",
        detail: "2 upcoming appointments",
        date: "Connected",
        category: "Connected",
        status: "Connected",
        tone: "blue",
        icon: "user",
        iconTone: "blue",
        summary: "Shared calendar visibility and designated primary emergency contact.",
      },
      {
        title: "Evelyn Morgan",
        subtitle: "Parent · Shared with permission",
        detail: "Updated health profile Apr 30",
        date: "Connected",
        category: "Connected",
        status: "Connected",
        tone: "purple",
        icon: "user",
        iconTone: "purple",
        summary: "Caregiver read access for medication schedule and upcoming primary care visits.",
      },
    ],
  },
  "health-insights": {
    title: "Health insights",
    eyebrow: "Patterns & reflections",
    description: "Clear, non-diagnostic observations drawn from your recent trends and lab results.",
    action: "Build wellness plan",
    actionIcon: "sparkles",
    modalTitle: "Set a wellness focus",
    modalHint: "Choose an area to focus on ahead of your next appointment.",
    inputLabel: "Wellness focus",
    placeholder: "e.g. Build a more regular sleep routine",
    filters: ["All", "Everyday wellbeing", "For your next visit"],
    stats: [
      { value: "84", label: "Wellness index", icon: "heart-pulse", tone: "green" },
      { value: "+8", label: "Since last month", icon: "arrow-up-right", tone: "blue" },
      { value: "3", label: "Active observations", icon: "sparkles", tone: "purple" },
      { value: "1", label: "Visit topic flagged", icon: "star", tone: "amber" },
    ],
    records: [
      {
        title: "Your sleep routine is getting steadier",
        subtitle: "Everyday wellbeing · Based on recent check-ins",
        detail:
          "You have logged a more regular bedtime over the past two weeks. Maintaining a consistent wind-down routine supports recovery.",
        date: "Positive trend",
        category: "Everyday wellbeing",
        status: "Positive pattern",
        tone: "green",
        icon: "moon",
        iconTone: "purple",
      },
      {
        title: "Question to bring to your next visit",
        subtitle: "For your next visit · From latest lab report",
        detail:
          "Consider asking Dr. Priya Shah about your Vitamin D result (26 ng/mL) and whether your current 1,000 IU dose should stay the same.",
        date: "For May 22",
        category: "For your next visit",
        status: "Visit topic",
        tone: "amber",
        icon: "message",
        iconTone: "amber",
      },
      {
        title: "Weekly movement is trending upward",
        subtitle: "Everyday wellbeing · Based on step summary",
        detail:
          "Your daily average rose 8.2% this week to 6,840 steps per day, keeping you steadily on track toward your 7,500-step goal.",
        date: "On track",
        category: "Everyday wellbeing",
        status: "On track",
        tone: "blue",
        icon: "activity",
        iconTone: "blue",
      },
    ],
  },
  emergency: {
    title: "Emergency information",
    eyebrow: "Critical reference",
    description: "Keep essential clinical facts and trusted contacts accessible when it matters.",
    action: "Add contact",
    actionIcon: "user-plus",
    modalTitle: "Add an emergency contact",
    modalHint: "Add a trusted person or care provider to your emergency reference list.",
    inputLabel: "Contact name",
    placeholder: "e.g. Jordan Morgan",
    filters: [],
    stats: [],
    records: [
      {
        title: "Jordan Morgan",
        subtitle: "Partner · Primary emergency contact",
        detail: "(555) 203-0148",
        date: "Primary",
        category: "Contact",
        status: "Primary contact",
        tone: "green",
        icon: "phone",
        iconTone: "green",
      },
      {
        title: "Dr. Priya Shah",
        subtitle: "Primary care provider · Greenway Medical",
        detail: "(555) 203-0182",
        date: "Care provider",
        category: "Provider",
        status: "Care team",
        tone: "blue",
        icon: "stethoscope",
        iconTone: "blue",
      },
    ],
  },
  settings: {
    title: "Settings",
    eyebrow: "Preferences",
    description: "Manage appearance, notification preferences, reminders, and privacy defaults.",
    action: "Save preferences",
    actionIcon: "check",
    modalTitle: "Preferences updated",
    modalHint: "Optionally attach a note for your own reference.",
    inputLabel: "Optional note",
    placeholder: "Add a note...",
    filters: [],
    stats: [],
    records: [],
  },
};

const toneClass: Record<Tone, string> = {
  green: "green",
  blue: "blue",
  amber: "amber",
  rose: "rose",
  purple: "purple",
  neutral: "neutral",
};

export function PortalModule({ section }: { section: PortalSectionKey }) {
  const config = modules[section];
  const [records, setRecords] = useState(config.records);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<PortalRecord | null>(null);
  const [formValue, setFormValue] = useState("");
  const [toast, setToast] = useState("");
  const [taken, setTaken] = useState<string[]>(["Vitamin D3"]);
  const [settings, setSettings] = useState({ reminders: true, email: true, weekly: false, privacy: true });
  const [pharmacy, setPharmacy] = useState("Greenway Pharmacy");

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setModalOpen(false);
        setSelectedRecord(null);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const visibleRecords = useMemo(
    () =>
      records.filter((record) => {
        const matchesQuery = `${record.title} ${record.subtitle} ${record.detail} ${record.category}`
          .toLowerCase()
          .includes(query.toLowerCase());
        const matchesFilter = filter === "All" || record.category === filter || record.status === filter;
        return matchesQuery && matchesFilter;
      }),
    [filter, query, records]
  );

  function showMessage(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 3200);
  }

  function submitAction(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (section === "settings") {
      setModalOpen(false);
      showMessage("Preferences saved.");
      return;
    }
    if (section === "health-profile") {
      if (formValue.trim()) {
        setPharmacy(formValue.trim());
        showMessage("Profile details updated.");
      }
      setFormValue("");
      setModalOpen(false);
      return;
    }
    if (formValue.trim()) {
      const newRecord: PortalRecord = {
        title: formValue.trim(),
        subtitle: "Added just now · Amara Morgan",
        detail: "Saved in current session",
        date: "Today",
        category: config.filters[1] ?? "New",
        status: "Just added",
        tone: "blue",
        icon: config.actionIcon,
        iconTone: "blue",
        summary: "Newly added entry in your portal workspace.",
      };
      setRecords((items) => [newRecord, ...items]);
      setFilter("All");
      setQuery("");
      showMessage("Entry added to your workspace.");
    } else {
      showMessage("No changes submitted.");
    }
    setFormValue("");
    setModalOpen(false);
  }

  return (
    <div className="module-page">
      <div className="page-heading-row module-heading">
        <div>
          <span className="page-eyebrow">{config.eyebrow}</span>
          <h1>{config.title}</h1>
          <p>{config.description}</p>
        </div>
        <button type="button" className="button button--primary" onClick={() => setModalOpen(true)}>
          <Icon name={config.actionIcon} size={17} />
          {config.action}
        </button>
      </div>

      {section === "emergency" && (
        <div className="emergency-alert">
          <span className="emergency-alert__icon">
            <Icon name="warning" size={22} />
          </span>
          <div>
            <strong>In a medical emergency, call your local emergency number immediately.</strong>
            <p>This portal is a reference summary and is not monitored for urgent clinical requests.</p>
          </div>
          <a href="tel:911" className="button button--danger">
            <Icon name="phone" size={16} /> Call emergency services
          </a>
        </div>
      )}

      {config.stats && config.stats.length > 0 && (
        <div className="module-stats">
          {config.stats.map((stat) => (
            <article className="module-stat" key={stat.label}>
              <span className={`module-stat__icon module-stat__icon--${toneClass[stat.tone]}`}>
                <Icon name={stat.icon} size={18} />
              </span>
              <span className="module-stat__value">{stat.value}</span>
              <span className="module-stat__label">{stat.label}</span>
            </article>
          ))}
        </div>
      )}

      {section === "health-profile" && <ProfileContent pharmacy={pharmacy} />}
      {section === "emergency" && <EmergencyContent records={records} />}
      {section === "settings" && (
        <SettingsContent
          settings={settings}
          onChange={(key, value) => setSettings((current) => ({ ...current, [key]: value }))}
          onSave={() => showMessage("Preferences saved.")}
        />
      )}
      {section === "family-health" && (
        <FamilyContent records={visibleRecords} onSelect={(record) => setSelectedRecord(record)} />
      )}
      {section === "health-insights" && (
        <InsightsContent records={visibleRecords} onSelect={(record) => setSelectedRecord(record)} />
      )}
      {section === "health-timeline" && (
        <TimelineContent records={visibleRecords} onSelect={(record) => setSelectedRecord(record)} />
      )}

      {!["health-profile", "emergency", "settings", "family-health", "health-insights", "health-timeline"].includes(
        section
      ) && (
        <div className="module-list-card">
          <div className="module-list-toolbar">
            <div className="module-list-title">
              <div>
                <h2>
                  {section === "medications"
                    ? "Medication schedule"
                    : section === "appointments"
                      ? "Care schedule"
                      : section === "lab-reports"
                        ? "Recent lab panels"
                        : section === "prescriptions"
                          ? "Current prescriptions"
                          : "All records"}
                </h2>
                <p>
                  {records.length} {records.length === 1 ? "item" : "items"} on file
                </p>
              </div>
            </div>
            <div className="module-tools">
              <label className="module-search">
                <Icon name="search" size={16} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Filter items..."
                  aria-label={`Search ${config.title.toLowerCase()}`}
                />
              </label>
              {config.filters.length > 0 && (
                <label className="filter-select">
                  <span className="sr-only">Filter {config.title}</span>
                  <select value={filter} onChange={(event) => setFilter(event.target.value)}>
                    {config.filters.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                  <Icon name="chevron-down" size={14} />
                </label>
              )}
            </div>
          </div>

          {visibleRecords.length > 0 ? (
            <div className="record-list">
              {visibleRecords.map((record, index) => {
                const isTaken = taken.includes(record.title);
                return (
                  <article className="record-row" key={`${record.title}-${index}`}>
                    <span className={`record-icon record-icon--${toneClass[record.iconTone]}`}>
                      <Icon name={record.icon} size={19} />
                    </span>
                    <div className="record-row__main">
                      <div className="record-row__title">
                        <h3>{record.title}</h3>
                        <span className={`status-pill status-pill--${toneClass[record.tone]}`}>
                          <i />
                          {record.status}
                        </span>
                      </div>
                      <p>{record.subtitle}</p>
                      <div className="record-row__mobile-meta">
                        <span>{record.date}</span>
                        <span>{record.detail}</span>
                      </div>
                    </div>
                    <div className="record-row__meta">
                      <span>{record.detail}</span>
                      <small>{record.date}</small>
                      {record.value && <em>{record.value}</em>}
                    </div>
                    {section === "medications" ? (
                      <button
                        type="button"
                        className={`medication-taken${isTaken ? " medication-taken--done" : ""}`}
                        onClick={() => {
                          setTaken((list) =>
                            list.includes(record.title)
                              ? list.filter((name) => name !== record.title)
                              : [...list, record.title]
                          );
                          showMessage(isTaken ? `Unmarked ${record.title}.` : `Logged ${record.title} as taken.`);
                        }}
                      >
                        <Icon name={isTaken ? "circle-check" : "check"} size={15} />
                        {isTaken ? "Taken" : "Mark taken"}
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="record-more"
                        aria-label={`View details for ${record.title}`}
                        onClick={() => setSelectedRecord(record)}
                      >
                        <Icon name="arrow-up-right" size={17} />
                      </button>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">
              <span>
                <Icon name="search" size={21} />
              </span>
              <h3>No matching items</h3>
              <p>Try a different search term or clear your active filter.</p>
              <button
                type="button"
                className="text-link button-reset"
                onClick={() => {
                  setQuery("");
                  setFilter("All");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      )}

      <div className="module-privacy-note">
        <Icon name="shield" size={16} />
        <span>Preview workspace using sample clinical data. Changes stay local to this browser session.</span>
      </div>

      {toast && (
        <div className="toast-message" role="status">
          <Icon name="circle-check" size={18} />
          {toast}
        </div>
      )}

      {selectedRecord && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedRecord(null);
          }}
        >
          <section className="action-modal" role="dialog" aria-modal="true" aria-labelledby="detail-modal-title">
            <button
              type="button"
              className="icon-button action-modal__close"
              onClick={() => setSelectedRecord(null)}
              aria-label="Close details"
            >
              <Icon name="close" size={18} />
            </button>
            <span className={`action-modal__icon record-icon--${toneClass[selectedRecord.iconTone]}`}>
              <Icon name={selectedRecord.icon} size={21} />
            </span>
            <span className="page-eyebrow">{selectedRecord.category}</span>
            <h2 id="detail-modal-title">{selectedRecord.title}</h2>
            <p>{selectedRecord.summary ?? selectedRecord.detail}</p>
            <div className="detail-modal-grid">
              <div className="detail-modal-row">
                <span>Provider / Source</span>
                <strong>{selectedRecord.subtitle}</strong>
              </div>
              <div className="detail-modal-row">
                <span>Date / Timing</span>
                <strong>{selectedRecord.date}</strong>
              </div>
              <div className="detail-modal-row">
                <span>Status</span>
                <strong>{selectedRecord.status}</strong>
              </div>
              {selectedRecord.value && (
                <div className="detail-modal-row">
                  <span>Assessment</span>
                  <strong>{selectedRecord.value}</strong>
                </div>
              )}
            </div>
            <div className="action-modal__actions">
              <button type="button" className="button button--outline" onClick={() => setSelectedRecord(null)}>
                Close
              </button>
              <button
                type="button"
                className="button button--primary"
                onClick={() => {
                  showMessage(`Saved "${selectedRecord.title}" to visit notes.`);
                  setSelectedRecord(null);
                }}
              >
                <Icon name="check" size={15} /> Add to visit notes
              </button>
            </div>
          </section>
        </div>
      )}

      {modalOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setModalOpen(false);
          }}
        >
          <section className="action-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button
              type="button"
              className="icon-button action-modal__close"
              onClick={() => setModalOpen(false)}
              aria-label="Close dialog"
            >
              <Icon name="close" size={18} />
            </button>
            <span className="action-modal__icon">
              <Icon name={config.actionIcon} size={21} />
            </span>
            <span className="page-eyebrow">{config.eyebrow}</span>
            <h2 id="modal-title">{config.modalTitle}</h2>
            <p>{config.modalHint}</p>
            <form onSubmit={submitAction}>
              <label className="form-field">
                <span>{config.inputLabel}</span>
                <input
                  autoFocus={section !== "settings"}
                  value={formValue}
                  onChange={(event) => setFormValue(event.target.value)}
                  placeholder={config.placeholder}
                />
              </label>
              <div className="action-modal__actions">
                <button type="button" className="button button--outline" onClick={() => setModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="button button--primary">
                  {section === "settings" ? "Save preferences" : "Save entry"} <Icon name="arrow-right" size={15} />
                </button>
              </div>
            </form>
            <small>
              <Icon name="lock" size={14} /> Saved locally in your current browser session.
            </small>
          </section>
        </div>
      )}
    </div>
  );
}

function ProfileContent({ pharmacy }: { pharmacy: string }) {
  return (
    <div className="profile-layout">
      <section className="profile-overview-card">
        <div className="profile-cover">
          <span className="profile-cover__pattern profile-cover__pattern--one" />
          <span className="profile-cover__pattern profile-cover__pattern--two" />
        </div>
        <div className="profile-overview__body">
          <span className="profile-avatar">AM</span>
          <div className="profile-overview__identity">
            <div>
              <h2>Amara Morgan</h2>
              <p>Patient since March 2021 · Primary care at Greenway Medical</p>
            </div>
            <span className="profile-complete">
              <Icon name="circle-check" size={15} /> 92% complete
            </span>
          </div>
          <div className="profile-info-grid">
            <div>
              <span>Date of birth</span>
              <strong>
                March 14, 1992 <small>· 33 years</small>
              </strong>
            </div>
            <div>
              <span>Blood type</span>
              <strong>A positive (A+)</strong>
            </div>
            <div>
              <span>Primary care</span>
              <strong>Dr. Priya Shah</strong>
            </div>
            <div>
              <span>Preferred pharmacy</span>
              <strong>{pharmacy}</strong>
            </div>
            <div>
              <span>Phone number</span>
              <strong>(555) 203-0114</strong>
            </div>
            <div>
              <span>Email address</span>
              <strong>amara.morgan@email.com</strong>
            </div>
          </div>
        </div>
      </section>

      <div className="profile-side-stack">
        <section className="detail-panel">
          <div className="detail-panel__heading">
            <span className="feature-card__icon feature-card__icon--1">
              <Icon name="heart-pulse" size={18} />
            </span>
            <div>
              <h3>Active conditions</h3>
              <p>Tracked with your care team</p>
            </div>
          </div>
          <div className="detail-chip-list">
            <span>Seasonal allergies</span>
            <span>Mild asthma</span>
            <span>Vitamin D deficiency</span>
            <span>Myopia</span>
          </div>
          <Link className="text-link" href="/medical-records">
            View medical records <Icon name="arrow-right" size={14} />
          </Link>
        </section>

        <section className="detail-panel">
          <div className="detail-panel__heading">
            <span className="feature-card__icon feature-card__icon--3">
              <Icon name="warning" size={18} />
            </span>
            <div>
              <h3>Allergies & sensitivities</h3>
              <p>Visible to your providers</p>
            </div>
          </div>
          <div className="allergy-row">
            <span>
              <i /> Penicillin
            </span>
            <small>Moderate reaction</small>
          </div>
          <div className="allergy-row">
            <span>
              <i /> Pollen
            </span>
            <small>Mild reaction</small>
          </div>
        </section>
      </div>

      <section className="profile-bottom-card">
        <span className="profile-bottom-card__icon">
          <Icon name="shield" size={19} />
        </span>
        <div>
          <strong>Your information, your control</strong>
          <p>Review or update sharing permissions with your care circle at any time.</p>
        </div>
        <Link href="/settings" className="text-link">
          Privacy settings <Icon name="arrow-right" size={14} />
        </Link>
      </section>
    </div>
  );
}

function FamilyContent({
  records,
  onSelect,
}: {
  records: PortalRecord[];
  onSelect: (record: PortalRecord) => void;
}) {
  return (
    <div className="family-grid">
      {records.map((person, index) => (
        <article className="family-card" key={person.title}>
          <div className={`family-avatar family-avatar--${index % 3}`}>
            {person.title
              .split(" ")
              .map((part) => part[0])
              .slice(0, 2)
              .join("")}
          </div>
          <span className={`status-pill status-pill--${toneClass[person.tone]}`}>
            <i />
            {person.status}
          </span>
          <h3>{person.title}</h3>
          <p>{person.subtitle}</p>
          <div className="family-card__info">
            <Icon name="info" size={16} />
            <span>{person.detail}</span>
          </div>
          <button type="button" className="button button--outline button--full" onClick={() => onSelect(person)}>
            View profile summary <Icon name="arrow-right" size={15} />
          </button>
        </article>
      ))}
    </div>
  );
}

function TimelineContent({
  records,
  onSelect,
}: {
  records: PortalRecord[];
  onSelect: (record: PortalRecord) => void;
}) {
  return (
    <section className="timeline-card">
      <div className="timeline-heading">
        <div>
          <h2>Recent health events</h2>
          <p>Chronological log of visits, diagnostics, and milestones</p>
        </div>
        <span className="timeline-range">
          2025 <Icon name="calendar" size={14} />
        </span>
      </div>
      <div className="timeline-list">
        {records.map((record, index) => (
          <article className="timeline-item" key={`${record.title}-${index}`}>
            <div className="timeline-rail">
              <span className={`timeline-dot timeline-dot--${toneClass[record.iconTone]}`}>
                <Icon name={record.icon} size={15} />
              </span>
              {index !== records.length - 1 && <i />}
            </div>
            <div className="timeline-entry">
              <div className="timeline-entry__date">{record.date}</div>
              <div className="timeline-entry__content">
                <div>
                  <span className={`status-pill status-pill--${toneClass[record.tone]}`}>
                    <i />
                    {record.status}
                  </span>
                  <h3>{record.title}</h3>
                  <p>{record.detail}</p>
                  <small>{record.subtitle}</small>
                </div>
                <button
                  type="button"
                  className="record-more"
                  aria-label={`View details for ${record.title}`}
                  onClick={() => onSelect(record)}
                >
                  <Icon name="arrow-up-right" size={17} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function InsightsContent({
  records,
  onSelect,
}: {
  records: PortalRecord[];
  onSelect: (record: PortalRecord) => void;
}) {
  const score = 84;
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (score / 100) * circumference;

  return (
    <div className="insights-layout">
      <div className="insights-score-card">
        <div className="insights-score-card__copy">
          <span className="wellness-label">
            <span /> WELLNESS SNAPSHOT
          </span>
          <h2>
            A steady foundation
            <br />
            <em>to build on.</em>
          </h2>
          <p>
            Your wellness index summarizes recent activity and self-reported habits. It is for reflection, not clinical
            diagnosis.
          </p>
          <span className="insights-updated">Updated from your health profile · May 15</span>
        </div>
        <div className="score-gauge" role="img" aria-label="Wellness index 84 out of 100">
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
            <small>of 100</small>
          </div>
        </div>
      </div>

      <div className="insight-cards">
        {records.map((record, index) => (
          <article className="insight-card" key={record.title}>
            <span className={`insight-card__icon record-icon--${toneClass[record.iconTone]}`}>
              <Icon name={record.icon} size={19} />
            </span>
            <span className="insight-card__label">{record.category}</span>
            <h3>{record.title}</h3>
            <p>{record.detail}</p>
            <div className="insight-card__bottom">
              <span className={`status-pill status-pill--${toneClass[record.tone]}`}>
                <i />
                {record.status}
              </span>
              <button type="button" className="text-link button-reset" onClick={() => onSelect(record)}>
                {index === 1 ? "Add to visit notes" : "Explore insight"} <Icon name="arrow-right" size={14} />
              </button>
            </div>
          </article>
        ))}
      </div>

      <div className="insight-disclaimer">
        <Icon name="info" size={17} />
        <p>
          These observations are intended for general wellness support only. They are not a medical diagnosis and do not
          replace advice from a licensed clinician.
        </p>
      </div>
    </div>
  );
}

function EmergencyContent({ records }: { records: PortalRecord[] }) {
  return (
    <div className="emergency-grid">
      <section className="emergency-profile-card">
        <div className="emergency-profile-card__heading">
          <span className="feature-card__icon feature-card__icon--3">
            <Icon name="user" size={18} />
          </span>
          <div>
            <h2>Essential health details</h2>
            <p>Quick clinical context for emergency responders</p>
          </div>
          <Link className="text-link" href="/health-profile">
            Edit <Icon name="arrow-right" size={13} />
          </Link>
        </div>
        <div className="emergency-facts">
          <div>
            <span>Blood type</span>
            <strong>A positive (A+)</strong>
          </div>
          <div>
            <span>Known allergies</span>
            <strong>Penicillin, pollen</strong>
          </div>
          <div>
            <span>Current medications</span>
            <strong>4 on file</strong>
          </div>
          <div>
            <span>Primary care provider</span>
            <strong>Dr. Priya Shah</strong>
          </div>
          <div>
            <span>Emergency notes</span>
            <strong>Mild asthma (rescue inhaler as needed)</strong>
          </div>
        </div>
      </section>

      <section className="emergency-contacts-card">
        <div className="card-heading">
          <div>
            <h2>Emergency contacts</h2>
            <p>Trusted people & primary care team</p>
          </div>
          <span className="soft-icon">
            <Icon name="users" size={17} />
          </span>
        </div>
        {records.map((record) => (
          <div className="emergency-contact-row" key={record.title}>
            <span className={`record-icon record-icon--${toneClass[record.iconTone]}`}>
              <Icon name={record.icon} size={17} />
            </span>
            <div>
              <strong>{record.title}</strong>
              <small>{record.subtitle}</small>
            </div>
            <a
              className="icon-button emergency-call"
              href={`tel:${record.detail.replace(/[^\d+]/g, "")}`}
              aria-label={`Call ${record.title}`}
            >
              <Icon name="phone" size={16} />
            </a>
          </div>
        ))}
        <p className="emergency-demo-note">
          <Icon name="info" size={15} /> Sample contact numbers shown for preview.
        </p>
      </section>

      <section className="emergency-bottom-note">
        <Icon name="shield" size={18} />
        <div>
          <strong>Keep emergency details current</strong>
          <p>Review your allergies, medications, and primary contacts regularly with your care team.</p>
        </div>
        <Link href="/health-profile" className="text-link">
          Review profile <Icon name="arrow-right" size={14} />
        </Link>
      </section>
    </div>
  );
}

function SettingsContent({
  settings,
  onChange,
  onSave,
}: {
  settings: Record<string, boolean>;
  onChange: (key: string, value: boolean) => void;
  onSave: () => void;
}) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const groups = [
    {
      title: "Care reminders",
      description: "Choose which gentle nudges help keep your routine on track.",
      items: [
        {
          key: "reminders",
          title: "Medication reminders",
          body: "Receive reminders when a scheduled daily dose is due.",
          icon: "pill" as const,
        },
        {
          key: "weekly",
          title: "Weekly wellness check-in",
          body: "A weekly prompt to review sleep, movement, and upcoming visits.",
          icon: "heart-pulse" as const,
        },
      ],
    },
    {
      title: "Communication & privacy",
      description: "Control updates and default data visibility across your portal.",
      items: [
        {
          key: "email",
          title: "Email updates",
          body: "Receive appointment confirmations and newly posted lab summaries.",
          icon: "mail" as const,
        },
        {
          key: "privacy",
          title: "Private by default",
          body: "Keep records visible only to explicitly invited care-circle members.",
          icon: "shield" as const,
        },
      ],
    },
  ];

  return (
    <div className="settings-layout">
      <section className="settings-summary">
        <span className="settings-summary__icon">
          <Icon name="shield" size={21} />
        </span>
        <div>
          <h2>Privacy & notification controls</h2>
          <p>Adjust how SwasthoLink looks, communicates with you, and shares information with your care circle.</p>
        </div>
        <span className="settings-badge">ACTIVE SESSION</span>
      </section>

      <section className="settings-group">
        <div className="settings-group__heading">
          <h2>Appearance</h2>
          <p>Switch between a calm daylight palette and a low-glare dark interface.</p>
        </div>
        <div className="settings-options">
          <div className="settings-option">
            <span className="settings-option__icon">
              <Icon name={isDark ? "moon" : "sun"} size={18} />
            </span>
            <div className="settings-option__copy">
              <strong>Dark mode</strong>
              <p>Use deep emerald-slate surfaces designed for low-light comfort.</p>
            </div>
            <button
              type="button"
              className={`toggle-switch${isDark ? " toggle-switch--on" : ""}`}
              role="switch"
              aria-checked={isDark}
              aria-label="Dark mode"
              onClick={toggleTheme}
            >
              <i />
            </button>
          </div>
        </div>
      </section>

      {groups.map((group) => (
        <section className="settings-group" key={group.title}>
          <div className="settings-group__heading">
            <h2>{group.title}</h2>
            <p>{group.description}</p>
          </div>
          <div className="settings-options">
            {group.items.map((item) => (
              <div className="settings-option" key={item.key}>
                <span className="settings-option__icon">
                  <Icon name={item.icon} size={18} />
                </span>
                <div className="settings-option__copy">
                  <strong>{item.title}</strong>
                  <p>{item.body}</p>
                </div>
                <button
                  type="button"
                  className={`toggle-switch${settings[item.key] ? " toggle-switch--on" : ""}`}
                  role="switch"
                  aria-checked={settings[item.key]}
                  aria-label={item.title}
                  onClick={() => onChange(item.key, !settings[item.key])}
                >
                  <i />
                </button>
              </div>
            ))}
          </div>
        </section>
      ))}

      <div className="settings-save-row">
        <span>Preferences apply to your current session.</span>
        <button type="button" className="button button--primary" onClick={onSave}>
          <Icon name="check" size={16} /> Save preferences
        </button>
      </div>
    </div>
  );
}
