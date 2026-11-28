import content from "@/data/content.json";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Research() {
  const r=content.research;
  return <section id="research" className="section"><div className="container"><Reveal><SectionHeading eyebrow={r.eyebrow} title={r.title} /></Reveal><div className="space-y-4">{r.items.map((item)=><Reveal key={item.title}><article className="card p-6 md:p-8"><p className="text-xs font-semibold uppercase tracking-widest text-cyan-300">{item.role}</p><h3 className="mt-3 max-w-4xl text-xl font-semibold leading-snug md:text-2xl">{item.title}</h3><p className="mt-3 text-sm text-violet-300">{item.publication}</p><p className="mt-1 text-xs text-slate-500">{item.details}</p><p className="mt-5 max-w-3xl text-sm leading-7 text-slate-400">{item.summary}</p></article></Reveal>)}</div></div></section>;
}
