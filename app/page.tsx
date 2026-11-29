"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { SERVICES, INDUSTRIES, FAQ } from "@/lib/site";
const faq = { "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
export default function Home() {
  return (<>
    <JsonLd data={faq} />
    <section className="relative min-h-screen grid place-items-center overflow-hidden px-5 pt-20">
      <div className="orb w-96 h-96 bg-gold -top-20 -left-20" /><div className="orb w-[28rem] h-[28rem] bg-indigo-600 bottom-0 right-0" />
      <div className="relative max-w-4xl text-center">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-gold tracking-[.3em] text-xs mb-6">INDIA · UAE · GLOBAL CLIENTELE</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9 }} className="text-4xl md:text-7xl font-bold leading-tight">
          Transforming Businesses. <span className="grad">Creating Opportunities.</span> Building Legacies.</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5 }} className="mt-6 text-lg text-white/70">
          Your global partner in business transformation, technology, strategic advisory and investment opportunities.</motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }} className="mt-10 flex gap-4 justify-center flex-wrap">
          <Link href="/#services" className="rounded-full bg-gold text-ink px-8 py-3 font-semibold hover:scale-105 transition">Explore Our Expertise</Link>
          <Link href="/contact/" className="rounded-full border border-white/30 px-8 py-3 hover:bg-white/10 transition">Schedule a Consultation</Link>
        </motion.div>
      </div>
    </section>

    <section id="about" className="mx-auto max-w-7xl px-5 py-24 grid md:grid-cols-2 gap-12 items-center">
      <Reveal><p className="text-gold text-sm tracking-widest">WHO WE ARE</p>
        <h2 className="text-3xl md:text-5xl font-bold mt-3">Beyond Business. Towards Sustainable Growth.</h2>
        <p className="mt-6 text-white/70">RD Global Ventures brings business strategy, digital innovation, AI-powered transformation and investment expertise together to help organizations establish, transform and scale.</p></Reveal>
      <div className="grid grid-cols-3 gap-4">{[["360°","Business perspective"],["AI-led","Transformation mindset"],["Global","Client perspective"]].map(([a, b], i) =>
        <Reveal key={a} delay={i * .12}><div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center"><p className="text-2xl font-bold text-gold">{a}</p><p className="text-xs text-white/60 mt-1">{b}</p></div></Reveal>)}</div>
    </section>

    <section id="services" className="mx-auto max-w-7xl px-5 py-24">
      <Reveal><p className="text-gold text-sm tracking-widest">OUR EXPERTISE</p><h2 className="text-3xl md:text-5xl font-bold mt-3">Integrated Capabilities. One Strategic Partner.</h2></Reveal>
      <div className="mt-12 grid gap-5 md:grid-cols-3">{SERVICES.map(([t, d], i) =>
        <Reveal key={t} delay={i * .08}><motion.article whileHover={{ y: -8 }} className="h-full rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/0 p-7 hover:border-gold/60 transition">
          <span className="text-gold font-mono">0{i + 1}</span><h3 className="text-xl font-semibold mt-3">{t}</h3><p className="text-white/60 mt-2">{d}</p></motion.article></Reveal>)}</div>
    </section>

    <section id="industries" className="mx-auto max-w-7xl px-5 py-24">
      <Reveal><p className="text-gold text-sm tracking-widest">INDUSTRIES WE SERVE</p><h2 className="text-3xl md:text-5xl font-bold mt-3">Sector Knowledge. Business-First Thinking.</h2></Reveal>
      <div className="mt-10 flex flex-wrap gap-3">{INDUSTRIES.map((x, i) => <Reveal key={x} delay={i * .05}><span className="inline-block rounded-full border border-white/15 px-5 py-2 hover:bg-gold hover:text-ink transition">{x}</span></Reveal>)}</div>
    </section>

    <section className="mx-auto max-w-5xl px-5 py-24">
      <Reveal><div className="rounded-3xl border border-gold/30 bg-gradient-to-br from-gold/10 to-transparent p-10 md:p-16 text-center">
        <p className="text-gold text-sm tracking-widest">REAL ESTATE & INVESTMENT ADVISORY</p>
        <h2 className="text-3xl md:text-5xl font-bold mt-3">Dholera SIR. Explore the Possibilities.</h2>
        <p className="mt-5 text-white/70">Land advisory, property transactions, development consultancy and investment assessment related to Dholera SIR, Gujarat.</p>
        <Link href="/dholera-sir/" className="inline-block mt-8 rounded-full bg-gold text-ink px-8 py-3 font-semibold hover:scale-105 transition">Explore Dholera SIR</Link></div></Reveal>
    </section>

    <section className="mx-auto max-w-3xl px-5 py-16">
      <Reveal><h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2></Reveal>
      {FAQ.map(([q, a]) => <Reveal key={q}><details className="border-b border-white/10 py-4 group"><summary className="cursor-pointer font-medium">{q}</summary><p className="mt-3 text-white/60">{a}</p></details></Reveal>)}
    </section>

    <section className="py-24 text-center px-5"><Reveal><h2 className="text-4xl md:text-6xl font-bold">Let&apos;s Build What&apos;s <span className="grad">Next.</span></h2>
      <p className="mt-4 text-white/70">Start a conversation about your business or investment goals.</p>
      <Link href="/contact/" className="inline-block mt-8 rounded-full bg-gold text-ink px-8 py-3 font-semibold hover:scale-105 transition">Connect With Our Team</Link></Reveal></section>
  </>);
}
