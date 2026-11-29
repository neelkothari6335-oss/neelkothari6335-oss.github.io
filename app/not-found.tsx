import Link from "next/link";
export default function NotFound() {
  return <section className="min-h-screen grid place-items-center px-5 text-center"><div><h1 className="text-6xl font-bold grad">404</h1><p className="mt-4 text-white/70">This page could not be found.</p><Link href="/" className="inline-block mt-6 rounded-full bg-gold text-ink px-8 py-3 font-semibold">Back to home</Link></div></section>;
}
