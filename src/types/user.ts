export type UserRole = "student" | "tutor" | "admin";

export type User = {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  location: string;
  avatarImage: string;
  isActive: boolean;
  createdAt: string;
};

export type DemoUserRole = UserRole;

export type DemoUser = {
  name: string;
  email: string;
  role: DemoUserRole;
};
