import type { Application } from "@/types/application";
import type { Payment } from "@/types/payment";
import type { Tuition, TuitionClassLevel, TuitionSubject } from "@/types/tuition";
import type { User } from "@/types/user";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Browse tuitions", href: "/tuitions" },
  { label: "Pricing", href: "/pricing" },
  { label: "How it works", href: "/about" },
];

export const SUBJECTS: TuitionSubject[] = [
  "Math",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "Programming",
  "IELTS",
  "Accounting",
];

export const CLASS_LEVELS: TuitionClassLevel[] = [
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
  "HSC",
  "Admission",
  "University",
  "IELTS Preparation",
];

export const MOCK_TUITIONS = [
  {
    _id: "tui-001",
    title: "Build a strong foundation in Class 9 Mathematics",
    subject: "Math",
    classLevel: "Class 9",
    mode: "Offline",
    location: "Dhanmondi, Dhaka",
    monthlyFee: 6500,
    daysPerWeek: 4,
    bannerImage:
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1200&q=85",
    description:
      "Looking for a patient tutor to strengthen algebra, geometry, and problem-solving skills with weekly practice and clear progress updates.",
    tutorName: "Farhana Karim",
    tutorEmail: "farhana.karim@example.com",
    approvalStatus: "Approved",
    isActive: true,
    createdAt: "2026-03-16T09:30:00.000Z",
  },
  {
    _id: "tui-002",
    title: "HSC Physics with concepts, numericals, and board prep",
    subject: "Physics",
    classLevel: "HSC",
    mode: "Online",
    location: "Online, Bangladesh",
    monthlyFee: 8000,
    daysPerWeek: 5,
    bannerImage:
      "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?auto=format&fit=crop&w=1200&q=85",
    description:
      "HSC Physics lessons focused on conceptual clarity, guided numerical practice, and a monthly model test following the board syllabus.",
    tutorName: "Rafiul Islam",
    tutorEmail: "rafiul.islam@example.com",
    approvalStatus: "Approved",
    isActive: true,
    createdAt: "2026-03-14T11:00:00.000Z",
  },
  {
    _id: "tui-003",
    title: "Class 10 Chemistry revision and practical support",
    subject: "Chemistry",
    classLevel: "Class 10",
    mode: "Offline",
    location: "GEC Circle, Chattogram",
    monthlyFee: 6000,
    daysPerWeek: 4,
    bannerImage:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=85",
    description:
      "One-to-one chemistry tutoring covering reactions, equations, lab concepts, and exam-focused revision for SSC candidates.",
    tutorName: "Nusrat Jahan",
    tutorEmail: "nusrat.jahan@example.com",
    approvalStatus: "Approved",
    isActive: true,
    createdAt: "2026-03-12T08:15:00.000Z",
  },
  {
    _id: "tui-004",
    title: "Biology and admission preparation for medical aspirants",
    subject: "Biology",
    classLevel: "Admission",
    mode: "Online",
    location: "Online, Bangladesh",
    monthlyFee: 9000,
    daysPerWeek: 5,
    bannerImage:
      "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&q=85",
    description:
      "Structured medical admission preparation with chapter-wise biology lessons, timed MCQ sets, and individual feedback.",
    tutorName: "Tanvir Ahmed",
    tutorEmail: "tanvir.ahmed@example.com",
    approvalStatus: "Approved",
    isActive: true,
    createdAt: "2026-03-10T10:45:00.000Z",
  },
  {
    _id: "tui-005",
    title: "Friendly English tutor for Class 6 learner",
    subject: "English",
    classLevel: "Class 6",
    mode: "Offline",
    location: "Uttara Sector 7, Dhaka",
    monthlyFee: 5000,
    daysPerWeek: 3,
    bannerImage:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=85",
    description:
      "Help a curious learner improve grammar, reading comprehension, and confident spoken English through supportive practice.",
    tutorName: "Farhana Karim",
    tutorEmail: "farhana.karim@example.com",
    approvalStatus: "Approved",
    isActive: true,
    createdAt: "2026-03-08T07:30:00.000Z",
  },
  {
    _id: "tui-006",
    title: "Python programming mentor for first-year university student",
    subject: "Programming",
    classLevel: "University",
    mode: "Online",
    location: "Online, Bangladesh",
    monthlyFee: 10000,
    daysPerWeek: 3,
    bannerImage:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=85",
    description:
      "Practical Python mentoring from fundamentals to small portfolio projects, with code reviews and a flexible weekly learning plan.",
    tutorName: "Rafiul Islam",
    tutorEmail: "rafiul.islam@example.com",
    approvalStatus: "Approved",
    isActive: true,
    createdAt: "2026-03-06T14:00:00.000Z",
  },
  {
    _id: "tui-007",
    title: "IELTS preparation with speaking and writing feedback",
    subject: "IELTS",
    classLevel: "IELTS Preparation",
    mode: "Online",
    location: "Online, Bangladesh",
    monthlyFee: 7500,
    daysPerWeek: 4,
    bannerImage:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=85",
    description:
      "Personalised IELTS Academic coaching with speaking mock tests, writing corrections, and a weekly plan for all four modules.",
    tutorName: "Nusrat Jahan",
    tutorEmail: "nusrat.jahan@example.com",
    approvalStatus: "Approved",
    isActive: true,
    createdAt: "2026-03-04T12:20:00.000Z",
  },
  {
    _id: "tui-008",
    title: "HSC Accounting lessons with real exam practice",
    subject: "Accounting",
    classLevel: "HSC",
    mode: "Offline",
    location: "Mirpur 10, Dhaka",
    monthlyFee: 7000,
    daysPerWeek: 4,
    bannerImage:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85",
    description:
      "Learn accounting fundamentals, journal entries, and financial statements with regular board-style problem solving.",
    tutorName: "Tanvir Ahmed",
    tutorEmail: "tanvir.ahmed@example.com",
    approvalStatus: "Approved",
    isActive: true,
    createdAt: "2026-03-02T09:10:00.000Z",
  },
  {
    _id: "tui-009",
    title: "Math and homework support for Class 5",
    subject: "Math",
    classLevel: "Class 5",
    mode: "Offline",
    location: "Kazla, Rajshahi",
    monthlyFee: 4500,
    daysPerWeek: 3,
    bannerImage:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85",
    description:
      "A warm, step-by-step approach to arithmetic, fractions, and word problems, with regular communication for parents.",
    tutorName: "Farhana Karim",
    tutorEmail: "farhana.karim@example.com",
    approvalStatus: "Approved",
    isActive: true,
    createdAt: "2026-02-27T13:40:00.000Z",
  },
  {
    _id: "tui-010",
    title: "HSC Chemistry second-paper focused coaching",
    subject: "Chemistry",
    classLevel: "HSC",
    mode: "Online",
    location: "Online, Bangladesh",
    monthlyFee: 7800,
    daysPerWeek: 4,
    bannerImage:
      "https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?auto=format&fit=crop&w=1200&q=85",
    description:
      "Focused support for organic chemistry and quantitative topics, including doubt-clearing sessions before assessments.",
    tutorName: "Rafiul Islam",
    tutorEmail: "rafiul.islam@example.com",
    approvalStatus: "Approved",
    isActive: true,
    createdAt: "2026-02-24T08:00:00.000Z",
  },
  {
    _id: "tui-011",
    title: "Biology tuition for Class 9 with diagrams and revision",
    subject: "Biology",
    classLevel: "Class 9",
    mode: "Offline",
    location: "Sonadanga, Khulna",
    monthlyFee: 5200,
    daysPerWeek: 3,
    bannerImage:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=85",
    description:
      "Clear biology lessons using diagrams, short quizzes, and spaced revision to make each chapter easier to remember.",
    tutorName: "Tanvir Ahmed",
    tutorEmail: "tanvir.ahmed@example.com",
    approvalStatus: "Approved",
    isActive: true,
    createdAt: "2026-02-21T15:25:00.000Z",
  },
  {
    _id: "tui-012",
    title: "English grammar and writing for Class 8",
    subject: "English",
    classLevel: "Class 8",
    mode: "Offline",
    location: "Panchlaish, Chattogram",
    monthlyFee: 4800,
    daysPerWeek: 3,
    bannerImage:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=85",
    description:
      "Regular practice in grammar, paragraph writing, and comprehension to build accuracy and confidence ahead of school exams.",
    tutorName: "Nusrat Jahan",
    tutorEmail: "nusrat.jahan@example.com",
    approvalStatus: "Approved",
    isActive: true,
    createdAt: "2026-02-18T10:05:00.000Z",
  },
] satisfies Tuition[];

export type Testimonial = {
  _id: string;
  name: string;
  role: "Student" | "Parent";
  location: string;
  quote: string;
  rating: 5;
  avatarImage: string;
};

export const MOCK_TESTIMONIALS = [
  {
    _id: "test-001",
    name: "Ayesha Rahman",
    role: "Student",
    location: "Dhanmondi, Dhaka",
    quote:
      "My tutor made physics feel manageable for the first time. The lessons were organised around my weak areas, and I went into my HSC exams feeling prepared.",
    rating: 5,
    avatarImage:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80",
  },
  {
    _id: "test-002",
    name: "Mahin Chowdhury",
    role: "Student",
    location: "Nasirabad, Chattogram",
    quote:
      "I found a programming mentor who explains concepts patiently and gives useful feedback on my code. I now have projects I am proud to show.",
    rating: 5,
    avatarImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
  },
  {
    _id: "test-003",
    name: "Jannatul Ferdous",
    role: "Student",
    location: "Rajshahi",
    quote:
      "The IELTS sessions were flexible around university and the writing feedback was very specific. I could clearly see what to improve each week.",
    rating: 5,
    avatarImage:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=240&q=80",
  },
  {
    _id: "test-004",
    name: "Nabila Sultana",
    role: "Parent",
    location: "Uttara, Dhaka",
    quote:
      "We needed a kind tutor who could help our daughter regain confidence in English. The match has been excellent, and communication is always clear.",
    rating: 5,
    avatarImage:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&q=80",
  },
  {
    _id: "test-005",
    name: "Sakib Hasan",
    role: "Student",
    location: "Sylhet",
    quote:
      "Finding an admission biology tutor from Sylhet used to be difficult. Online sessions gave me access to a great teacher and a consistent study routine.",
    rating: 5,
    avatarImage:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&q=80",
  },
  {
    _id: "test-006",
    name: "Farzana Akter",
    role: "Parent",
    location: "Khulna",
    quote:
      "The platform made it easy to compare tutors and choose someone nearby. Our son now looks forward to his biology lessons and keeps up with schoolwork.",
    rating: 5,
    avatarImage:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=240&q=80",
  },
] satisfies Testimonial[];

export const MOCK_USERS = [
  {
    _id: "usr-tutor-001",
    name: "Farhana Karim",
    email: "farhana.karim@example.com",
    role: "tutor",
    location: "Dhanmondi, Dhaka",
    avatarImage:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=240&q=80",
    isActive: true,
    createdAt: "2025-11-18T08:00:00.000Z",
  },
  {
    _id: "usr-tutor-002",
    name: "Rafiul Islam",
    email: "rafiul.islam@example.com",
    role: "tutor",
    location: "Mirpur, Dhaka",
    avatarImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
    isActive: true,
    createdAt: "2025-12-02T10:30:00.000Z",
  },
  {
    _id: "usr-tutor-003",
    name: "Nusrat Jahan",
    email: "nusrat.jahan@example.com",
    role: "tutor",
    location: "Panchlaish, Chattogram",
    avatarImage:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80",
    isActive: true,
    createdAt: "2025-12-15T07:45:00.000Z",
  },
  {
    _id: "usr-tutor-004",
    name: "Tanvir Ahmed",
    email: "tanvir.ahmed@example.com",
    role: "tutor",
    location: "Sonadanga, Khulna",
    avatarImage:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&q=80",
    isActive: true,
    createdAt: "2026-01-03T09:20:00.000Z",
  },
  {
    _id: "usr-student-001",
    name: "Ayesha Rahman",
    email: "ayesha.rahman@example.com",
    role: "student",
    location: "Dhanmondi, Dhaka",
    avatarImage:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=240&q=80",
    isActive: true,
    createdAt: "2026-01-12T12:00:00.000Z",
  },
  {
    _id: "usr-student-002",
    name: "Mahin Chowdhury",
    email: "mahin.chowdhury@example.com",
    role: "student",
    location: "Nasirabad, Chattogram",
    avatarImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
    isActive: true,
    createdAt: "2026-01-20T08:50:00.000Z",
  },
  {
    _id: "usr-student-003",
    name: "Jannatul Ferdous",
    email: "jannatul.ferdous@example.com",
    role: "student",
    location: "Rajshahi",
    avatarImage:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&q=80",
    isActive: true,
    createdAt: "2026-02-01T14:10:00.000Z",
  },
  {
    _id: "usr-admin-001",
    name: "Sadia Islam",
    email: "sadia.islam@example.com",
    role: "admin",
    location: "Banani, Dhaka",
    avatarImage:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=240&q=80",
    isActive: true,
    createdAt: "2025-10-25T06:30:00.000Z",
  },
] satisfies User[];

export const MOCK_APPLICATIONS = [
  {
    _id: "app-001",
    tuitionId: "tui-001",
    tuitionTitle: "Build a strong foundation in Class 9 Mathematics",
    studentId: "usr-student-001",
    studentName: "Ayesha Rahman",
    studentEmail: "ayesha.rahman@example.com",
    tutorId: "usr-tutor-001",
    status: "Applied",
    coverLetter:
      "I want to improve my algebra and geometry before the next school assessment. I can attend after 4 pm on weekdays.",
    createdAt: "2026-03-18T10:15:00.000Z",
  },
  {
    _id: "app-002",
    tuitionId: "tui-002",
    tuitionTitle: "HSC Physics with concepts, numericals, and board prep",
    studentId: "usr-student-002",
    studentName: "Mahin Chowdhury",
    studentEmail: "mahin.chowdhury@example.com",
    tutorId: "usr-tutor-002",
    status: "Reviewing",
    coverLetter:
      "I am preparing for the HSC exam and need regular numerical practice, especially in mechanics and electricity.",
    createdAt: "2026-03-17T13:40:00.000Z",
  },
  {
    _id: "app-003",
    tuitionId: "tui-003",
    tuitionTitle: "Class 10 Chemistry revision and practical support",
    studentId: "usr-student-003",
    studentName: "Jannatul Ferdous",
    studentEmail: "jannatul.ferdous@example.com",
    tutorId: "usr-tutor-003",
    status: "Shortlisted",
    coverLetter:
      "I would like help revising chemistry topics and understanding the practical portion before my SSC exams.",
    createdAt: "2026-03-16T16:05:00.000Z",
  },
  {
    _id: "app-004",
    tuitionId: "tui-004",
    tuitionTitle: "Biology and admission preparation for medical aspirants",
    studentId: "usr-student-001",
    studentName: "Ayesha Rahman",
    studentEmail: "ayesha.rahman@example.com",
    tutorId: "usr-tutor-004",
    status: "Accepted",
    coverLetter:
      "I am targeting medical admission and want a structured biology plan with frequent MCQ practice.",
    createdAt: "2026-03-15T09:25:00.000Z",
  },
  {
    _id: "app-005",
    tuitionId: "tui-006",
    tuitionTitle: "Python programming mentor for first-year university student",
    studentId: "usr-student-002",
    studentName: "Mahin Chowdhury",
    studentEmail: "mahin.chowdhury@example.com",
    tutorId: "usr-tutor-002",
    status: "Rejected",
    coverLetter:
      "I know a little Python and want to build practical projects while learning clean coding habits.",
    createdAt: "2026-03-13T11:50:00.000Z",
  },
  {
    _id: "app-006",
    tuitionId: "tui-007",
    tuitionTitle: "IELTS preparation with speaking and writing feedback",
    studentId: "usr-student-003",
    studentName: "Jannatul Ferdous",
    studentEmail: "jannatul.ferdous@example.com",
    tutorId: "usr-tutor-003",
    status: "Applied",
    coverLetter:
      "I plan to sit for IELTS Academic in a few months and need help improving writing task 2 and speaking fluency.",
    createdAt: "2026-03-12T07:35:00.000Z",
  },
  {
    _id: "app-007",
    tuitionId: "tui-009",
    tuitionTitle: "Math and homework support for Class 5",
    studentId: "usr-student-001",
    studentName: "Ayesha Rahman",
    studentEmail: "ayesha.rahman@example.com",
    tutorId: "usr-tutor-001",
    status: "Reviewing",
    coverLetter:
      "I am applying on behalf of my younger brother, who needs regular support with fractions and word problems.",
    createdAt: "2026-03-10T12:20:00.000Z",
  },
  {
    _id: "app-008",
    tuitionId: "tui-011",
    tuitionTitle: "Biology tuition for Class 9 with diagrams and revision",
    studentId: "usr-student-002",
    studentName: "Mahin Chowdhury",
    studentEmail: "mahin.chowdhury@example.com",
    tutorId: "usr-tutor-004",
    status: "Accepted",
    coverLetter:
      "I want to improve my biology results and learn how to draw and label diagrams accurately.",
    createdAt: "2026-03-08T15:00:00.000Z",
  },
] satisfies Application[];

export const MOCK_PAYMENTS = [
  {
    _id: "pay-001",
    reference: "MLG-2026-0001",
    applicationId: "app-004",
    tuitionId: "tui-004",
    payerId: "usr-student-001",
    payerName: "Ayesha Rahman",
    amount: 9000,
    currency: "BDT",
    status: "Completed",
    paymentMethod: "bKash",
    createdAt: "2026-03-18T08:20:00.000Z",
  },
  {
    _id: "pay-002",
    reference: "MLG-2026-0002",
    applicationId: "app-008",
    tuitionId: "tui-011",
    payerId: "usr-student-002",
    payerName: "Mahin Chowdhury",
    amount: 5200,
    currency: "BDT",
    status: "Completed",
    paymentMethod: "Nagad",
    createdAt: "2026-03-17T07:55:00.000Z",
  },
  {
    _id: "pay-003",
    reference: "MLG-2026-0003",
    applicationId: "app-002",
    tuitionId: "tui-002",
    payerId: "usr-student-002",
    payerName: "Mahin Chowdhury",
    amount: 8000,
    currency: "BDT",
    status: "Pending",
    paymentMethod: "bKash",
    createdAt: "2026-03-16T17:10:00.000Z",
  },
  {
    _id: "pay-004",
    reference: "MLG-2026-0004",
    applicationId: "app-003",
    tuitionId: "tui-003",
    payerId: "usr-student-003",
    payerName: "Jannatul Ferdous",
    amount: 6000,
    currency: "BDT",
    status: "Completed",
    paymentMethod: "Bank card",
    createdAt: "2026-03-15T12:40:00.000Z",
  },
  {
    _id: "pay-005",
    reference: "MLG-2026-0005",
    applicationId: "app-001",
    tuitionId: "tui-001",
    payerId: "usr-student-001",
    payerName: "Ayesha Rahman",
    amount: 6500,
    currency: "BDT",
    status: "Failed",
    paymentMethod: "Nagad",
    createdAt: "2026-03-14T10:05:00.000Z",
  },
  {
    _id: "pay-006",
    reference: "MLG-2026-0006",
    applicationId: "app-006",
    tuitionId: "tui-007",
    payerId: "usr-student-003",
    payerName: "Jannatul Ferdous",
    amount: 7500,
    currency: "BDT",
    status: "Pending",
    paymentMethod: "bKash",
    createdAt: "2026-03-13T09:15:00.000Z",
  },
  {
    _id: "pay-007",
    reference: "MLG-2026-0007",
    applicationId: "app-005",
    tuitionId: "tui-006",
    payerId: "usr-student-002",
    payerName: "Mahin Chowdhury",
    amount: 10000,
    currency: "BDT",
    status: "Refunded",
    paymentMethod: "Bank card",
    createdAt: "2026-03-11T14:30:00.000Z",
  },
  {
    _id: "pay-008",
    reference: "MLG-2026-0008",
    applicationId: "app-007",
    tuitionId: "tui-009",
    payerId: "usr-student-001",
    payerName: "Ayesha Rahman",
    amount: 4500,
    currency: "BDT",
    status: "Completed",
    paymentMethod: "bKash",
    createdAt: "2026-03-09T08:45:00.000Z",
  },
] satisfies Payment[];
