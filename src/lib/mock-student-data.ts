export type StudentApplicationStatus =
  | "pending"
  | "accepted"
  | "rejected"
  | "cancelled";

export type StudentApplication = {
  id: string;
  title: string;
  tutorName: string;
  tutorEmail: string;
  monthlyFee: number;
  appliedDate: string;
  status: StudentApplicationStatus;
};

export const MOCK_STUDENT_APPLICATIONS: StudentApplication[] = [
  {
    id: "application-001",
    title: "HSC Mathematics tutor",
    tutorName: "Nusrat Jahan",
    tutorEmail: "nusrat.jahan@example.com",
    monthlyFee: 8000,
    appliedDate: "Jun 12, 2026",
    status: "pending",
  },
  {
    id: "application-002",
    title: "English writing · Class 6–8",
    tutorName: "Samira Noor",
    tutorEmail: "samira.noor@example.com",
    monthlyFee: 5000,
    appliedDate: "Jun 10, 2026",
    status: "accepted",
  },
  {
    id: "application-003",
    title: "Class 9 Physics",
    tutorName: "Ahsan Karim",
    tutorEmail: "ahsan.karim@example.com",
    monthlyFee: 7000,
    appliedDate: "Jun 08, 2026",
    status: "pending",
  },
  {
    id: "application-004",
    title: "Class 10 Chemistry revision",
    tutorName: "Farhana Karim",
    tutorEmail: "farhana.karim@example.com",
    monthlyFee: 6000,
    appliedDate: "Jun 05, 2026",
    status: "rejected",
  },
];
