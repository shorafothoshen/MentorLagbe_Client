import Link from "next/link"

export default function SignUpPage() {
  return <div className="w-full max-w-md"><p className="eyebrow">Join the community</p><h1 className="mt-3 text-3xl font-bold">Create your account</h1><p className="muted mt-2">Demo form only — account creation is not connected.</p><form className="mt-8 space-y-4"><label className="block text-sm font-semibold">Full name<input className="input-demo mt-2" placeholder="Your name" /></label><label className="block text-sm font-semibold">Email address<input className="input-demo mt-2" placeholder="you@example.com" type="email" /></label><label className="block text-sm font-semibold">I am a<select className="input-demo mt-2"><option>Student / guardian</option><option>Tutor</option></select></label><button className="button-primary w-full" type="button">Create account</button></form><p className="muted mt-6 text-sm">Already a member? <Link className="font-bold text-emerald-800" href="/sign-in">Sign in</Link></p></div>
}
