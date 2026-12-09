import type { Tuition } from "@/types/tuition";

export type TutorApplicantStatus = "pending" | "accepted" | "rejected";

export type TutorApplicant = {
  id: string;
  studentName: string;
  email: string;
  phone: string;
  schedule: string;
  note: string;
  tuitionId: string;
  tuitionTitle: string;
  status: TutorApplicantStatus;
};

export const MOCK_TUTOR_TUITIONS: Tuition[] = [
  {
    _id: "tutor-tuition-001",
    title: "HSC Mathematics · Board exam preparation",
    subject: "Math",
    classLevel: "HSC",
    mode: "Offline",
    location: "Mirpur, Dhaka",
    monthlyFee: 8000,
    daysPerWeek: 4,
    bannerImage:
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1200&q=85",
    description:
      "Build confidence in algebra, calculus, and board exam problem solving.",
    tutorName: "Demo Tutor",
    tutorEmail: "tutor@example.com",
    approvalStatus: "Approved",
    isActive: true,
    createdAt: "2026-06-12T09:30:00.000Z",
  },
  {
    _id: "tutor-tuition-002",
    title: "Class 8 Biology and general science",
    subject: "Biology",
    classLevel: "Class 8",
    mode: "Online",
    location: "Online, Bangladesh",
    monthlyFee: 5500,
    daysPerWeek: 3,
    bannerImage:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=85",
    description:
      "Friendly weekly lessons covering core science concepts and revision.",
    tutorName: "Demo Tutor",
    tutorEmail: "tutor@example.com",
    approvalStatus: "Approved",
    isActive: true,
    createdAt: "2026-06-09T10:00:00.000Z",
  },
  {
    _id: "tutor-tuition-003",
    title: "English conversation for university admission",
    subject: "English",
    classLevel: "Admission",
    mode: "Online",
    location: "Online, Bangladesh",
    monthlyFee: 6500,
    daysPerWeek: 2,
    bannerImage:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=85",
    description:
      "Practice spoken English, vocabulary, and interview communication.",
    tutorName: "Demo Tutor",
    tutorEmail: "tutor@example.com",
    approvalStatus: "Pending",
    isActive: false,
    createdAt: "2026-06-05T08:30:00.000Z",
  },
];

export const MOCK_TUTOR_APPLICANTS: TutorApplicant[] = [
  {
    id: "tutor-applicant-001",
    studentName: "Ayesha Rahman",
    email: "ayesha.rahman@example.com",
    phone: "+880 1712-345678",
    schedule: "Sun, Tue, Thu · after 5 PM",
    note: "I am preparing for my HSC exams and need help with calculus.",
    tuitionId: "tutor-tuition-001",
    tuitionTitle: "HSC Mathematics · Board exam preparation",
    status: "pending",
  },
  {
    id: "tutor-applicant-002",
    studentName: "Tahmid Hasan",
    email: "tahmid.hasan@example.com",
    phone: "+880 1812-456789",
    schedule: "Mon, Wed · after 6 PM",
    note: "I would like to strengthen my science fundamentals.",
    tuitionId: "tutor-tuition-002",
    tuitionTitle: "Class 8 Biology and general science",
    status: "pending",
  },
  {
    id: "tutor-applicant-003",
    studentName: "Maliha Rahman",
    email: "maliha.rahman@example.com",
    phone: "+880 1912-567890",
    schedule: "Friday and Saturday · flexible",
    note: "I need regular speaking practice for admission interviews.",
    tuitionId: "tutor-tuition-003",
    tuitionTitle: "English conversation for university admission",
    status: "accepted",
  },
  {
    id: "tutor-applicant-004",
    studentName: "Nabila Islam",
    email: "nabila.islam@example.com",
    phone: "+880 1612-678901",
    schedule: "Sun, Tue · 4 PM onward",
    note: "Looking for a patient tutor with a structured weekly plan.",
    tuitionId: "tutor-tuition-001",
    tuitionTitle: "HSC Mathematics · Board exam preparation",
    status: "pending",
  },
];
