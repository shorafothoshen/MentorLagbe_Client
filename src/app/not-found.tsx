import Link from "next/link"

export default function NotFound() {
  return (
    <main className="page-wrap py-28 text-center">
      <p className="eyebrow">404 · Page not found</p>
      <h1 className="mt-3 text-4xl font-bold">This page isn&apos;t in the demo.</h1>
      <Link className="button-primary mt-7 inline-flex" href="/">Back to home</Link>
    </main>
  )
}
