export type DemoApplicationStatus = "Applied" | "Reviewing" | "Shortlisted" | "Rejected"

export type DemoApplication = {
  tuitionTitle: string
  status: DemoApplicationStatus
  createdAt: string
}
