"use client";
import Link from "next/link";
import { useState } from "react";
const NAV = [["About","/about/"],["Services","/services/"],["Industries","/industries/"],["Dholera SIR","/dholera-sir/"],["Careers","/careers/"],["Contact","/contact/"]];
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-ink/70 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-5 h-16 flex items-center justify-between">
        <Link href="/" aria-label="RD Global Ventures home" className="rounded-lg bg-white px-2 py-1"><img src="/assets/rdgv-logo-horizontal.png" alt="RD Global Ventures" width={120} height={33} className="h-8 w-auto" /></Link>
        <nav aria-label="Main" className="hidden md:flex gap-8 text-sm text-white/80">
          {NAV.map(([l, h]) => <Link key={l} href={h} className="hover:text-gold transition">{l}</Link>)}
        </nav>
        <Link href="/contact/" className="hidden md:inline-block rounded-full bg-gold text-ink px-5 py-2 text-sm font-semibold hover:scale-105 transition">Schedule a Consultation</Link>
        <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
      </div>
      {open && <nav className="md:hidden px-5 pb-4 flex flex-col gap-3">{NAV.map(([l, h]) => <Link key={l} href={h} onClick={() => setOpen(false)}>{l}</Link>)}</nav>}
    </header>
  );
}
