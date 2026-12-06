import Link from "next/link"

const items = [["Overview", "/dashboard"], ["Student", "/dashboard/student"], ["My applications", "/dashboard/student/my-applications"], ["Saved tuitions", "/dashboard/student/saved-tuitions"], ["Tutor", "/dashboard/tutor"], ["Post a tuition", "/dashboard/tutor/post-tuition"], ["My tuitions", "/dashboard/tutor/my-tuitions"], ["Applicants", "/dashboard/tutor/applicants"], ["Admin", "/dashboard/admin"], ["Users", "/dashboard/admin/users"], ["Tuitions", "/dashboard/admin/tuitions"], ["Transactions", "/dashboard/admin/transactions"], ["Profile", "/dashboard/profile"]]

export function Sidebar() {
  return <aside className="border-b border-[var(--line)] bg-white p-5 lg:min-h-screen lg:border-r lg:border-b-0"><Link className="text-xl font-black" href="/">Mentor<span className="text-[var(--brand)]">Lagbe.</span></Link><nav className="mt-6 flex gap-2 overflow-x-auto pb-2 lg:flex-col">{items.map(([label, href]) => <Link key={href} href={href} className="whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium text-slate-600 hover:bg-emerald-50 hover:text-emerald-900">{label}</Link>)}</nav></aside>
}
