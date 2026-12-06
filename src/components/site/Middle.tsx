import { useRef } from "react";
import { Clock, ChevronLeft, ChevronRight, Quote, Star, Sparkles } from "lucide-react";
import { useLang } from "@/context/LangContext";
import { why, batch, toppers, faculty, testimonials, sections } from "@/data/content";
import { Section, FadeUp, Card, Avatar, Button } from "./shared";
import { getIcon } from "./Courses";

export function WhyUs() {
  const { tr } = useLang();
  return (
    <Section id="why" title={why.title} className="bg-card">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {why.items.map((w, i) => {
          const Icon = getIcon(w.icon);
          return (
            <FadeUp key={i} delay={i * 0.05}>
              <div className="h-full rounded-3xl border bg-background p-6 transition hover:-translate-y-1 hover:shadow-lift">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary"><Icon className="h-6 w-6" aria-hidden /></span>
                <h3 className="mt-4 text-lg font-extrabold text-navy">{tr(w.title)}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{tr(w.desc)}</p>
              </div>
            </FadeUp>
          );
        })}
      </div>
    </Section>
  );
}

export function NewBatch() {
  const { tr } = useLang();
  return (
    <Section>
      <FadeUp>
        <div className="relative overflow-hidden rounded-3xl bg-navy p-8 text-navy-foreground shadow-lift md:p-12">
          <div aria-hidden className="hero-blob absolute -bottom-40 -right-20 h-96 w-96 opacity-60" />
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary-foreground"><Sparkles className="h-3.5 w-3.5" /> {tr(batch.limited)}</span>
              <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">{tr(batch.title)}</h2>
              <p className="mt-2 opacity-80">{tr(batch.note)}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                {batch.timings.map((b) => (
                  <li key={b.time} className="rounded-2xl bg-navy-foreground/10 p-4">
                    <p className="flex items-center gap-1.5 text-sm font-semibold opacity-80"><Clock className="h-4 w-4" /> {tr(b.label)}</p>
                    <p className="mt-1 font-bold">{b.time}</p>
                  </li>
                ))}
              </ul>
            </div>
            <Button href="#contact" className="px-8 text-base">{tr(batch.cta)}</Button>
          </div>
        </div>
      </FadeUp>
    </Section>
  );
}

function Carousel({ children, label }: { children: React.ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <div className="relative">
      <div ref={ref} aria-label={label} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4">{children}</div>
      <div className="mt-4 flex justify-center gap-2">
        <button onClick={() => scroll(-1)} aria-label="Previous" className="grid h-11 w-11 place-items-center rounded-full border bg-card text-navy"><ChevronLeft className="h-5 w-5" /></button>
        <button onClick={() => scroll(1)} aria-label="Next" className="grid h-11 w-11 place-items-center rounded-full border bg-card text-navy"><ChevronRight className="h-5 w-5" /></button>
      </div>
    </div>
  );
}

export function Results() {
  const { tr } = useLang();
  return (
    <Section id="results" title={sections.results.title} sub={sections.results.sub} className="bg-card">
      <Carousel label="Toppers">
        {toppers.map((p) => (
          <div key={p.name} className="w-60 shrink-0 snap-start rounded-3xl border bg-background p-4 text-center">
            <Avatar name={p.name} className="aspect-square w-full" />
            <p className="mt-4 font-extrabold text-navy">{p.name}</p>
            <p className="text-sm font-semibold text-primary">{tr(p.exam)}</p>
            <p className="text-sm text-muted-foreground">{tr(p.post)}</p>
          </div>
        ))}
      </Carousel>
      <p className="mt-2 text-center text-xs text-muted-foreground">* Placeholder toppers — replace with real results</p>
    </Section>
  );
}

export function Faculty() {
  const { tr } = useLang();
  return (
    <Section id="faculty" title={sections.faculty.title} sub={sections.faculty.sub}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {faculty.map((f, i) => (
          <FadeUp key={f.name} delay={i * 0.05}>
            <Card className="h-full text-center transition hover:-translate-y-1 hover:shadow-lift">
              <Avatar name={f.name} className="mx-auto h-24 w-24 rounded-full" />
              <p className="mt-4 font-extrabold text-navy">{f.name}</p>
              <p className="text-sm font-semibold text-primary">{tr(f.subject)}</p>
              <p className="text-sm text-muted-foreground">{tr(f.exp)}</p>
            </Card>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}

export function Testimonials() {
  const { tr } = useLang();
  return (
    <Section title={sections.testimonials.title} sub={sections.testimonials.sub} className="bg-card">
      <Carousel label="Testimonials">
        {testimonials.map((r) => (
          <figure key={r.name} className="w-[85%] shrink-0 snap-start rounded-3xl border bg-background p-6 sm:w-96">
            <Quote className="h-8 w-8 text-primary/30" aria-hidden />
            <div className="mt-2 flex gap-0.5 text-amber-ink" aria-label="5 stars">{[0,1,2,3,4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
            <blockquote className="mt-3 text-navy">{tr(r.text)}</blockquote>
            <figcaption className="mt-4 text-sm"><span className="font-bold text-navy">{r.name}</span> <span className="text-muted-foreground">· {r.exam}</span></figcaption>
          </figure>
        ))}
      </Carousel>
    </Section>
  );
}
