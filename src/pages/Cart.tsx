import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLang } from "@/i18n/LangContext";
import { optionLabel } from "@/data/catalog";
import { img } from "@/data/images";
import { usePageMeta } from "@/lib/seo";

export default function Cart() {
  const { t, lang, pick, money } = useLang();
  usePageMeta(t("seo.cart.title"), t("seo.cart.desc"));
  const { lines, subtotal, setQty, remove, note, setNote } = useCart();

  if (!lines.length) {
    return (
      <div className="container-x py-20 text-center">
        <ShoppingBag className="mx-auto text-caramel-dark" size={56} />
        <h1 className="mt-4 text-3xl font-bold">{t("cart.empty")}</h1>
        <p className="mt-2 text-cocoa/75">{t("cart.emptySub")}</p>
        <Link to="/boutique" className="btn btn-primary mt-6">{t("hero.cta1")}</Link>
      </div>
    );
  }

  return (
    <div className="container-x py-8 sm:py-12">
      <h1 className="text-3xl font-bold sm:text-4xl">{t("nav.cart")}</h1>
      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
        <ul className="space-y-4">
          {lines.map((l) => {
            const name = pick(l.product.nomFr, l.product.nomAr);
            return (
              <li key={l.pid + l.opt} className="card flex gap-3 p-3 sm:gap-4 sm:p-4">
                <Link to={`/produit/${l.pid}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-xl sm:h-28 sm:w-28">
                  <img src={img(l.product.images[0])} alt={name} className="h-full w-full object-cover" loading="lazy" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link to={`/produit/${l.pid}`} className="block font-bold leading-snug hover:text-caramel-dark">{name}</Link>
                      <p className="text-sm text-cocoa/70">{optionLabel(l.product, l.opt, lang)} · {money(l.unit)}</p>
                    </div>
                    <button onClick={() => remove(l.pid, l.opt)} aria-label={`${t("cart.remove")} ${name}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-cocoa/70 hover:bg-cream-2">
                      <Trash2 size={19} />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <div className="flex items-center rounded-full border-2 border-cocoa/20">
                      <button onClick={() => setQty(l.pid, l.opt, l.qty - 1)} disabled={l.qty <= 1} aria-label={t("cart.less")} className="flex h-11 w-11 items-center justify-center disabled:opacity-40"><Minus size={16} /></button>
                      <span className="w-7 text-center font-bold" aria-live="polite">{l.qty}</span>
                      <button onClick={() => setQty(l.pid, l.opt, l.qty + 1)} aria-label={t("cart.more")} className="flex h-11 w-11 items-center justify-center"><Plus size={16} /></button>
                    </div>
                    <p className="font-bold">{money(l.total)}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <aside className="card space-y-4 p-5 lg:sticky lg:top-24">
          <div>
            <label htmlFor="cart-note" className="label">{t("cart.note")}</label>
            <textarea id="cart-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} className="field" placeholder={t("cart.notePh")} />
          </div>
          <div className="flex items-center justify-between border-t border-cream-2 pt-4 text-lg font-bold">
            <span>{t("cart.subtotal")}</span>
            <span>{money(subtotal)}</span>
          </div>
          <p className="text-xs text-cocoa/70">{t("cart.deliveryNote")}</p>
          <Link to="/commande" className="btn btn-primary w-full">{t("cart.checkout")}</Link>
          <Link to="/boutique" className="btn btn-outline w-full text-cocoa">{t("cart.continue")}</Link>
        </aside>
      </div>
    </div>
  );
}
