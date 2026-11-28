"use client";

import { useState } from "react";
import content from "@/data/content.json";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#10131F]/85 backdrop-blur-xl">
      <a className="skip-link" href="#main-content">{content.ui.skipToContent}</a>
      <div className="container flex h-[76px] items-center justify-between">
        <a href="#home" aria-label={content.ui.homeAriaLabel} className="font-[var(--font-heading)] text-2xl font-bold tracking-tight">arhaana<span className="text-[#A78BFA]">.</span></a>
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {content.navigation.map((item) => <a key={item.href} href={item.href} className="text-sm text-slate-300 transition hover:text-[#A78BFA]">{item.label}</a>)}
        </nav>
        <a href="/assets/arhaana-cv.pdf" className="btn btn-secondary hidden !px-4 !py-2.5 sm:inline-flex" download>↓ <span>{content.ui.downloadCv}</span></a>
        <button className="rounded-lg border border-white/15 px-3 py-2 text-sm md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={content.ui.menuAriaLabel}>{open ? content.ui.mobileMenuClose : content.ui.mobileMenuOpen}</button>
      </div>
      {open && <nav aria-label="Mobile navigation" className="container flex flex-col gap-1 border-t border-white/10 py-3 md:hidden">{content.navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/5">{item.label}</a>)}<a className="px-3 py-2 text-sm text-[#A78BFA]" href="/assets/arhaana-cv.pdf" download>{content.ui.downloadCv} ↓</a></nav>}
    </header>
  );
}
