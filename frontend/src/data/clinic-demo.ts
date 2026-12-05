export type DemoClinician = {
  id: string;
  name: string;
  title: string;
  specialty: string;
  hospital: string;
  area: string;
  experience: number;
  nextSlot: string;
  waitMinutes: number;
  available: boolean;
};

export const DEMO_CLINICIANS: DemoClinician[] = [
  {
    id: "farhana-islam",
    name: "Dr. Farhana Islam",
    title: "MBBS, FCPS (Medicine)",
    specialty: "Internal Medicine",
    hospital: "BIRDEM General Hospital",
    area: "Shahbagh, Dhaka",
    experience: 14,
    nextSlot: "Today, 3:30 PM",
    waitMinutes: 18,
    available: true,
  },
  {
    id: "nabila-chowdhury",
    name: "Dr. Nabila Chowdhury",
    title: "MBBS, MD (Endocrinology)",
    specialty: "Endocrinology",
    hospital: "BIRDEM General Hospital",
    area: "Shahbagh, Dhaka",
    experience: 11,
    nextSlot: "Today, 4:15 PM",
    waitMinutes: 25,
    available: true,
  },
  {
    id: "kamrul-hasan",
    name: "Dr. Kamrul Hasan",
    title: "MBBS, MD (Cardiology)",
    specialty: "Cardiology",
    hospital: "Evercare Hospital Dhaka",
    area: "Bashundhara, Dhaka",
    experience: 16,
    nextSlot: "Tomorrow, 10:00 AM",
    waitMinutes: 35,
    available: false,
  },
  {
    id: "tanvir-ahmed",
    name: "Dr. Tanvir Ahmed",
    title: "MBBS, MS (Orthopaedics)",
    specialty: "Orthopedics",
    hospital: "Square Hospitals Ltd",
    area: "Panthapath, Dhaka",
    experience: 12,
    nextSlot: "Today, 5:00 PM",
    waitMinutes: 20,
    available: true,
  },
  {
    id: "mahiya-sultana",
    name: "Dr. Mahiya Sultana",
    title: "MBBS, FCPS (Paediatrics)",
    specialty: "Pediatrics",
    hospital: "Bangladesh Shishu Hospital & Institute",
    area: "Sher-e-Bangla Nagar, Dhaka",
    experience: 9,
    nextSlot: "Tomorrow, 9:30 AM",
    waitMinutes: 30,
    available: true,
  },
  {
    id: "sayeed-ahmed",
    name: "Dr. Sayeed Ahmed",
    title: "MBBS, FCPS (Medicine)",
    specialty: "Internal Medicine",
    hospital: "Ibn Sina Specialized Hospital",
    area: "Dhanmondi, Dhaka",
    experience: 10,
    nextSlot: "Today, 6:00 PM",
    waitMinutes: 15,
    available: true,
  },
];

export type QueueStatus = "Waiting" | "Called" | "With clinician" | "Complete";

export type DemoQueueEntry = {
  token: string;
  patient: string;
  clinician: string;
  department: string;
  checkIn: string;
  status: QueueStatus;
  reason: string;
};

export const DEMO_HOSPITAL_QUEUE: DemoQueueEntry[] = [
  {
    token: "A-024",
    patient: "Ayesha Rahman",
    clinician: "Dr. Farhana Islam",
    department: "Internal Medicine",
    checkIn: "09:12",
    status: "Waiting",
    reason: "Follow-up visit",
  },
  {
    token: "C-018",
    patient: "Mahmudul Hasan",
    clinician: "Dr. Kamrul Hasan",
    department: "Cardiology",
    checkIn: "09:18",
    status: "Called",
    reason: "Heart health review",
  },
  {
    token: "P-011",
    patient: "Nusrat Akter",
    clinician: "Dr. Mahiya Sultana",
    department: "Pediatrics",
    checkIn: "09:25",
    status: "With clinician",
    reason: "Child wellness visit",
  },
  {
    token: "O-009",
    patient: "Tanvir Alam",
    clinician: "Dr. Tanvir Ahmed",
    department: "Orthopedics",
    checkIn: "09:31",
    status: "Waiting",
    reason: "Joint pain consultation",
  },
  {
    token: "E-016",
    patient: "Shirin Begum",
    clinician: "Dr. Nabila Chowdhury",
    department: "Endocrinology",
    checkIn: "09:42",
    status: "Complete",
    reason: "Lab result review",
  },
  {
    token: "A-025",
    patient: "Rafiq Uddin",
    clinician: "Dr. Farhana Islam",
    department: "Internal Medicine",
    checkIn: "09:48",
    status: "Waiting",
    reason: "Medication review",
  },
];
