import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ui } from "./ui";
import { siteConfig, type Bi } from "@/config/site";

export type Lang = "fr" | "ar";

type Ctx = {
  lang: Lang;
  dir: "ltr" | "rtl";
  setLang: (l: Lang) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  /** Choisit le texte selon la langue : pick({fr, ar}) ou pick("fr", "ar") */
  pick: (a: Bi | string, b?: string) => string;
  money: (n: number) => string;
  /** Valeur de config : affiche « À compléter » si vide */
  val: (v: string | Bi | undefined) => string;
};

const LangCtx = createContext<Ctx | null>(null);
const KEY = "biyadi.lang";

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => (localStorage.getItem(KEY) === "ar" ? "ar" : "fr"));

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem(KEY, lang);
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);

  const value = useMemo<Ctx>(() => {
    const t: Ctx["t"] = (key, vars) => {
      const entry = ui[key];
      let s = entry ? entry[lang] || entry.fr : key;
      if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
      return s;
    };
    const pick: Ctx["pick"] = (a, b) => {
      if (typeof a === "string") return lang === "ar" && b ? b : a;
      return lang === "ar" && a.ar ? a.ar : a.fr;
    };
    const money = (n: number) => `${n} ${siteConfig.currency[lang]}`;
    const val = (v: string | Bi | undefined) => {
      const s = typeof v === "string" ? v : v ? pick(v) : "";
      return s.trim() ? s : t("common.todo");
    };
    return { lang, dir: lang === "ar" ? "rtl" : "ltr", setLang, t, pick, money, val };
  }, [lang, setLang]);

  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export function useLang() {
  const c = useContext(LangCtx);
  if (!c) throw new Error("useLang must be used inside LangProvider");
  return c;
}
