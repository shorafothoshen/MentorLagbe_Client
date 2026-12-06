import { SectionHeading } from "@/components/shared/SectionHeading"

export function Testimonials() {
  return <section className="bg-[#edf4ee] py-20"><div className="page-wrap"><SectionHeading eyebrow="Kind words" title="Learning feels better together."/><div className="mt-8 grid gap-4 md:grid-cols-2"><blockquote className="surface-card p-7"><p className="text-lg leading-7">“My tutor made a difficult subject feel possible. I finally enjoy practicing math.”</p><footer className="muted mt-5 text-sm font-semibold">— Ayesha, student · demo testimonial</footer></blockquote><blockquote className="surface-card p-7"><p className="text-lg leading-7">“It was simple to find learners who matched the subjects I love teaching.”</p><footer className="muted mt-5 text-sm font-semibold">— Rafi, tutor · demo testimonial</footer></blockquote></div></div></section>
}
