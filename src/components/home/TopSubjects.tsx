import { SectionHeading } from "@/components/shared/SectionHeading"

const subjects = [["📐", "Mathematics", "128 tutors"], ["🧪", "Science", "96 tutors"], ["📚", "English", "84 tutors"], ["💻", "ICT", "52 tutors"]]

export function TopSubjects() {
  return <section className="page-wrap section-space"><SectionHeading eyebrow="Popular subjects" title="A guide for every subject."/><div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">{subjects.map(([icon, subject, count]) => <article key={subject} className="surface-card p-5"><span className="text-3xl">{icon}</span><h3 className="mt-4 font-bold">{subject}</h3><p className="muted mt-1 text-sm">{count}</p></article>)}</div></section>
}
