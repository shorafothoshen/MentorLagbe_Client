import { SectionHeading } from "@/components/shared/SectionHeading"

export default function AboutPage() {
  return (
    <main className="page-wrap section-space">
      <SectionHeading eyebrow="About MentorLagbe" title="Better learning starts with the right connection." description="We are building a welcoming place for students, families, and tutors to find one another." />
      <div className="surface-card mt-10 grid gap-8 p-8 md:grid-cols-3">
        {[["Our mission", "Make quality tutoring easier to discover."], ["Our community", "Help learners and educators meet with confidence."], ["Our promise", "Keep the experience simple, thoughtful, and human."]].map(([title, text]) => <article key={title}><h2 className="text-lg font-bold">{title}</h2><p className="muted mt-2 leading-6">{text}</p></article>)}
      </div>
    </main>
  )
}
