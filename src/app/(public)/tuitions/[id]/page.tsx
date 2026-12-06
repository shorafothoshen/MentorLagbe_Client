import Link from "next/link"
import { ApplyModal } from "@/components/tuition/ApplyModal"
import { StatusBadge } from "@/components/shared/StatusBadge"

export default async function TuitionDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return (
    <main className="page-wrap section-space">
      <Link href="/tuitions" className="muted text-sm">← All tuitions</Link>
      <section className="surface-card mt-6 p-7 md:p-10">
        <div className="flex flex-wrap items-center gap-3"><StatusBadge label="Open for applications" /><span className="muted text-sm">Demo listing · #{id}</span></div>
        <h1 className="mt-5 max-w-3xl text-3xl font-extrabold tracking-tight md:text-5xl">Looking for a caring HSC Mathematics tutor</h1>
        <p className="muted mt-4">Dhanmondi, Dhaka · 3 days per week · ৳8,000 / month</p>
        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_280px]">
          <div><h2 className="text-xl font-bold">About this tuition</h2><p className="muted mt-3 leading-7">We are looking for a patient tutor to help a motivated student build confidence in mathematics and prepare for upcoming exams.</p></div>
          <aside className="surface-card p-5"><p className="eyebrow">Tutor preference</p><p className="mt-3 font-semibold">Experienced university student</p><p className="muted mt-2 text-sm">Female tutor preferred · In person</p><ApplyModal /></aside>
        </div>
      </section>
    </main>
  )
}
