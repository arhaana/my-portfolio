import content from "@/data/content.json";

export function Footer() {
  return <footer className="border-t border-white/5 py-8"><div className="container flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left"><p className="text-xs text-slate-500">{content.footer.copyright}</p><div className="flex gap-5 text-xs text-slate-400"><a href={content.site.social.github} target="_blank" rel="noreferrer" className="hover:text-cyan-300">{content.ui.githubLabel} ↗</a><a href={content.site.social.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan-300">{content.ui.linkedinLabel} ↗</a><a href="#home" className="hover:text-cyan-300">{content.footer.backToTop} ↑</a></div></div></footer>;
}
