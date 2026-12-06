import Link from "next/link"

export function PricingSection() {
  return <section className="section-space"><div className="page-wrap rounded-[28px] bg-emerald-950 p-8 text-white md:p-12"><div className="grid items-center gap-8 md:grid-cols-[1fr_auto]"><div><p className="eyebrow !text-emerald-300">Straightforward pricing</p><h2 className="mt-3 max-w-xl text-3xl font-black sm:text-4xl">Great learning should feel within reach.</h2><p className="mt-3 max-w-lg text-emerald-100/70">Explore sample plans made for learners and tutors.</p></div><div className="rounded-2xl bg-white p-6 text-slate-900"><p className="text-sm font-bold">Community plan</p><p className="mt-2 text-4xl font-black">Free</p><p className="muted mt-1 text-sm">Start exploring</p><Link href="/pricing" className="button-primary mt-5 inline-flex">See plans</Link></div></div></div></section>
}
