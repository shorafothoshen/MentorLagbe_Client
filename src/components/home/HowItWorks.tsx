import { SectionHeading } from "@/components/shared/SectionHeading"

const steps = [["01", "Share your goals", "Tell us what you want to learn and what works for you."], ["02", "Meet your match", "Explore tutors and tuition posts that fit your needs."], ["03", "Start learning", "Connect, make a plan, and grow at your own pace."]]

export function HowItWorks() {
  return <section className="bg-white py-20"><div className="page-wrap"><SectionHeading eyebrow="A simple start" title="Find your learning rhythm."/><div className="mt-9 grid gap-5 md:grid-cols-3">{steps.map(([number, title, detail]) => <article key={number} className="rounded-2xl border border-[var(--line)] p-6"><span className="text-sm font-black text-[var(--brand)]">{number}</span><h3 className="mt-5 text-xl font-bold">{title}</h3><p className="muted mt-2 leading-6">{detail}</p></article>)}</div></div></section>
}
