import content from "@/data/content.json";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Education() {
  const e=content.education;
  return <section id="education" className="section border-y border-white/5 bg-[#131827]"><div className="container"><Reveal><SectionHeading eyebrow={e.eyebrow} title={e.title} /></Reveal><div className="grid gap-4 md:grid-cols-2">{e.items.map((item,i)=><Reveal key={item.institution} delay={i*80}><article className="card p-6"><p className="text-xs text-cyan-300">{item.period}</p><h3 className="mt-3 text-lg font-semibold">{item.degree}</h3><p className="mt-2 text-sm text-violet-300">{item.institution}</p><p className="mt-1 text-xs text-slate-500">{item.location}</p></article></Reveal>)}</div></div></section>;
}
