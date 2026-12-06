export function SectionHeading({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return <div className="max-w-2xl">{eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}<h2 className="section-heading mt-3">{title}</h2>{description ? <p className="muted mt-3 max-w-xl leading-7">{description}</p> : null}</div>
}
