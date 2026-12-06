import { motion, useReducedMotion } from "framer-motion";
import { Phone, ArrowRight, Trophy } from "lucide-react";
import { useLang } from "@/context/LangContext";
import { hero, ui, PHONES } from "@/data/content";
import { Button } from "./shared";

export function Hero() {
  const { tr, sub } = useLang();
  const reduce = useReducedMotion();
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-10 md:pb-24 md:pt-20">
      <div aria-hidden className="hero-blob pointer-events-none absolute -right-32 -top-24 h-[480px] w-[480px] md:h-[640px] md:w-[640px]" />
      <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-4 sm:px-6 md:grid-cols-[1.3fr_1fr]">
        <motion.div initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
            </span>
            {tr(ui.newBatch)}
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.15] tracking-tight text-navy sm:text-5xl md:text-6xl">{tr(hero.title)}</h1>
          {sub(hero.title) && <p className="mt-3 text-lg font-semibold text-navy/60">{sub(hero.title)}</p>}
          <p className="mt-5 max-w-xl text-base text-muted-foreground md:text-lg">{tr(hero.sub)}</p>
          <p className="mt-3 text-sm font-semibold italic text-primary">{ui.tagline.en}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#contact" className="px-7 text-base">{tr(ui.enroll)} <ArrowRight className="h-4 w-4" /></Button>
            <Button href={`tel:+91${PHONES[0]}`} variant="outline" className="px-7 text-base"><Phone className="h-4 w-4" /> {tr(ui.call)}</Button>
          </div>
        </motion.div>
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <motion.div animate={reduce ? { y: 0 } : { y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="rounded-3xl border bg-card p-6 shadow-lift">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-amber text-amber-ink"><Trophy className="h-6 w-6" /></span>
              <div>
                <p className="font-extrabold text-navy">Career Point</p>
                <p className="text-sm text-muted-foreground">{ui.tagline.en}</p>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {hero.stats.map((s) => (
                <div key={s.value} className="rounded-2xl bg-secondary p-3 text-center">
                  <p className="text-xl font-extrabold text-navy md:text-2xl">{s.value}</p>
                  <p className="text-xs font-semibold text-muted-foreground">{tr(s.label)}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-center text-[11px] text-muted-foreground">* Placeholder figures</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
