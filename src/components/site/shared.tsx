import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useLang } from "@/context/LangContext";
import type { L } from "@/data/content";

export function FadeUp({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function Section({ id, title, sub, children, className }: { id?: string; title?: L; sub?: L; children: ReactNode; className?: string }) {
  const { tr } = useLang();
  return (
    <section id={id} className={cn("py-16 md:py-24", className)}>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {title && (
          <FadeUp className="mb-10 text-center md:mb-14">
            <h2 className="text-3xl font-extrabold tracking-tight text-navy md:text-4xl">{tr(title)}</h2>
            {sub && <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{tr(sub)}</p>}
          </FadeUp>
        )}
        {children}
      </div>
    </section>
  );
}

const variants = {
  primary: "bg-primary text-primary-foreground shadow-soft hover:brightness-110",
  outline: "border-2 border-navy/15 bg-card text-navy hover:border-navy/40",
  navy: "bg-navy text-navy-foreground hover:brightness-125",
};

export function Button({ variant = "primary", className, href, children, ...rest }: {
  variant?: keyof typeof variants; className?: string; href?: string; children: ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition active:scale-[0.98]", variants[variant], className);
  if (href) return <a href={href} className={cls}>{children}</a>;
  return <button className={cls} {...rest}>{children}</button>;
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-3xl border bg-card p-6 shadow-soft", className)}>{children}</div>;
}

export function Avatar({ name, className }: { name: string; className?: string }) {
  const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  return (
    <div role="img" aria-label={`Photo placeholder for ${name}`} className={cn("grid place-items-center rounded-2xl bg-secondary text-2xl font-extrabold text-navy/60", className)}>
      {initials}
    </div>
  );
}
