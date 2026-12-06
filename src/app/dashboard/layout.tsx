import type { ReactNode } from "react"
import { Sidebar } from "@/components/dashboard/Sidebar"
import { Topbar } from "@/components/dashboard/Topbar"

export default function DashboardLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <div className="min-h-screen bg-[#f5f7f4] lg:grid lg:grid-cols-[250px_1fr]"><Sidebar /><div className="min-w-0"><Topbar /><main className="page-wrap py-8">{children}</main></div></div>
}
