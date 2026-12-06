import Link from "next/link"

export function Footer() {
  return <footer className="mt-12 bg-emerald-950 py-10 text-white"><div className="page-wrap flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"><div><Link href="/" className="text-xl font-black">MentorLagbe.</Link><p className="mt-2 text-sm text-emerald-100/70">Helping learners find the right guide.</p></div><div className="flex gap-5 text-sm text-emerald-100/80"><Link href="/about">About</Link><Link href="/pricing">Pricing</Link><Link href="/tuitions">Browse tuitions</Link></div><p className="text-xs text-emerald-100/50">Static design preview</p></div></footer>
}
