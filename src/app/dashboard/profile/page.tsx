import { ImageUploader } from "@/components/shared/ImageUploader"

export default function ProfilePage() {
  return <><h1 className="text-3xl font-bold">My profile</h1><p className="muted mt-2">Static profile layout preview.</p><section className="surface-card mt-6 grid gap-7 p-6 md:grid-cols-[220px_1fr]"><ImageUploader /><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-semibold">Full name<input className="input-demo mt-2" defaultValue="Demo User" /></label><label className="text-sm font-semibold">Email<input className="input-demo mt-2" defaultValue="hello@example.com" /></label><label className="text-sm font-semibold sm:col-span-2">About<textarea className="input-demo mt-2 min-h-28" defaultValue="A short introduction goes here." /></label><button className="button-primary w-fit" type="button">Save preview</button></div></section></>
}
