import content from "@/data/content.json";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Skills() {
  const s=content.skills;
  return <section id="skills" className="section border-y border-white/5 bg-[#131827]"><div className="container"><Reveal><SectionHeading eyebrow={s.eyebrow} title={s.title} description="A practical toolkit across programming, machine learning, analytics and application development." /></Reveal><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{s.groups.map((g,i)=><Reveal key={g.name} delay={i*60}><article className="card h-full p-6"><h3 className="mb-5 text-lg font-semibold">{g.name}</h3><div className="flex flex-wrap gap-2">{g.items.map((item)=><span key={item} className="skill-pill">{item}</span>)}</div></article></Reveal>)}</div></div></section>;
}
