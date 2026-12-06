import { TuitionCard } from "@/components/tuition/TuitionCard"
import { TuitionFilters } from "@/components/tuition/TuitionFilters"
import { Pagination } from "@/components/tuition/Pagination"

const demoTuitions = [
  { title: "HSC Mathematics · 2 days/week", tutor: "Nusrat Jahan", subject: "Mathematics", location: "Dhanmondi, Dhaka", rate: "৳8,000 / month", initials: "NJ" },
  { title: "Class 9 Physics · Small group", tutor: "Rafi Ahmed", subject: "Physics", location: "Uttara, Dhaka", rate: "৳6,500 / month", initials: "RA" },
  { title: "English writing · Class 6–8", tutor: "Samira Noor", subject: "English", location: "Online", rate: "৳5,000 / month", initials: "SN" },
]

export default function TuitionsPage() {
  return (
    <main className="page-wrap section-space">
      <p className="eyebrow">Find your match</p>
      <h1 className="section-heading mt-3">Tutoring that fits your goals.</h1>
      <p className="muted mt-3 max-w-xl">Browse sample opportunities. Search and filters are design-only in this preview.</p>
      <div className="mt-9 grid gap-7 lg:grid-cols-[250px_1fr]">
        <TuitionFilters />
        <section>
          <p className="mb-4 text-sm font-semibold">Showing 3 sample tuitions</p>
          <div className="grid gap-4">{demoTuitions.map((tuition) => <TuitionCard key={tuition.title} tuition={tuition} />)}</div>
          <Pagination />
        </section>
      </div>
    </main>
  )
}
