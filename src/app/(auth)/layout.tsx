import type { ReactNode } from "react"
import Link from "next/link"

export default function AuthLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <main className="grid min-h-screen bg-white lg:grid-cols-2"><aside className="hidden flex-col justify-between bg-emerald-950 p-12 text-white lg:flex"><Link className="text-2xl font-black" href="/">MentorLagbe<span className="text-emerald-300">.</span></Link><p className="max-w-md text-4xl font-bold leading-tight">A little guidance can open a world of possibilities.</p><span className="text-sm text-emerald-100/70">A learning community demo</span></aside><section className="flex items-center justify-center p-6">{children}</section></main>
}
