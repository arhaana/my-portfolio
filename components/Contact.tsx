import content from "@/data/content.json";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Contact() {
  const c=content.contact;
  const mailto=`mailto:${content.site.email}?subject=${encodeURIComponent(c.emailSubject)}`;
  return <section id="contact" className="section"><div className="container"><Reveal><div className="card relative overflow-hidden p-8 text-center md:p-14"><div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(139,92,246,.2),transparent_60%)]"/><div className="relative"><SectionHeading eyebrow={c.eyebrow} title={c.title} description={c.description}/><a href={mailto} className="btn btn-primary">{c.cta} ↗</a><p className="mt-5 text-sm text-slate-400">{content.site.email}</p></div></div></Reveal></div></section>;
}
