import Link from "next/link";
import { SITE } from "@/lib/site";
export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24 py-12 text-sm text-white/60">
      <div className="mx-auto max-w-7xl px-5 grid gap-8 md:grid-cols-3">
        <div><p className="text-white font-semibold">{SITE.name}</p><p className="mt-2">A strategic partner for business, innovation, transformation and growth.</p></div>
        <div className="grid grid-cols-2 gap-1">{[["About","/about/"],["Our Vision","/vision/"],["Services","/services/"],["Industries","/industries/"],["Dholera SIR","/dholera-sir/"],["Careers","/careers/"],["Contact","/contact/"],["Privacy","/privacy-policy/"],["Terms","/terms/"],["Disclaimer","/disclaimer/"],["Cookies","/cookie-policy/"]].map(([l,h]) => <Link key={l} href={h} className="hover:text-gold">{l}</Link>)}</div>
        <div className="space-y-1"><a href={SITE.wa} className="block hover:text-gold">WhatsApp: {SITE.phone}</a><a href={`mailto:${SITE.email}`} className="block hover:text-gold">{SITE.email}</a><a href={SITE.linkedin} rel="noopener" className="flex items-center gap-2 hover:text-gold"><img src="/assets/linkedin-icon.svg" alt="" width={16} height={16} />LinkedIn</a><a href={SITE.instagram} rel="noopener" className="flex items-center gap-2 hover:text-gold"><img src="/assets/instagram-icon.svg" alt="" width={16} height={16} />Instagram</a></div>
      </div>
      <p className="mx-auto max-w-7xl px-5 mt-8">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
    </footer>
  );
}
