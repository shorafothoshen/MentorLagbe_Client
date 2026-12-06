import Link from "next/link"
import { TuitionCard } from "@/components/tuition/TuitionCard"
import { SectionHeading } from "@/components/shared/SectionHeading"

const items = [
  { title: "HSC Mathematics · 2 days/week", tutor: "Nusrat Jahan", subject: "Mathematics", location: "Dhanmondi, Dhaka", rate: "৳8,000 / month", initials: "NJ" },
  { title: "Class 9 Physics · Small group", tutor: "Rafi Ahmed", subject: "Physics", location: "Uttara, Dhaka", rate: "৳6,500 / month", initials: "RA" },
]

export function FeaturedTuitions() {
  return <section className="page-wrap section-space"><div className="flex flex-wrap items-end justify-between gap-5"><SectionHeading eyebrow="Handpicked for you" title="Featured tuitions" description="A few opportunities from our sample tutor community."/><Link href="/tuitions" className="button-secondary">Browse all</Link></div><div className="mt-8 grid gap-4 md:grid-cols-2">{items.map((item) => <TuitionCard key={item.title} tuition={item} />)}</div></section>
}
