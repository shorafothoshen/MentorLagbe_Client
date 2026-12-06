import Link from "next/link"

export default function PaymentSuccessPage() {
  return <main className="page-wrap py-28"><section className="surface-card mx-auto max-w-xl p-9 text-center"><div className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-100 text-2xl text-emerald-700">✓</div><p className="eyebrow mt-6">Demo confirmation</p><h1 className="mt-3 text-3xl font-bold">Payment successful</h1><p className="muted mt-3">This is a static success-state design. No payment has been processed.</p><Link className="button-primary mt-7 inline-flex" href="/">Return home</Link></section></main>
}
