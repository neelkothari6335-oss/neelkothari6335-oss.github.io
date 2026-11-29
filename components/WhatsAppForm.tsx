"use client";
import { SITE } from "@/lib/site";
type Field = { name: string; type?: "text" | "email" | "select" | "textarea"; options?: string[]; required?: boolean };
const FORMS: Record<string, { title: string; fields: Field[] }> = {
  contact: { title: "Send an enquiry", fields: [
    { name: "Full Name", required: true }, { name: "Company Name" }, { name: "Email Address", type: "email" }, { name: "Contact Number" }, { name: "Country" },
    { name: "Service Interested In", type: "select", options: ["Business Transformation","AI & Automation","Digital Marketing / Brand","SEO / AEO / GEO","Software / ERP / CRM","Business Advisory","Real Estate / Dholera SIR","Other"] },
    { name: "Budget Range" }, { name: "Message", type: "textarea" }] },
  "dholera-sir": { title: "Property enquiry", fields: [
    { name: "Full Name", required: true }, { name: "Mobile Number", required: true }, { name: "Email", type: "email" },
    { name: "Interested In", type: "select", options: ["Buying land","Selling land","Residential property","Commercial property","Industrial land","Land development","Investment advisory"] },
    { name: "Investment Budget" }, { name: "Preferred Location" }, { name: "Message", type: "textarea" }] },
};
export default function WhatsAppForm({ kind }: { kind: string }) {
  const cfg = FORMS[kind];
  if (!cfg) return null;
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const lines = cfg.fields.map(f => `${f.name}: ${fd.get(f.name) || "-"}`);
    const text = `Hello RD Global Ventures, I'd like to enquire (${cfg.title}).\n\n${lines.join("\n")}`;
    window.open(`https://wa.me/919998817831?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }
  const cls = "w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 outline-none focus:border-gold";
  return (
    <form onSubmit={submit} className="mt-12 rounded-3xl border border-gold/30 bg-white/5 p-6 md:p-10 grid gap-4 md:grid-cols-2">
      <h2 className="md:col-span-2 text-2xl font-bold">{cfg.title}</h2>
      {cfg.fields.map(f => (
        <label key={f.name} className={`text-sm text-white/70 ${f.type === "textarea" ? "md:col-span-2" : ""}`}>{f.name}{f.required ? " *" : ""}
          {f.type === "select" ? <select name={f.name} className={`${cls} mt-1`}>{f.options!.map(o => <option key={o} className="text-black">{o}</option>)}</select>
            : f.type === "textarea" ? <textarea name={f.name} rows={4} className={`${cls} mt-1`} />
            : <input name={f.name} type={f.type || "text"} required={f.required} className={`${cls} mt-1`} />}
        </label>))}
      <button className="md:col-span-2 rounded-full bg-gold text-ink px-8 py-3 font-semibold hover:scale-[1.02] transition">Send Enquiry on WhatsApp</button>
      <p className="md:col-span-2 text-xs text-white/40">WhatsApp opens with your details for you to review and send. We don&apos;t store form data on this site. You can also email <a className="text-gold" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
    </form>
  );
}
