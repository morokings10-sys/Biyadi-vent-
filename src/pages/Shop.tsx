import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Info } from "lucide-react";
import { categories, minPrice, products } from "@/data/catalog";
import { useLang } from "@/i18n/LangContext";
import { siteConfig } from "@/config/site";
import { normalize } from "@/lib/text";
import { usePageMeta } from "@/lib/seo";
import { ProductCard } from "@/components/ProductCard";

const occasions = ["anniversaire", "mariage", "naissance", "aid", "ramadan", "cadeau"];

export default function Shop() {
  const { t, lang, pick } = useLang();
  usePageMeta(t("seo.shop.title"), t("seo.shop.desc"));
  const [params, setParams] = useSearchParams();
  const cat = params.get("cat") || "all";
  const [q, setQ] = useState("");
  const [occ, setOcc] = useState("all");
  const [price, setPrice] = useState("all");
  const [sort, setSort] = useState("popular");

  const setCat = (c: string) => {
    const next = new URLSearchParams(params);
    if (c === "all") next.delete("cat");
    else next.set("cat", c);
    setParams(next, { replace: true });
  };

  const list = useMemo(() => {
    const nq = normalize(q);
    let r = products.filter((p) => {
      if (cat !== "all" && p.categorie !== cat) return false;
      if (occ !== "all" && !p.occasions.includes(occ)) return false;
      const mp = minPrice(p);
      if (price === "lt50" && mp >= 50) return false;
      if (price === "50-100" && (mp < 50 || mp > 100)) return false;
      if (price === "gt100" && mp <= 100) return false;
      if (nq && !normalize(`${p.nomFr} ${p.nomAr} ${p.descriptionFr} ${p.descriptionAr}`).includes(nq)) return false;
      return true;
    });
    const score = (p: (typeof products)[number]) => (p.badge === "popular" ? 2 : 0) + (p.meilleureVente ? 1 : 0) - (p.disponible ? 0 : 5);
    r = [...r].sort((a, b) => {
      if (sort === "price-asc") return minPrice(a) - minPrice(b);
      if (sort === "price-desc") return minPrice(b) - minPrice(a);
      if (sort === "name") return pick(a.nomFr, a.nomAr).localeCompare(pick(b.nomFr, b.nomAr), lang);
      return score(b) - score(a);
    });
    return r;
  }, [q, cat, occ, price, sort, lang, pick]);

  return (
    <div className="container-x py-8 sm:py-12">
      <h1 className="text-3xl font-bold sm:text-4xl">{t("nav.shop")}</h1>
      <p className="mt-2 max-w-2xl text-cocoa/80">{t("shop.text")}</p>

      {siteConfig.showSampleNotice && (
        <p className="mt-4 flex items-start gap-2 rounded-xl border border-caramel/50 bg-caramel/10 p-3 text-sm">
          <Info size={18} className="mt-0.5 shrink-0 text-caramel-dark" /> {t("shop.sampleNotice")}
        </p>
      )}

      <div className="mt-6 space-y-4">
        <div className="relative">
          <label htmlFor="shop-q" className="sr-only">{t("shop.search")}</label>
          <Search className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-cocoa/50" size={20} />
          <input id="shop-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("shop.search")} className="field !ps-11" />
        </div>

        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label={t("shop.category")}>
          <button className="chip shrink-0" aria-pressed={cat === "all"} onClick={() => setCat("all")}>{t("shop.all")}</button>
          {categories.filter((c) => c.target === "shop").map((c) => (
            <button key={c.id} className="chip shrink-0" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
              {pick(c.nomFr, c.nomAr)}
            </button>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className="label" htmlFor="f-occ">{t("shop.occasion")}</label>
            <select id="f-occ" className="field" value={occ} onChange={(e) => setOcc(e.target.value)}>
              <option value="all">{t("shop.all")}</option>
              {occasions.map((o) => <option key={o} value={o}>{t(`occ.${o}`)}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="f-price">{t("shop.price")}</label>
            <select id="f-price" className="field" value={price} onChange={(e) => setPrice(e.target.value)}>
              <option value="all">{t("shop.all")}</option>
              <option value="lt50">{t("shop.price.lt50")}</option>
              <option value="50-100">{t("shop.price.mid")}</option>
              <option value="gt100">{t("shop.price.gt100")}</option>
            </select>
          </div>
          <div>
            <label className="label" htmlFor="f-sort">{t("shop.sort")}</label>
            <select id="f-sort" className="field" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="popular">{t("shop.sort.popular")}</option>
              <option value="price-asc">{t("shop.sort.asc")}</option>
              <option value="price-desc">{t("shop.sort.desc")}</option>
              <option value="name">{t("shop.sort.name")}</option>
            </select>
          </div>
        </div>
      </div>

      <p className="mt-6 text-sm font-semibold text-cocoa/70" aria-live="polite">{t("shop.count", { n: list.length })}</p>

      {list.length ? (
        <div className="mt-3 grid gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border-2 border-dashed border-caramel/50 p-10 text-center">
          <p className="font-display text-xl font-bold">{t("shop.empty")}</p>
          <p className="mt-1 text-cocoa/70">{t("shop.emptySub")}</p>
        </div>
      )}
    </div>
  );
}
