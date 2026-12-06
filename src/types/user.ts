export type DemoUserRole = "student" | "tutor" | "admin"

export type DemoUser = {
  name: string
  email: string
  role: DemoUserRole
}
