import { createContext, useContext, useState, type ReactNode } from "react";
import type { L } from "@/data/content";

type Lang = "hi" | "en";
const Ctx = createContext<{ lang: Lang; toggle: () => void; tr: (l: L) => string; sub: (l: L) => string | null }>(null!);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const tr = (l: L) => l[lang];
  // In Hindi mode, show English as subtext; in English mode no subtext.
  const sub = (l: L) => (lang === "hi" && l.en !== l.hi ? l.en : null);
  return <Ctx.Provider value={{ lang, toggle: () => setLang((p) => (p === "hi" ? "en" : "hi")), tr, sub }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
