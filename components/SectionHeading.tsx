export function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="mb-12"><p className="section-kicker">{eyebrow}</p><h2 className="section-title">{title}</h2>{description && <p className="section-copy">{description}</p>}</div>;
}
