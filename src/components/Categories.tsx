import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/catalog";
import { img } from "@/data/images";
import { useLang } from "@/i18n/LangContext";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";
import { cn } from "@/utils/cn";

const accentBar: Record<string, string> = { caramel: "bg-caramel", pistachio: "bg-pistachio", dragee: "bg-dragee" };

export function Categories() {
  const { t, pick } = useLang();
  return (
    <section id="categories" className="py-14 sm:py-20">
      <div className="container-x">
        <SectionHead eyebrow={t("cat.eyebrow")} title={t("cat.title")} text={t("cat.text")} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => {
            const name = pick(c.nomFr, c.nomAr);
            const linkProps =
              c.target === "shop"
                ? { to: `/boutique?cat=${c.id}` }
                : { to: "/", state: { scrollTo: c.target } };
            return (
              <Reveal key={c.id} delay={(i % 4) * 70} className={cn(i === 0 && "lg:col-span-2")}>
                <Link {...linkProps} className="card zoom-host group flex h-full flex-col" aria-label={`${t("common.see")} : ${name}`}>
                  <span className={cn("relative block overflow-hidden", i === 0 ? "h-52 lg:h-64" : "h-44")}>
                    <img src={img(c.image)} alt={name} loading="lazy" decoding="async" className="zoom-img h-full w-full object-cover" />
                    <span className={cn("absolute inset-x-0 bottom-0 h-1.5", accentBar[c.accent])} />
                  </span>
                  <span className="flex flex-1 flex-col gap-2 p-5">
                    <span className="font-display text-xl font-bold">{name}</span>
                    <span className="line-clamp-4 text-sm text-cocoa/80">{pick(c.descFr, c.descAr)}</span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-2 font-bold text-caramel-dark">
                      {t("common.see")} <ArrowRight size={17} className="rtl:rotate-180" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
