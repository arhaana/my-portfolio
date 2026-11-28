import content from "@/data/content.json";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function About() {
  const a = content.about;
  return <section id="about" className="section"><div className="container"><Reveal><SectionHeading eyebrow={a.eyebrow} title={a.title} /></Reveal><div className="grid gap-10 md:grid-cols-[1.2fr_.8fr]"><Reveal><div className="space-y-5 text-[15px] leading-8 text-slate-300">{a.paragraphs.map((p)=><p key={p}>{p}</p>)}</div></Reveal><Reveal delay={100}><div className="grid grid-cols-2 gap-3">{a.facts.map((f)=><div key={f.label} className="card p-4"><p className="text-xs text-slate-500">{f.label}</p><p className="mt-2 text-sm font-semibold text-slate-100">{f.value}</p></div>)}</div></Reveal></div></div></section>;
}
