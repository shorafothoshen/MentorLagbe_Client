export type ApplicationStatus = "pending" | "accepted" | "rejected";

export type ApplicationRecord = {
  _id: string;
  tuitionId: string;
  tuitionTitle: string;
  subject: string;
  monthlyFee: number;
  tutorId: string;
  tutorName: string;
  tutorEmail: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  preferredSchedule: string;
  studentNote: string;
  status: ApplicationStatus;
  appliedAt: string;
};
