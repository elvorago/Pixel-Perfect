import { useState } from "react";
import { ChevronDown, MapPin, Phone, CheckCircle2, MessageCircle, Facebook, Instagram, Youtube } from "lucide-react";
import { useLang } from "@/context/LangContext";
import { faqs, sections, contact, courses, PHONES, ADDRESS, WHATSAPP, nav, footer, ui } from "@/data/content";
import { Section, Card, Button } from "./shared";
import { Logo } from "./Navbar";
import { cn } from "@/lib/utils";

export function Faq() {
  const { tr } = useLang();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section title={sections.faq.title} sub={sections.faq.sub}>
      <div className="mx-auto max-w-3xl space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className="rounded-2xl border bg-card">
              <h3>
                <button id={`faq-b-${i}`} aria-expanded={isOpen} aria-controls={`faq-p-${i}`} onClick={() => setOpen(isOpen ? null : i)}
                  className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-navy">
                  {tr(f.q)}
                  <ChevronDown className={cn("h-5 w-5 shrink-0 transition", isOpen && "rotate-180")} aria-hidden />
                </button>
              </h3>
              <div id={`faq-p-${i}`} role="region" aria-labelledby={`faq-b-${i}`} hidden={!isOpen} className="px-5 pb-5 text-muted-foreground">{tr(f.a)}</div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

export function Contact({ course, setCourse }: { course: string; setCourse: (v: string) => void }) {
  const { tr } = useLang();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState<{ name?: string; phone?: string }>({});
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: typeof err = {};
    if (!name.trim()) er.name = tr(contact.errName);
    if (!/^[6-9]\d{9}$/.test(phone)) er.phone = tr(contact.errPhone);
    setErr(er);
    if (Object.keys(er).length) return;
    const c = courses.find((x) => x.id === course);
    const text = `Hello Career Point, I want to enquire.\nName: ${name.trim()}\nPhone: ${phone}\nCourse: ${c ? c.name.en : "-"}\nMessage: ${msg.trim() || "-"}`;
    setDone(true);
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  const input = "mt-1.5 block min-h-12 w-full rounded-xl border border-input bg-background px-4 text-navy focus:border-navy focus:outline-none";
  return (
    <Section id="contact" title={contact.title} sub={contact.sub} className="bg-card">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="bg-background">
          {done ? (
            <div className="flex min-h-80 flex-col items-center justify-center text-center" role="status">
              <CheckCircle2 className="h-14 w-14 text-whatsapp" />
              <p className="mt-4 text-lg font-bold text-navy">{tr(contact.success)}</p>
              <Button variant="outline" className="mt-6" onClick={() => { setDone(false); setName(""); setPhone(""); setMsg(""); }}>{tr(contact.again)}</Button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-4">
              <label className="block text-sm font-semibold text-navy">{tr(contact.name)}
                <input className={input} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={!!err.name} />
                {err.name && <span className="mt-1 block text-sm text-primary">{err.name}</span>}
              </label>
              <label className="block text-sm font-semibold text-navy">{tr(contact.phone)}
                <input className={input} type="tel" inputMode="numeric" maxLength={10} value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} autoComplete="tel" aria-invalid={!!err.phone} />
                {err.phone && <span className="mt-1 block text-sm text-primary">{err.phone}</span>}
              </label>
              <label className="block text-sm font-semibold text-navy">{tr(contact.course)}
                <select className={input} value={course} onChange={(e) => setCourse(e.target.value)}>
                  <option value="">—</option>
                  {courses.map((c) => <option key={c.id} value={c.id}>{tr(c.name)}</option>)}
                </select>
              </label>
              <label className="block text-sm font-semibold text-navy">{tr(contact.message)}
                <textarea className={cn(input, "min-h-24 py-3")} value={msg} onChange={(e) => setMsg(e.target.value)} />
              </label>
              <Button type="submit" className="w-full text-base">{tr(contact.submit)}</Button>
            </form>
          )}
        </Card>
        <div className="flex flex-col gap-4">
          <Card className="bg-background">
            <p className="flex gap-3 text-navy"><MapPin className="h-5 w-5 shrink-0 text-primary" /> <span className="font-semibold">{tr(ADDRESS)}</span></p>
            <div className="mt-4 flex flex-wrap gap-2">
              {PHONES.map((p) => (
                <a key={p} href={`tel:+91${p}`} className="inline-flex min-h-11 items-center gap-2 rounded-xl border bg-card px-4 font-bold text-navy hover:border-navy/40"><Phone className="h-4 w-4 text-primary" /> {p}</a>
              ))}
            </div>
          </Card>
          <iframe title="Career Point location map" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            src="https://maps.google.com/maps?q=Katra%20Pani%20Tanki%2C%20Basti%2C%20Uttar%20Pradesh&z=15&output=embed"
            className="min-h-72 w-full flex-1 rounded-3xl border" />
        </div>
      </div>
    </Section>
  );
}

export function Footer() {
  const { tr } = useLang();
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <div className="w-fit rounded-2xl bg-card p-2 pr-4"><Logo /></div>
          <p className="mt-4 text-sm opacity-80">{tr(footer.about)}</p>
          <p className="mt-2 text-sm font-semibold italic">{ui.tagline.en}</p>
        </div>
        <div>
          <h3 className="font-bold">{tr(footer.quick)}</h3>
          <ul className="mt-3 space-y-1">
            {nav.map((n) => <li key={n.id}><a href={`#${n.id}`} className="inline-block py-1.5 text-sm opacity-80 hover:opacity-100">{tr(n.label)}</a></li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-bold">{tr(footer.reach)}</h3>
          <p className="mt-3 text-sm opacity-80">{tr(ADDRESS)}</p>
          <ul className="mt-2 space-y-1">{PHONES.map((p) => <li key={p}><a href={`tel:+91${p}`} className="inline-block py-1 text-sm opacity-80 hover:opacity-100">+91 {p}</a></li>)}</ul>
          {/* PLACEHOLDER social links */}
          <div className="mt-4 flex gap-2">
            {[{ I: Facebook, l: "Facebook" }, { I: Instagram, l: "Instagram" }, { I: Youtube, l: "YouTube" }].map(({ I, l }) => (
              <a key={l} href="#" aria-label={l} className="grid h-11 w-11 place-items-center rounded-full bg-navy-foreground/10 hover:bg-navy-foreground/20"><I className="h-5 w-5" /></a>
            ))}
          </div>
        </div>
      </div>
      <p className="border-t border-navy-foreground/10 py-5 text-center text-xs opacity-70">© {new Date().getFullYear()} Career Point, Basti. {tr(footer.rights)}</p>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello Career Point, I want to know about your courses.")}`} target="_blank" rel="noopener noreferrer"
      aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-primary-foreground shadow-lift transition hover:scale-105">
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
