import Link from "next/link"
import { ThemeToggle } from "./ThemeToggle"

const links = [["Tuitions", "/tuitions"], ["Pricing", "/pricing"], ["About", "/about"]]

export function Navbar() {
  return <header className="border-b border-[var(--line)] bg-white/90"><nav className="page-wrap flex h-[76px] items-center justify-between"><Link href="/" className="text-xl font-black tracking-tight">Mentor<span className="text-[var(--brand)]">Lagbe</span><span className="text-[var(--brand)]">.</span></Link><div className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">{links.map(([label, href]) => <Link key={href} href={href} className="hover:text-emerald-800">{label}</Link>)}</div><div className="flex items-center gap-3"><ThemeToggle /><Link href="/sign-in" className="hidden text-sm font-bold sm:block">Sign in</Link><Link href="/sign-up" className="button-primary text-sm">Get started</Link></div></nav></header>
}
