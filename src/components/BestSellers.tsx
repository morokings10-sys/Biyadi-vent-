import { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { products } from "@/data/catalog";
import { useLang } from "@/i18n/LangContext";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function BestSellers() {
  const { t, dir } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const list = products.filter((p) => p.meilleureVente).slice(0, 8);
  const scroll = (d: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const sign = dir === "rtl" ? -1 : 1;
    el.scrollBy({ left: d * sign * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section id="meilleures-ventes" className="bg-cream-2 py-14 sm:py-20">
      <div className="container-x">
        <SectionHead eyebrow={t("best.eyebrow")} title={t("best.title")} text={t("best.text")} />
        <Reveal>
          <div className="relative">
            <div
              ref={ref}
              className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-5 sm:-mx-6 sm:px-6"
              role="region"
              aria-label={t("best.title")}
              tabIndex={0}
            >
              {list.map((p) => (
                <div key={p.id} className="w-[78%] shrink-0 snap-start min-[480px]:w-[55%] md:w-[38%] lg:w-[30%] xl:w-[23.5%]">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between gap-3">
            <div className="flex gap-2">
              <button onClick={() => scroll(-1)} aria-label={t("common.prev")} className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-cocoa/30 bg-white hover:bg-cocoa hover:text-cream">
                <ChevronLeft size={22} className="rtl:rotate-180" />
              </button>
              <button onClick={() => scroll(1)} aria-label={t("common.next")} className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-cocoa/30 bg-white hover:bg-cocoa hover:text-cream">
                <ChevronRight size={22} className="rtl:rotate-180" />
              </button>
            </div>
            <Link to="/boutique" className="btn btn-dark">
              {t("best.all")}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
