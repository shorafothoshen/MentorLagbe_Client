import Link from "next/link"

export function Topbar() {
  return <header className="flex h-[68px] items-center justify-between border-b border-[var(--line)] bg-white px-5 lg:px-8"><p className="text-sm font-semibold text-slate-600">Dashboard preview</p><div className="flex items-center gap-3"><span className="hidden text-sm text-slate-600 sm:block">Demo User</span><Link className="grid size-9 place-items-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-900" href="/dashboard/profile">DU</Link></div></header>
}
