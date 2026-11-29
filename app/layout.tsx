import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { SITE, GSC_TOKEN } from "@/lib/site";
const inter = Inter({ subsets: ["latin"], display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
  verification: GSC_TOKEN ? { google: GSC_TOKEN } : undefined,
  openGraph: { type: "website", siteName: SITE.name, title: SITE.name, description: SITE.description, url: SITE.url, images: ["/assets/og.png"] },
  twitter: { card: "summary_large_image" },
};
const org = {
  "@context": "https://schema.org", "@type": ["Organization", "ProfessionalService"],
  name: SITE.name, url: SITE.url, logo: `${SITE.url}/assets/rdgv-logo-horizontal.png`,
  description: SITE.description, email: SITE.email, telephone: SITE.phone,
  areaServed: ["India", "United Arab Emirates", "Worldwide"],
  address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
  sameAs: [SITE.linkedin, SITE.instagram],
  knowsAbout: ["Business transformation", "AI automation", "SEO", "AEO", "GEO", "ERP/CRM software", "Real estate advisory", "Dholera SIR"],
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={inter.className}>
      <body><JsonLd data={org} /><Header /><main>{children}</main><Footer />
        <a href={SITE.wa} aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-50 rounded-full bg-green-500 w-14 h-14 grid place-items-center shadow-lg hover:scale-110 transition"><img src="/assets/whatsapp-icon.svg" alt="" width={30} height={30} /></a>
      </body>
    </html>
  );
}
