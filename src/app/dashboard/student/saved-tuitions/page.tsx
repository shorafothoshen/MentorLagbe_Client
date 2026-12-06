import { TuitionCard } from "@/components/tuition/TuitionCard"

export default function SavedTuitionsPage() {
  return <><h1 className="text-3xl font-bold">Saved tuitions</h1><p className="muted mt-2">A few sample opportunities saved for later.</p><div className="mt-6 grid gap-4"><TuitionCard tuition={{ title: "HSC Mathematics · 2 days/week", tutor: "Nusrat Jahan", subject: "Mathematics", location: "Dhanmondi, Dhaka", rate: "৳8,000 / month", initials: "NJ" }} /><TuitionCard tuition={{ title: "English writing · Class 6–8", tutor: "Samira Noor", subject: "English", location: "Online", rate: "৳5,000 / month", initials: "SN" }} /></div></>
}
