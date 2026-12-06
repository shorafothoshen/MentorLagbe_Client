import Link from "next/link"

export default function SignInPage() {
  return <div className="w-full max-w-md"><p className="eyebrow">Welcome back</p><h1 className="mt-3 text-3xl font-bold">Sign in to MentorLagbe</h1><p className="muted mt-2">Demo form only — sign-in is not connected.</p><form className="mt-8 space-y-4"><label className="block text-sm font-semibold">Email address<input className="input-demo mt-2" placeholder="you@example.com" type="email" /></label><label className="block text-sm font-semibold">Password<input className="input-demo mt-2" placeholder="••••••••" type="password" /></label><button className="button-primary w-full" type="button">Sign in</button></form><p className="muted mt-6 text-sm">New to MentorLagbe? <Link className="font-bold text-emerald-800" href="/sign-up">Create an account</Link></p></div>
}
