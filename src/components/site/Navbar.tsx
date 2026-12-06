import { useState } from "react";
import logoImg from "@/assets/logo.png";
import { Menu, X, Languages } from "lucide-react";
import { useLang } from "@/context/LangContext";
import { nav, ui } from "@/data/content";
import { Button } from "./shared";

export function Logo() {
  const [err, setErr] = useState(false);
  return (
    <a href="#top" className="flex min-w-0 items-center gap-2.5">
      {err ? (
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy text-sm font-extrabold text-navy-foreground">CP</span>
      ) : (
        <img src={logoImg} alt="Career Point logo" width={40} height={40} className="h-10 w-10 shrink-0 rounded-xl object-contain" onError={() => setErr(true)} />
      )}
      <span className="min-w-0 leading-tight">
        <span className="block truncate font-extrabold text-navy">Career Point</span>
        <span className="block truncate text-xs text-muted-foreground">कैरियर प्वाइंट, बस्ती</span>
      </span>
    </a>
  );
}

export function Navbar() {
  const { tr, toggle, lang } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <header className="glass sticky top-0 z-40 border-b border-border/60">
      <nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6" aria-label="Main">
        <Logo />
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <li key={n.id}><a href={`#${n.id}`} className="rounded-lg px-3 py-2 text-sm font-semibold text-navy/80 hover:text-navy">{tr(n.label)}</a></li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-2">
          <button onClick={toggle} aria-label="Switch language" className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border bg-card px-3 text-sm font-bold text-navy">
            <Languages className="h-4 w-4" aria-hidden /> {lang === "hi" ? "EN" : "हिं"}
          </button>
          <Button href="#contact" className="hidden sm:inline-flex">{tr(ui.join)}</Button>
          <button onClick={() => setOpen(true)} aria-label="Open menu" className="grid h-11 w-11 place-items-center rounded-xl border bg-card text-navy lg:hidden">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-navy/40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-0 flex h-full w-72 flex-col gap-2 bg-card p-5 shadow-lift animate-in slide-in-from-right">
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="mb-2 grid h-11 w-11 place-items-center self-end rounded-xl border text-navy"><X className="h-5 w-5" /></button>
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 font-semibold text-navy hover:bg-secondary">{tr(n.label)}</a>
            ))}
            <Button href="#contact" className="mt-4" onClick={() => setOpen(false)}>{tr(ui.join)}</Button>
          </div>
        </div>
      )}
    </header>
  );
}
