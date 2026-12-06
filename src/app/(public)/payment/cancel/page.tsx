import Link from "next/link"

export default function PaymentCancelPage() {
  return <main className="page-wrap py-28"><section className="surface-card mx-auto max-w-xl p-9 text-center"><div className="mx-auto grid size-14 place-items-center rounded-full bg-amber-100 text-2xl text-amber-700">!</div><p className="eyebrow mt-6">Demo payment state</p><h1 className="mt-3 text-3xl font-bold">Payment not completed</h1><p className="muted mt-3">This screen is for design preview only.</p><Link className="button-secondary mt-7 inline-flex" href="/pricing">Back to plans</Link></section></main>
}
