import { Star } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLang } from "@/i18n/LangContext";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Reviews() {
  const { t, pick } = useLang();
  const real = siteConfig.reviews;
  const empty = Math.max(0, 3 - real.length);
  return (
    <section id="avis" className="py-14 sm:py-20">
      <div className="container-x">
        <SectionHead eyebrow={t("rev.eyebrow")} title={t("rev.title")} />
        <Reveal>
          <ul className="grid gap-5 md:grid-cols-3">
            {real.map((r, i) => (
              <li key={i} className="card p-6">
                <div className="mb-3 flex gap-0.5 text-caramel" aria-label={`${r.rating}/5`}>
                  {Array.from({ length: r.rating }).map((_, k) => (
                    <Star key={k} size={18} fill="currentColor" />
                  ))}
                </div>
                <p>« {pick(r.text)} »</p>
                <p className="mt-3 font-bold">{r.author}</p>
              </li>
            ))}
            {Array.from({ length: empty }).map((_, i) => (
              <li key={`e${i}`} className="flex min-h-40 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-caramel/60 bg-white/50 p-6 text-center">
                <span className="font-display text-lg font-bold text-caramel-dark">{t("rev.placeholder")}</span>
                <span className="mt-1 text-sm text-cocoa/70">{t("rev.placeholderSub")}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
