import content from "@/data/content.json";

export function Hero() {
  const h = content.hero;
  return (
    <section id="home" className="relative flex min-h-[760px] items-center overflow-hidden pt-24 md:min-h-[850px]">
      <div className="hero-bg"><div className="hero-grid" /><div className="hero-orb" /></div>
      <div className="container relative z-10 grid items-center gap-12 py-20 lg:grid-cols-[1.15fr_.85fr]">
        <div className="max-w-[760px]">
          <p className="section-kicker mb-6">{h.eyebrow}</p>
          <h1 className="font-[var(--font-heading)] text-[clamp(2.8rem,6.5vw,5.4rem)] font-bold leading-[1.02] tracking-[-.055em]">{h.headline} <span className="gradient-text">{h.highlight}</span></h1>
          <p className="mt-7 max-w-[680px] text-base leading-8 text-slate-300 md:text-lg">{h.description}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="btn btn-primary" href={h.primaryCta.href}>{h.primaryCta.label} <span aria-hidden="true">↗</span></a>
            <a className="btn btn-secondary" href={h.secondaryCta.href}>✉ {h.secondaryCta.label}</a>
          </div>
          <div className="mt-9 flex flex-wrap gap-2">{h.tags.map((tag) => <span className="skill-pill" key={tag}>{tag}</span>)}</div>
        </div>
        <div className="relative hidden h-[390px] lg:block" aria-hidden="true">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,.13),transparent_65%)] blur-2xl" />
          <svg viewBox="0 0 520 400" className="relative h-full w-full" fill="none">
            {Array.from({length:13},(_,i)=><path key={i} d={`M ${20+i*7} ${210+i*5} C 150 ${40+i*8}, 250 ${350-i*10}, 490 ${100+i*8}`} stroke={i%2?"#22D3EE":"#8B5CF6"} strokeOpacity=".38" strokeWidth="1" strokeDasharray="2 8" />)}
            {Array.from({length:180},(_,i)=>{const x=(i%18)*28+15;const y=Math.floor(i/18)*25+28;return <circle key={i} cx={x} cy={y+Math.sin(i*.45)*20} r="1.5" fill={i%3===0?"#22D3EE":"#A78BFA"} opacity=".7"/>})}
          </svg>
        </div>
      </div>
      <a href="#about" className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center text-[10px] font-semibold tracking-[.25em] text-slate-400">{content.ui.scrollPrompt} <span className="mt-2 block text-xl">⌄</span></a>
    </section>
  );
}
