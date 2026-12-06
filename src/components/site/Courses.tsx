import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import * as Icons from "lucide-react";
import { useLang } from "@/context/LangContext";
import { courses, filters, sections, ui, type Tint } from "@/data/content";
import { Section } from "./shared";
import { cn } from "@/lib/utils";

const tintCls: Record<Tint, { bg: string; ink: string }> = {
  rose: { bg: "bg-rose", ink: "text-rose-ink" },
  sky: { bg: "bg-sky", ink: "text-sky-ink" },
  mint: { bg: "bg-mint", ink: "text-mint-ink" },
  amber: { bg: "bg-amber", ink: "text-amber-ink" },
  lavender: { bg: "bg-lavender", ink: "text-lavender-ink" },
  peach: { bg: "bg-peach", ink: "text-peach-ink" },
};

export function getIcon(name: string) {
  return (Icons as unknown as Record<string, Icons.LucideIcon>)[name] ?? Icons.BookOpen;
}

export function Courses({ onEnquire }: { onEnquire: (id: string) => void }) {
  const { tr } = useLang();
  const [f, setF] = useState<string>("all");
  const list = courses.filter((c) => f === "all" || c.cat === f);
  return (
    <Section id="courses" title={sections.courses.title} sub={sections.courses.sub}>
      <div className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 md:justify-center" role="tablist" aria-label="Filter courses">
        {filters.map((x) => (
          <button key={x.id} role="tab" aria-selected={f === x.id} onClick={() => setF(x.id)}
            className={cn("min-h-11 shrink-0 rounded-full border px-4 text-sm font-bold transition", f === x.id ? "border-navy bg-navy text-navy-foreground" : "bg-card text-navy hover:border-navy/40")}>
            {tr(x.label)}
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((c) => {
            const Icon = getIcon(c.icon);
            const tc = tintCls[c.tint];
            return (
              <motion.article key={c.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.25 }}
                className={cn("flex flex-col rounded-3xl p-6 transition hover:-translate-y-1 hover:shadow-lift", tc.bg)}>
                <span className={cn("grid h-12 w-12 place-items-center rounded-2xl bg-card shadow-soft", tc.ink)}><Icon className="h-6 w-6" aria-hidden /></span>
                <h3 className="mt-4 text-lg font-extrabold text-navy">{tr(c.name)}</h3>
                <p className="mt-1 flex-1 text-sm text-muted-foreground">{tr(c.desc)}</p>
                <button onClick={() => onEnquire(c.id)} className={cn("mt-5 inline-flex min-h-11 items-center gap-1 self-start rounded-xl bg-card px-4 text-sm font-bold shadow-soft", tc.ink)}>
                  {tr(ui.enquire)} <Icons.ArrowRight className="h-4 w-4" />
                </button>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
