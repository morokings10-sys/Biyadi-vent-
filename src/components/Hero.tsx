import { Link } from "react-router-dom";
import { ArrowRight, PartyPopper } from "lucide-react";
import { img } from "@/data/images";
import { useLang } from "@/i18n/LangContext";

export function Hero() {
  const { t } = useLang();
  return (
    <section className="relative isolate overflow-hidden bg-ink text-cream" aria-labelledby="hero-title">
      <img src={img("hero")} alt={t("hero.alt")} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/75 via-ink/65 to-ink/85 md:bg-gradient-to-r md:from-ink/90 md:via-ink/70 md:to-ink/20 md:rtl:bg-gradient-to-l" />
      <div className="container-x flex min-h-[min(88svh,720px)] flex-col justify-center py-16 sm:py-24">
        <div className="max-w-xl">
          <p lang="ar" className="mb-3 text-xl font-bold text-caramel sm:text-2xl" style={{ fontFamily: "'El Messiri', 'Tajawal', serif" }}>
            كلشي ديال الفرحة فبلاصة وحدة
          </p>
          <h1 id="hero-title" className="text-[2.4rem] font-bold leading-[1.1] sm:text-6xl">
            {t("hero.title")}
          </h1>
          <p className="mt-4 text-lg text-cream/90 sm:text-xl">{t("hero.subtitle")}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/boutique" className="btn btn-primary !px-7">
              {t("hero.cta1")} <ArrowRight size={18} className="rtl:rotate-180" />
            </Link>
            <Link to="/" state={{ scrollTo: "evenements" }} className="btn btn-outline !px-7 text-cream">
              <PartyPopper size={18} /> {t("hero.cta2")}
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2 text-sm font-semibold text-cream/90">
            {["hero.tag1", "hero.tag2", "hero.tag3", "hero.tag4"].map((k) => (
              <li key={k} className="rounded-full border border-cream/30 bg-ink/40 px-3 py-1">
                {t(k)}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="zellige bg-ink" aria-hidden="true" />
    </section>
  );
}
