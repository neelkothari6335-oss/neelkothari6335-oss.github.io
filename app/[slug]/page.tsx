import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import WhatsAppForm from "@/components/WhatsAppForm";
import { SITE, PAGE_SLUGS } from "@/lib/site";
import pagesData from "@/lib/pages.json";
type P = { title: string; description: string; h1: string; lead: string; html: string };
const pages = pagesData as Record<string, P>;
export const dynamicParams = false;
export function generateStaticParams() { return PAGE_SLUGS.map(slug => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const p = pages[slug]; if (!p) return {};
  return { title: p.title, description: p.description, alternates: { canonical: `/${slug}/` } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = pages[slug]; if (!p) notFound();
  const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url + "/" }, { "@type": "ListItem", position: 2, name: p.title, item: `${SITE.url}/${slug}/` }] };
  const service = slug === "dholera-sir" ? { "@context": "https://schema.org", "@type": "Service", name: "Dholera SIR Real Estate Advisory", provider: { "@type": "Organization", name: SITE.name }, areaServed: "Dholera, Gujarat, India", description: p.description } : null;
  return (
    <article>
      <JsonLd data={crumbs} />{service && <JsonLd data={service} />}
      <header className="relative overflow-hidden px-5 pt-36 pb-12">
        <div className="orb w-80 h-80 bg-gold -top-24 -right-16" />
        <div className="relative mx-auto max-w-4xl"><p className="text-gold text-xs tracking-widest">RD GLOBAL VENTURES / {p.title.toUpperCase()}</p>
          <h1 className="mt-4 text-4xl md:text-6xl font-bold leading-tight">{p.h1}</h1>
          {p.lead && <p className="mt-5 text-lg text-white/70">{p.lead}</p>}</div>
      </header>
      <div className="mx-auto max-w-5xl px-5 pb-12">
        {slug === "dholera-sir" && <img src="/assets/dholera-banner.jpg" alt="Dholera Special Investment Region, Gujarat" width={1200} height={900} className="rounded-3xl mb-10 w-full max-h-[420px] object-cover" />}
        <div className="rd-prose" dangerouslySetInnerHTML={{ __html: p.html }} />
        {slug === "careers" && <div className="mt-10 rounded-3xl border border-gold/30 bg-white/5 p-8"><h2 className="text-2xl font-bold">Apply now</h2><p className="mt-2 text-white/70">Send your CV and a short introduction to <a className="text-gold" href={`mailto:${SITE.email}`}>{SITE.email}</a> or message us on <a className="text-gold" href={SITE.wa}>WhatsApp</a>.</p></div>}
        <WhatsAppForm kind={slug} />
      </div>
    </article>
  );
}
