// Frontend-only mock data — realistic fictional patient data.
// All data is stored in localStorage via src/lib/api.ts. No backend required.

export const DEMO_USER = { id: "demo-user-1", name: "Ayesha Rahman", email: "demo@swastholink.com" };

export const DEMO_PROFILE = {
  dob: "1995-03-14", gender: "Female", phone: "+880 1712-345678", address: "House 12, Road 5, Dhanmondi, Dhaka",
  bloodGroup: "B+", heightCm: 162, weightKg: 64,
  allergies: ["Penicillin", "Shellfish"],
  conditions: ["Type 2 Diabetes", "Hypertension", "Vitamin D Deficiency"],
  surgeries: [{ name: "Appendectomy", year: "2019" }, { name: "Cataract surgery (left eye)", year: "2022" }],
  emergencyContacts: [
    { name: "Tanvir Rahman", relation: "Spouse", phone: "+880 1812-987654" },
    { name: "Dr. Farhana Islam", relation: "Doctor", phone: "+880 1912-555444" },
  ],
};

export const DEMO_RECORDS = [
  { id: "rec-1", title: "Chest X-Ray Report", category: "Imaging", provider: "Evercare Hospital", date: "2025-11-02", fileName: "chest-xray-2025.pdf", fileType: "pdf", fileSize: "1.2 MB", notes: "No active infiltrates. Heart size normal." },
  { id: "rec-2", title: "Discharge Summary — Appendectomy", category: "Discharge Summary", provider: "Square Hospital", date: "2019-06-18", fileName: "discharge-2019.pdf", fileType: "pdf", fileSize: "0.8 MB", notes: "Laparoscopic appendectomy, uneventful recovery." },
  { id: "rec-3", title: "Diabetes Consultation Note", category: "Consultation", provider: "Dr. Farhana Islam, BIRDEM", date: "2025-10-20", fileName: "consult-diabetes.pdf", fileType: "pdf", fileSize: "0.5 MB", notes: "HbA1c review, medication adjustment discussed." },
  { id: "rec-4", title: "Influenza Vaccination Record", category: "Vaccination", provider: "ICDDR,B Clinic", date: "2025-09-10", fileName: "vaccination-2025.pdf", fileType: "pdf", fileSize: "0.3 MB", notes: "Seasonal influenza vaccine administered." },
  { id: "rec-5", title: "ECG Report", category: "Imaging", provider: "Evercare Hospital", date: "2025-08-15", fileName: "ecg-2025.pdf", fileType: "pdf", fileSize: "0.6 MB", notes: "Normal sinus rhythm." },
];

export const DEMO_PRESCRIPTIONS = [
  { id: "rx-1", doctorName: "Dr. Farhana Islam", doctorTitle: "MBBS, FCPS (Medicine)", date: "2025-10-20", diagnosis: "Type 2 Diabetes, Hypertension", status: "Active", notes: "Review HbA1c in 3 months. Low-salt diet advised.", medications: [{ name: "Metformin", dosage: "500mg", frequency: "Twice daily" }, { name: "Losartan", dosage: "50mg", frequency: "Once daily" }] },
  { id: "rx-2", doctorName: "Dr. Kamrul Hasan", doctorTitle: "MBBS, MD (Cardiology)", date: "2025-08-15", diagnosis: "Dyslipidemia", status: "Active", notes: "Statin therapy continued.", medications: [{ name: "Atorvastatin", dosage: "20mg", frequency: "Once at night" }] },
  { id: "rx-3", doctorName: "Dr. Farhana Islam", doctorTitle: "MBBS, FCPS (Medicine)", date: "2025-05-12", diagnosis: "Vitamin D Deficiency", status: "Completed", notes: "6-week course completed.", medications: [{ name: "Vitamin D3", dosage: "60000 IU", frequency: "Once weekly" }] },
];

export const DEMO_LABS = [
  { id: "lab-1", title: "Complete Blood Count (CBC)", category: "Blood Test", date: "2025-11-02", labName: "Evercare Hospital Lab", summary: "All parameters within reference range.", results: [{ test: "Hemoglobin", value: "13.2", unit: "g/dL", range: "12.0–15.5", flag: "Normal" }, { test: "WBC", value: "7.4", unit: "×10⁹/L", range: "4.0–11.0", flag: "Normal" }, { test: "Platelets", value: "285", unit: "×10⁹/L", range: "150–400", flag: "Normal" }, { test: "ESR", value: "12", unit: "mm/hr", range: "0–20", flag: "Normal" }] },
  { id: "lab-2", title: "HbA1c & Fasting Glucose", category: "Diabetes", date: "2025-10-20", labName: "BIRDEM Lab", summary: "HbA1c improved from 7.8% to 7.1%. Fasting glucose slightly above target.", results: [{ test: "HbA1c", value: "7.1", unit: "%", range: "< 5.7 (normal)", flag: "High" }, { test: "Fasting Glucose", value: "118", unit: "mg/dL", range: "70–99", flag: "High" }, { test: "Postprandial Glucose", value: "156", unit: "mg/dL", range: "< 140", flag: "High" }] },
  { id: "lab-3", title: "Lipid Profile", category: "Lipid Profile", date: "2025-08-15", labName: "Evercare Hospital Lab", summary: "Total cholesterol and LDL improved on statin therapy.", results: [{ test: "Total Cholesterol", value: "178", unit: "mg/dL", range: "< 200", flag: "Normal" }, { test: "LDL", value: "98", unit: "mg/dL", range: "< 100", flag: "Normal" }, { test: "HDL", value: "52", unit: "mg/dL", range: "> 50", flag: "Normal" }, { test: "Triglycerides", value: "142", unit: "mg/dL", range: "< 150", flag: "Normal" }] },
  { id: "lab-4", title: "Vitamin D (25-OH)", category: "Vitamin", date: "2025-05-12", labName: "Square Hospital Lab", summary: "Vitamin D level low — supplementation advised.", results: [{ test: "Vitamin D (25-OH)", value: "18", unit: "ng/mL", range: "30–100", flag: "Low" }, { test: "Calcium", value: "9.4", unit: "mg/dL", range: "8.5–10.5", flag: "Normal" }] },
];

export function demoAppointments() {
  const future1 = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const future2 = new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  return [
    { id: "appt-1", provider: "Dr. Farhana Islam", specialty: "Internal Medicine", date: future1, time: "10:30", location: "BIRDEM, Shahbagh", type: "In-person", status: "Upcoming", reason: "Diabetes follow-up, review HbA1c" },
    { id: "appt-2", provider: "Dr. Kamrul Hasan", specialty: "Cardiology", date: future2, time: "15:00", location: "Evercare Hospital, Bashundhara", type: "In-person", status: "Upcoming", reason: "Lipid profile review" },
    { id: "appt-3", provider: "Dr. Farhana Islam", specialty: "Internal Medicine", date: "2025-10-20", time: "11:00", location: "BIRDEM, Shahbagh", type: "In-person", status: "Completed", reason: "Diabetes consultation" },
    { id: "appt-4", provider: "Dr. Kamrul Hasan", specialty: "Cardiology", date: "2025-08-15", time: "14:30", location: "Evercare Hospital", type: "In-person", status: "Completed", reason: "ECG and lipid review" },
  ];
}

export const DEMO_MEDICATIONS = [
  { id: "med-1", name: "Metformin", dosage: "500mg", frequency: "Twice daily", schedule: ["08:00", "20:00"], startDate: "2024-01-15", endDate: null, adherence: 92, status: "Active", notes: "Take with food." },
  { id: "med-2", name: "Losartan", dosage: "50mg", frequency: "Once daily", schedule: ["08:00"], startDate: "2024-01-15", endDate: null, adherence: 88, status: "Active", notes: "Morning dose." },
  { id: "med-3", name: "Atorvastatin", dosage: "20mg", frequency: "Once at night", schedule: ["21:00"], startDate: "2025-08-15", endDate: null, adherence: 95, status: "Active", notes: "Take at night." },
  { id: "med-4", name: "Vitamin D3", dosage: "60000 IU", frequency: "Once weekly", schedule: ["09:00"], startDate: "2025-05-12", endDate: "2025-06-23", adherence: 100, status: "Completed", notes: "6-week course." },
];

export const DEMO_TIMELINE = [
  { id: "tl-1", type: "Diagnosis", title: "Type 2 Diabetes diagnosed", description: "HbA1c 7.8% at first presentation. Lifestyle counseling provided.", date: "2024-01-15", category: "Endocrinology" },
  { id: "tl-2", type: "Prescription", title: "Started Metformin & Losartan", description: "Initial therapy for diabetes and hypertension.", date: "2024-01-15", category: "Internal Medicine" },
  { id: "tl-3", type: "Lab Report", title: "Vitamin D deficiency identified", description: "25-OH Vitamin D 18 ng/mL — supplementation started.", date: "2025-05-12", category: "Laboratory" },
  { id: "tl-4", type: "Consultation", title: "Diabetes follow-up with Dr. Farhana Islam", description: "HbA1c improved to 7.1%. Medication continued.", date: "2025-10-20", category: "Internal Medicine" },
  { id: "tl-5", type: "Lab Report", title: "CBC panel — all normal", description: "Routine checkup at Evercare Hospital.", date: "2025-11-02", category: "Laboratory" },
  { id: "tl-6", type: "Record", title: "Influenza vaccination", description: "Seasonal vaccine administered at ICDDR,B Clinic.", date: "2025-09-10", category: "Preventive Care" },
];

export const DEMO_FAMILY = [
  { id: "fam-1", name: "Abdul Rahman", relationship: "Father", age: 68, bloodGroup: "B+", conditions: ["Hypertension", "Type 2 Diabetes"], allergies: [], notes: "On daily medication. Annual cardiac checkup." },
  { id: "fam-2", name: "Shirin Akter", relationship: "Mother", age: 62, bloodGroup: "O+", conditions: ["Hypothyroidism"], allergies: ["Sulfa drugs"], notes: "Thyroid medication daily." },
  { id: "fam-3", name: "Tanvir Rahman", relationship: "Spouse", age: 32, bloodGroup: "A+", conditions: [], allergies: [], notes: "No chronic conditions." },
  { id: "fam-4", name: "Nusrat Rahman", relationship: "Daughter", age: 6, bloodGroup: "B+", conditions: [], allergies: ["Peanuts"], notes: "Allergy alert for school." },
];

export function demoNotifications() {
  const future1 = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  return [
    { id: "ntf-1", title: "Appointment reminder", message: `You have an appointment with Dr. Farhana Islam on ${future1} at 10:30. Bring your medication list.`, type: "appointment", isRead: false },
    { id: "ntf-2", title: "Medication reminder", message: "Metformin 500mg — take at 8:00 PM with food.", type: "medication", isRead: false },
    { id: "ntf-3", title: "Lab report available", message: "Your CBC report from Evercare Hospital Lab is now in your library.", type: "lab", isRead: true },
  ];
}
