export type ApplicationStatus =
  | "Applied"
  | "Reviewing"
  | "Shortlisted"
  | "Accepted"
  | "Rejected"
  | "Withdrawn";

export type Application = {
  _id: string;
  tuitionId: string;
  tuitionTitle: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  tutorId: string;
  status: ApplicationStatus;
  coverLetter: string;
  createdAt: string;
};

export type DemoApplicationStatus =
  | "Applied"
  | "Reviewing"
  | "Shortlisted"
  | "Rejected";

export type DemoApplication = {
  tuitionTitle: string;
  status: DemoApplicationStatus;
  createdAt: string;
};
