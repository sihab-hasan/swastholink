export type User = { id: string; name: string; email: string };
export type Profile = {
  dob: string | null; gender: string | null; phone: string | null; address: string | null;
  bloodGroup: string | null; heightCm: number | null; weightKg: number | null;
  allergies: string[]; conditions: string[]; surgeries: { name: string; year: string }[];
  emergencyContacts: { name: string; relation: string; phone: string }[];
};
export type MedicalRecord = { id: string; title: string; category: string; provider: string | null; date: string; fileName: string | null; fileType: string | null; fileSize: string | null; notes: string | null };
export type Prescription = { id: string; doctorName: string; doctorTitle: string | null; date: string; diagnosis: string | null; medications: { name: string; dosage: string; frequency: string }[]; notes: string | null; status: string | null };
export type LabReport = { id: string; title: string; category: string; date: string; labName: string | null; results: { test: string; value: string; unit: string; range: string; flag: string }[]; summary: string | null };
export type Appointment = { id: string; provider: string; specialty: string | null; date: string; time: string; location: string | null; type: string | null; status: string | null; reason: string | null };
export type Medication = { id: string; name: string; dosage: string; frequency: string; schedule: string[]; startDate: string | null; endDate: string | null; adherence: number; status: string | null; notes: string | null };
export type TimelineEvent = { id: string; type: string; title: string; description: string | null; date: string; category: string | null };
export type FamilyMember = { id: string; name: string; relationship: string; age: number | null; bloodGroup: string | null; conditions: string[]; allergies: string[]; notes: string | null };
