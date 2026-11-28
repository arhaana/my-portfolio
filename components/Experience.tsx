import content from "@/data/content.json";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Experience() {
  const e=content.experience;
  return <section id="experience" className="section border-y border-white/5 bg-[#131827]"><div className="container"><Reveal><SectionHeading eyebrow={e.eyebrow} title={e.title} /></Reveal><div className="ml-2 space-y-8 border-l border-slate-700 pl-7">{e.items.map((item,i)=><Reveal key={item.organization} delay={i*60}><article className="relative"><span className="absolute -left-[34px] top-2 h-3 w-3 rounded-full border-2 border-[#10131F] bg-violet-400 ring-4 ring-violet-400/10"/><p className="text-xs font-medium text-cyan-300">{item.period}</p><h3 className="mt-1 text-lg font-semibold">{item.role}</h3><p className="text-sm text-violet-300">{item.organization}</p><p className="mt-1 text-xs text-slate-500">{item.location}</p><ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-7 text-slate-400">{item.details.map(d=><li key={d}>{d}</li>)}</ul></article></Reveal>)}</div></div></section>;
}
