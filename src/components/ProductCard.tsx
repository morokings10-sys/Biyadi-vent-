import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, MessageCircle, Plus } from "lucide-react";
import { optionKeys, optionLabel, type Product } from "@/data/catalog";
import { img } from "@/data/images";
import { useLang } from "@/i18n/LangContext";
import { useCart } from "@/context/CartContext";
import { openWhatsApp } from "@/lib/whatsapp";
import { orderMessage } from "@/lib/messages";
import { cn } from "@/utils/cn";

export function Badge({ kind }: { kind: string }) {
  const { t } = useLang();
  const styles: Record<string, string> = {
    new: "bg-pistachio-dark text-white",
    popular: "bg-caramel text-ink",
    soldout: "bg-cocoa text-cream",
  };
  return <span className={cn("rounded-full px-3 py-1 text-xs font-bold shadow", styles[kind])}>{t(`badge.${kind}`)}</span>;
}

export function ProductCard({ product: p, className }: { product: Product; className?: string }) {
  const { t, lang, money, pick } = useLang();
  const { add } = useCart();
  const keys = optionKeys(p);
  const [opt, setOpt] = useState(keys[0]);
  const [done, setDone] = useState(false);
  const price = p.prix[opt];
  const soldOut = !p.disponible;
  const name = pick(p.nomFr, p.nomAr);
  const secondary = lang === "ar" ? p.nomFr : p.nomAr;

  const onAdd = () => {
    add(p.id, opt, 1);
    setDone(true);
    setTimeout(() => setDone(false), 1400);
  };
  const onWhatsApp = () =>
    openWhatsApp(orderMessage(t, money, [{ name, optLabel: optionLabel(p, opt, lang), qty: 1, price }], price, {}));

  return (
    <article className={cn("card zoom-host flex h-full flex-col", className)}>
      <Link to={`/produit/${p.id}`} className="relative block aspect-[4/3] overflow-hidden bg-cream-2" aria-label={name}>
        <img src={img(p.images[0])} alt={`${name} — ${secondary}`} loading="lazy" decoding="async" className={cn("zoom-img h-full w-full object-cover", soldOut && "grayscale-[60%]")} />
        {(p.badge || soldOut) && (
          <span className="absolute start-3 top-3">
            <Badge kind={soldOut ? "soldout" : (p.badge as string)} />
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="text-lg font-bold leading-snug">
            <Link to={`/produit/${p.id}`} className="hover:text-caramel-dark">
              {name}
            </Link>
          </h3>
          <p lang={lang === "ar" ? "fr" : "ar"} className="text-sm text-cocoa/70">
            {secondary}
          </p>
        </div>

        <div role="radiogroup" aria-label={t("product.weight")} className="flex flex-wrap gap-1.5">
          {keys.map((k) => (
            <button
              key={k}
              role="radio"
              aria-checked={opt === k}
              onClick={() => setOpt(k)}
              className="chip !min-h-11 !px-3.5 !text-sm"
            >
              {optionLabel(p, k, lang)}
            </button>
          ))}
        </div>

        <div className="mt-auto">
          <p className="mb-2 flex items-baseline gap-2">
            <span className="text-xl font-bold text-cocoa" aria-live="polite">
              {money(price)}
            </span>
            {p.exemple && <span className="text-xs text-cocoa/60">{t("product.samplePrice")}</span>}
          </p>
          <div className="flex gap-2">
            <button onClick={onAdd} disabled={soldOut} className="btn btn-primary flex-1">
              {done ? <Check size={18} /> : <Plus size={18} />} {soldOut ? t("badge.soldout") : done ? t("product.added") : t("product.add")}
            </button>
            <button onClick={onWhatsApp} disabled={soldOut} className="btn btn-wa !px-3.5" aria-label={t("product.orderWa")} title={t("product.orderWa")}>
              <MessageCircle size={20} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
