"use client";
// Frontend-only data layer — abstracts all data access so future backend
// integration is straightforward. Replace internals with fetch() calls later.
// Data persists in localStorage. No backend, no APIs, no database.

import { DEMO_USER, DEMO_PROFILE, DEMO_RECORDS, DEMO_PRESCRIPTIONS, DEMO_LABS, demoAppointments, DEMO_MEDICATIONS, DEMO_TIMELINE, DEMO_FAMILY, demoNotifications } from "@/data/mock";

const PREFIX = "swastholink:";
const delay = (ms = 120) => new Promise(r => setTimeout(r, ms));
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch { return fallback; }
}
function write(key: string, value: unknown) {
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch { /* storage full — ignore */ }
}

// ---------- Auth (mock, localStorage) ----------
export async function getCurrentUser() {
  await delay(60);
  const stored = read<{ name: string; email: string } | null>("user", null);
  return stored || DEMO_USER; // Always return demo user — no login redirect
}
export async function login(email: string, password: string) {
  await delay(300);
  if (!email.includes("@") || !password) throw new Error("Invalid email or password.");
  const user = email === DEMO_USER.email ? DEMO_USER : { id: uid(), name: email.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, c => c.toUpperCase()), email };
  write("user", user);
  return user;
}
export async function register(name: string, email: string, password: string) {
  await delay(300);
  if (!name.trim() || !email.includes("@") || password.length < 6) throw new Error("Please complete all fields. Password must be at least 6 characters.");
  const user = { id: uid(), name: name.trim(), email: email.trim().toLowerCase() };
  write("user", user);
  return user;
}
export async function logout() {
  await delay(60);
  write("user", DEMO_USER); // Stay as demo user — no redirect to login
  return DEMO_USER;
}

// ---------- Profile ----------
export async function getProfile() { await delay(); return read("profile", DEMO_PROFILE); }
export async function saveProfile(profile: unknown) { await delay(); write("profile", profile); return profile; }

// ---------- Records ----------
export async function getRecords() { await delay(); return read("records", DEMO_RECORDS); }
export async function addRecord(data: Record<string, unknown>) { await delay(); const list = await getRecords(); const row = { id: uid(), ...data }; write("records", [row, ...list]); return row; }
export async function deleteRecord(id: string) { await delay(); write("records", (await getRecords()).filter((r: { id: string }) => r.id !== id)); }

// ---------- Prescriptions ----------
export async function getPrescriptions() { await delay(); return read("prescriptions", DEMO_PRESCRIPTIONS); }
export async function addPrescription(data: Record<string, unknown>) { await delay(); const list = await getPrescriptions(); const row = { id: uid(), ...data }; write("prescriptions", [row, ...list]); return row; }
export async function deletePrescription(id: string) { await delay(); write("prescriptions", (await getPrescriptions()).filter((r: { id: string }) => r.id !== id)); }

// ---------- Labs ----------
export async function getLabs() { await delay(); return read("labs", DEMO_LABS); }
export async function addLab(data: Record<string, unknown>) { await delay(); const list = await getLabs(); const row = { id: uid(), ...data }; write("labs", [row, ...list]); return row; }
export async function deleteLab(id: string) { await delay(); write("labs", (await getLabs()).filter((r: { id: string }) => r.id !== id)); }

// ---------- Appointments ----------
export async function getAppointments() { await delay(); return read("appointments", demoAppointments()); }
export async function addAppointment(data: Record<string, unknown>) { await delay(); const list = await getAppointments(); const row = { id: uid(), ...data }; write("appointments", [row, ...list]); return row; }
export async function setAppointmentStatus(id: string, status: string) { await delay(); const list = await getAppointments(); write("appointments", list.map((a: { id: string }) => a.id === id ? { ...a, status } : a)); }
export async function deleteAppointment(id: string) { await delay(); write("appointments", (await getAppointments()).filter((a: { id: string }) => a.id !== id)); }

// ---------- Medications ----------
export async function getMedications() { await delay(); return read("medications", DEMO_MEDICATIONS); }
export async function addMedication(data: Record<string, unknown>) { await delay(); const list = await getMedications(); const row = { id: uid(), ...data }; write("medications", [row, ...list]); return row; }
export async function patchMedication(id: string, patch: Record<string, unknown>) { await delay(); const list = await getMedications(); write("medications", list.map((m: { id: string }) => m.id === id ? { ...m, ...patch } : m)); }
export async function deleteMedication(id: string) { await delay(); write("medications", (await getMedications()).filter((m: { id: string }) => m.id !== id)); }

// ---------- Timeline ----------
export async function getTimeline() { await delay(); return read("timeline", DEMO_TIMELINE); }
export async function addTimelineEvent(data: Record<string, unknown>) { await delay(); const list = await getTimeline(); const row = { id: uid(), ...data }; write("timeline", [row, ...list]); return row; }
export async function deleteTimelineEvent(id: string) { await delay(); write("timeline", (await getTimeline()).filter((e: { id: string }) => e.id !== id)); }

// ---------- Family ----------
export async function getFamily() { await delay(); return read("family", DEMO_FAMILY); }
export async function addFamilyMember(data: Record<string, unknown>) { await delay(); const list = await getFamily(); const row = { id: uid(), ...data }; write("family", [row, ...list]); return row; }
export async function deleteFamilyMember(id: string) { await delay(); write("family", (await getFamily()).filter((m: { id: string }) => m.id !== id)); }

// ---------- Notifications ----------
export async function getNotifications() { await delay(); return read("notifications", demoNotifications()); }
export async function markAllNotificationsRead() { await delay(); const list = await getNotifications(); write("notifications", list.map((n: { isRead: boolean }) => ({ ...n, isRead: true }))); }

// ---------- Settings ----------
export async function getSettings() {
  await delay();
  const user = await getCurrentUser();
  const settings = read<Record<string, unknown>>("settings", { medicationReminders: true, appointmentReminders: true, labAlerts: true, aiPersonalization: true, familySharing: false, emailUpdates: true, smsUpdates: false, twoFactor: false, publicProfile: false, showSummaries: true, compactTables: false });
  return { settings, user };
}
export async function saveSettings(name: string, settings: Record<string, unknown>) {
  await delay();
  const user = await getCurrentUser();
  write("user", { ...user, name });
  write("settings", settings);
}

// ---------- Dashboard ----------
export async function getDashboard() {
  await delay(150);
  const [profile, recentRecords, recentPrescriptions, recentLabs, allAppointments, medications, timeline, notifications] = await Promise.all([
    getProfile(), getRecords(), getPrescriptions(), getLabs(), getAppointments(), getMedications(), getTimeline(), getNotifications(),
  ]);
  const user = await getCurrentUser();
  const upcomingAppointments = (allAppointments as { status: string | null }[]).filter(a => a.status === "Upcoming");
  return {
    user, profile,
    recentRecords: (recentRecords as unknown[]).slice(0, 5),
    recentPrescriptions: (recentPrescriptions as unknown[]).slice(0, 5),
    recentLabs: (recentLabs as unknown[]).slice(0, 5),
    upcomingAppointments, allAppointments,
    medications, timeline: (timeline as unknown[]).slice(0, 6), notifications: (notifications as unknown[]).slice(0, 10),
    counts: { records: (recentRecords as unknown[]).length, prescriptions: (recentPrescriptions as unknown[]).length, labs: (recentLabs as unknown[]).length, medications: (medications as unknown[]).length, upcoming: upcomingAppointments.length },
  };
}

// ---------- AI Assistant (mock, rule-based) ----------
export type AiMessage = { id: string; role: string; content: string; sources: string[]; createdAt: string };
export type AiConversation = { id: string; title: string; createdAt: string };

function buildAnswer(message: string, ctx: { records: { title: string; category: string; date: string }[]; presc: { doctorName: string; date: string; diagnosis: string | null }[]; labs: { title: string; date: string; summary: string | null }[]; meds: { name: string; dosage: string; frequency: string }[]; profile: { allergies?: string[]; bloodGroup?: string; conditions?: string[] } | null }): { content: string; sources: string[] } {
  const m = message.toLowerCase();
  const sources: string[] = [];
  let content = "";
  if (m.includes("medication") || m.includes("medicine") || m.includes("dose") || m.includes("dosage")) {
    sources.push("Medications list");
    content = ctx.meds.length ? `Based on your current medication list, you have ${ctx.meds.length} active medication(s):\n\n${ctx.meds.map(x => `• ${x.name} — ${x.dosage}, ${x.frequency}`).join("\n")}\n\nThis is a summary of your recorded medications, not medical advice. If you have questions about dosage or side effects, please consult your prescribing doctor or pharmacist.` : "You don't have any medications recorded yet. Add medications in the Medications section so I can help you track them. This is not medical advice — please consult a healthcare professional for guidance.";
  } else if (m.includes("lab") || m.includes("report") || m.includes("test") || m.includes("cholesterol") || m.includes("blood")) {
    sources.push("Lab reports library");
    content = ctx.labs.length ? `Here is a summary of your recent lab reports:\n\n${ctx.labs.slice(0, 3).map(x => `• ${x.title} (${x.date}) — ${x.summary || "No summary available"}`).join("\n")}\n\nThese are your recorded results with reference ranges shown in Lab Reports. I can explain what a test generally measures, but I cannot interpret your results as a diagnosis. Please discuss any concerns with your doctor.` : "You don't have lab reports yet. Once you add reports, I can summarize them and explain general information about tests. This is not a diagnosis — please consult your doctor for interpretation.";
  } else if (m.includes("appointment") || m.includes("doctor") || m.includes("visit")) {
    sources.push("Appointments");
    content = "You can view your upcoming appointments in the Appointments section. I can help you prepare a list of questions for your doctor, summarize what to bring (prescriptions, reports, medication list), and help you organize follow-up notes. Use the booking form in Appointments to schedule a visit.";
  } else if (m.includes("allergy") || m.includes("allergies") || m.includes("emergency")) {
    sources.push("Health profile — allergies & emergency info");
    content = ctx.profile ? `From your health profile:\n\n• Blood group: ${ctx.profile.bloodGroup || "Not recorded"}\n• Allergies: ${(ctx.profile.allergies || []).join(", ") || "None recorded"}\n• Conditions: ${(ctx.profile.conditions || []).join(", ") || "None recorded"}\n\nYour Emergency page shows this information in a shareable format for first responders. Keep it updated. This is not medical advice.` : "Your health profile is not set up yet. Add your blood group, allergies, and emergency contacts in Health Profile so this information is available in an emergency.";
  } else if (m.includes("prescription")) {
    sources.push("Prescriptions");
    content = ctx.presc.length ? `You have ${ctx.presc.length} prescription(s) on file. Most recent:\n\n${ctx.presc.slice(0, 3).map(x => `• ${x.doctorName} — ${x.date}${x.diagnosis ? ` — ${x.diagnosis}` : ""}`).join("\n")}\n\nOpen Prescriptions to see full medication details. Always follow your doctor's instructions and ask them about any concerns.` : "No prescriptions recorded yet. Add one to keep your medication history organized.";
  } else if (m.includes("record") || m.includes("document") || m.includes("file")) {
    sources.push("Medical records library");
    content = ctx.records.length ? `Your medical records library contains ${ctx.records.length} document(s). Recent items:\n\n${ctx.records.slice(0, 4).map(x => `• ${x.title} — ${x.category} (${x.date})`).join("\n")}\n\nYou can search, filter, and preview documents in Medical Records. I can help you find a specific document by name or category.` : "Your records library is empty. Upload or add a record to get started — for example, a discharge summary, imaging report, or consultation note.";
  } else {
    sources.push("General guidance");
    content = `I can help you understand and organize your health information. Try asking me to:\n\n• Summarize my medications\n• Explain my recent lab reports\n• What should I bring to my appointment?\n• Show my allergies and emergency info\n\nImportant: I provide general information and organization support only. I do not diagnose conditions or replace professional medical advice. If you have urgent symptoms, seek care promptly.`;
  }
  return { content, sources };
}

export async function getConversations(): Promise<AiConversation[]> {
  await delay();
  return read<AiConversation[]>("ai-conversations", []);
}
export async function getMessages(conversationId: string): Promise<AiMessage[]> {
  await delay();
  const all = read<Record<string, AiMessage[]>>("ai-messages", {});
  return all[conversationId] || [];
}
export async function sendAiMessage(message: string, conversationId: string | null) {
  await delay(500);
  let convId = conversationId;
  const convs = await getConversations();
  if (!convId) {
    convId = uid();
    convs.unshift({ id: convId, title: message.slice(0, 60) || "New conversation", createdAt: new Date().toISOString() });
    write("ai-conversations", convs);
  }
  const all = read<Record<string, AiMessage[]>>("ai-messages", {});
  const history = all[convId] || [];
  history.push({ id: uid(), role: "user", content: message, sources: [], createdAt: new Date().toISOString() });
  const [records, presc, labs, meds, profile] = await Promise.all([getRecords(), getPrescriptions(), getLabs(), getMedications(), getProfile()]);
  const { content, sources } = buildAnswer(message, { records: records as never, presc: presc as never, labs: labs as never, meds: meds as never, profile: profile as never });
  history.push({ id: uid(), role: "assistant", content, sources, createdAt: new Date().toISOString() });
  all[convId] = history;
  write("ai-messages", all);
  return { conversationId: convId, history };
}
export async function deleteConversation(id: string) {
  await delay();
  write("ai-conversations", (await getConversations()).filter(c => c.id !== id));
  const all = read<Record<string, AiMessage[]>>("ai-messages", {});
  delete all[id];
  write("ai-messages", all);
}
