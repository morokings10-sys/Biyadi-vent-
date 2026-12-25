import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AlertTriangle, ArrowLeft, Check, Info, Minus, Plus, MessageCircle } from "lucide-react";
import { defaultStorage, getCategory, getProduct, optionKeys, optionLabel, products } from "@/data/catalog";
import { img } from "@/data/images";
import { useLang } from "@/i18n/LangContext";
import { useCart } from "@/context/CartContext";
import { siteConfig } from "@/config/site";
import { openWhatsApp } from "@/lib/whatsapp";
import { orderMessage } from "@/lib/messages";
import { useJsonLd, usePageMeta } from "@/lib/seo";
import { Badge, ProductCard } from "@/components/ProductCard";

export default function ProductPage() {
  const { id } = useParams();
  const p = getProduct(id || "");
  const { t, lang, pick, money } = useLang();
  const { add } = useCart();
  const [photo, setPhoto] = useState(0);
  const [opt, setOpt] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [done, setDone] = useState(false);

  const name = p ? pick(p.nomFr, p.nomAr) : "";
  usePageMeta(p ? `${name} | Biyadi Event` : "Biyadi Event", p ? pick(p.descriptionFr, p.descriptionAr) : "");

  // Données structurées « Product » : on n'ajoute le prix que s'il est réel (produit non marqué « exemple »)
  const ld = useMemo(() => {
    if (!p) return null;
    const data: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: p.nomFr,
      alternateName: p.nomAr,
      description: p.descriptionFr,
      brand: { "@type": "Brand", name: siteConfig.name },
    };
    if (!p.exemple) {
      data.offers = {
        "@type": "Offer",
        priceCurrency: "MAD",
        price: Math.min(...Object.values(p.prix)),
        availability: p.disponible ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      };
    }
    return data;
  }, [p]);
  useJsonLd("ld-product", ld);

  if (!p) {
    return (
      <div className="container-x py-20 text-center">
        <h1 className="text-3xl font-bold">{t("product.notFound")}</h1>
        <Link to="/boutique" className="btn btn-primary mt-6">{t("product.backShop")}</Link>
      </div>
    );
  }

  const keys = optionKeys(p);
  const cur = opt && p.prix[opt] !== undefined ? opt : keys[0];
  const unit = p.prix[cur];
  const soldOut = !p.disponible;
  const cat = getCategory(p.categorie);
  const storage = lang === "ar" ? p.conservationAr : p.conservationFr;
  const related = [...products.filter((x) => x.categorie === p.categorie && x.id !== p.id), ...products.filter((x) => x.categorie !== p.categorie && x.id !== p.id)].slice(0, 4);

  const onAdd = () => {
    add(p.id, cur, qty);
    setDone(true);
    setTimeout(() => setDone(false), 1500);
  };

  return (
    <div className="container-x py-6 sm:py-10">
      <Link to="/boutique" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-caramel-dark">
        <ArrowLeft size={18} className="rtl:rotate-180" /> {t("product.backShop")}
      </Link>

      <div className="mt-3 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <div className="card relative aspect-[4/3] overflow-hidden">
            <img src={img(p.images[photo] ?? p.images[0])} alt={`${name} (${photo + 1}/${p.images.length})`} className="h-full w-full object-cover" fetchPriority="high" />
            {(p.badge || soldOut) && <span className="absolute start-3 top-3"><Badge kind={soldOut ? "soldout" : (p.badge as string)} /></span>}
          </div>
          {p.images.length > 1 && (
            <ul className="mt-3 flex gap-2">
              {p.images.map((k, i) => (
                <li key={k + i}>
                  <button onClick={() => setPhoto(i)} aria-label={`${t("product.photo")} ${i + 1}`} aria-current={photo === i} className={`h-16 w-20 overflow-hidden rounded-xl border-2 ${photo === i ? "border-caramel" : "border-transparent opacity-80"}`}>
                    <img src={img(k)} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          {cat && <p className="text-sm font-bold uppercase tracking-wider text-caramel-dark">{pick(cat.nomFr, cat.nomAr)}</p>}
          <h1 className="mt-1 text-3xl font-bold sm:text-4xl">{name}</h1>
          <p lang={lang === "ar" ? "fr" : "ar"} className="text-lg text-cocoa/70">{lang === "ar" ? p.nomFr : p.nomAr}</p>
          <p className="mt-4 text-lg">{pick(p.descriptionFr, p.descriptionAr)}</p>

          <div className="mt-6">
            <p className="label">{p.unite === "piece" ? t("product.format") : t("product.weight")}</p>
            <div role="radiogroup" aria-label={t("product.weight")} className="flex flex-wrap gap-2">
              {keys.map((k) => (
                <button key={k} role="radio" aria-checked={cur === k} onClick={() => setOpt(k)} className="chip">
                  {optionLabel(p, k, lang)} · {money(p.prix[k])}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-full border-2 border-cocoa/20 bg-white">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label={t("cart.less")} className="flex h-11 w-11 items-center justify-center"><Minus size={18} /></button>
              <span className="w-8 text-center font-bold" aria-live="polite">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label={t("cart.more")} className="flex h-11 w-11 items-center justify-center"><Plus size={18} /></button>
            </div>
            <p className="text-2xl font-bold" aria-live="polite">{money(unit * qty)}</p>
          </div>
          {p.exemple && <p className="mt-1 text-xs text-cocoa/65">{t("product.sampleNote")}</p>}

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button onClick={onAdd} disabled={soldOut} className="btn btn-primary flex-1">
              {done ? <Check size={18} /> : <Plus size={18} />} {soldOut ? t("badge.soldout") : done ? t("product.added") : t("product.add")}
            </button>
            <button disabled={soldOut} onClick={() => openWhatsApp(orderMessage(t, money, [{ name, optLabel: optionLabel(p, cur, lang), qty, price: unit }], unit * qty, {}))} className="btn btn-wa flex-1">
              <MessageCircle size={18} /> {t("product.orderWa")}
            </button>
          </div>

          <div className="mt-8 space-y-5">
            <section>
              <h2 className="text-lg font-bold">{t("product.ingredients")}</h2>
              <p className="text-cocoa/85">{pick(p.ingredientsFr, p.ingredientsAr)}</p>
            </section>
            <section className="rounded-2xl border border-caramel/40 bg-caramel/10 p-4">
              <h2 className="flex items-center gap-2 text-lg font-bold"><AlertTriangle size={18} className="text-caramel-dark" /> {t("product.allergens")}</h2>
              {p.allergenes.length ? (
                <ul className="mt-2 flex flex-wrap gap-2">
                  {p.allergenes.map((a) => (
                    <li key={a} className="rounded-full bg-cocoa px-3 py-1 text-sm font-semibold text-cream">{t(`allergen.${a}`)}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1 text-sm">{t("product.noAllergen")}</p>
              )}
              <p className="mt-2 flex items-start gap-1.5 text-xs text-cocoa/75"><Info size={14} className="mt-0.5 shrink-0" /> {t("product.allergenNote")}</p>
            </section>
            <section>
              <h2 className="text-lg font-bold">{t("product.storage")}</h2>
              <p className="text-cocoa/85">{storage || t(`storage.${defaultStorage[p.categorie] ?? "dry"}`)}</p>
            </section>
          </div>
        </div>
      </div>

      <section className="mt-14" aria-labelledby="rel">
        <h2 id="rel" className="mb-5 text-2xl font-bold">{t("product.related")}</h2>
        <div className="grid gap-5 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {related.map((r) => <ProductCard key={r.id} product={r} />)}
        </div>
      </section>
    </div>
  );
}
