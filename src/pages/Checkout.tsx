import { useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLang } from "@/i18n/LangContext";
import { optionLabel } from "@/data/catalog";
import { siteConfig } from "@/config/site";
import { openWhatsApp } from "@/lib/whatsapp";
import { orderMessage } from "@/lib/messages";
import { usePageMeta } from "@/lib/seo";
import { cn } from "@/utils/cn";

export default function Checkout() {
  const { t, lang, pick, money } = useLang();
  usePageMeta(t("seo.checkout.title"), t("seo.checkout.desc"));
  const { lines, subtotal, deliveryFee, note, clear } = useCart();
  const [f, setF] = useState({ name: "", phone: "", city: "", address: "" });
  const [mode, setMode] = useState<"delivery" | "pickup">("delivery");
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [sent, setSent] = useState(false);

  const fee = deliveryFee(mode);
  const total = subtotal + fee;
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((s) => ({ ...s, [k]: e.target.value }));

  if (!lines.length && !sent) {
    return (
      <div className="container-x py-20 text-center">
        <h1 className="text-3xl font-bold">{t("cart.empty")}</h1>
        <Link to="/boutique" className="btn btn-primary mt-6">{t("hero.cta1")}</Link>
      </div>
    );
  }

  if (sent) {
    return (
      <div className="container-x max-w-xl py-20 text-center">
        <CheckCircle2 className="mx-auto text-pistachio-dark" size={56} />
        <h1 className="mt-4 text-3xl font-bold">{t("checkout.sentTitle")}</h1>
        <p className="mt-2 text-cocoa/80">{t("checkout.sentText")}</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button className="btn btn-dark" onClick={() => { clear(); setSent(false); }}>{t("checkout.clear")}</button>
          <button className="btn btn-outline text-cocoa" onClick={() => setSent(false)}>{t("checkout.back")}</button>
        </div>
      </div>
    );
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = {
      name: !f.name.trim(),
      phone: f.phone.replace(/\D/g, "").length < 8,
      city: !f.city.trim(),
      address: mode === "delivery" && !f.address.trim(),
    };
    setErrors(err);
    if (Object.values(err).some(Boolean)) return;
    const feeText = mode === "delivery" ? `${t("checkout.fee")} : ${siteConfig.delivery.fee > 0 && fee > 0 ? money(fee) : fee === 0 && siteConfig.delivery.fee > 0 ? t("checkout.free") : t("checkout.feeTbd")}` : "";
    const msg = orderMessage(
      t,
      money,
      lines.map((l) => ({ name: pick(l.product.nomFr, l.product.nomAr), optLabel: optionLabel(l.product, l.opt, lang), qty: l.qty, price: l.unit })),
      total,
      { name: f.name.trim(), phone: f.phone.trim(), city: f.city.trim(), mode: t(mode === "delivery" ? "checkout.delivery" : "checkout.pickup"), address: mode === "delivery" ? f.address.trim() : "", note: note.trim(), fee: feeText }
    );
    openWhatsApp(msg);
    setSent(true);
  };

  const Err = ({ k }: { k: string }) => (errors[k] ? <p role="alert" className="mt-1 text-sm font-semibold text-red-700">{t("checkout.required")}</p> : null);

  return (
    <div className="container-x py-8 sm:py-12">
      <h1 className="text-3xl font-bold sm:text-4xl">{t("checkout.title")}</h1>
      <form onSubmit={submit} noValidate className="mt-6 grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="card space-y-4 p-5 sm:p-7">
          <div>
            <label className="label" htmlFor="c-name">{t("checkout.name")} *</label>
            <input id="c-name" className="field" value={f.name} onChange={set("name")} autoComplete="name" aria-invalid={errors.name} />
            <Err k="name" />
          </div>
          <div>
            <label className="label" htmlFor="c-phone">{t("checkout.phone")} *</label>
            <input id="c-phone" type="tel" inputMode="tel" className="field" value={f.phone} onChange={set("phone")} autoComplete="tel" dir="ltr" style={{ textAlign: "start" }} aria-invalid={errors.phone} />
            <Err k="phone" />
          </div>
          <div>
            <label className="label" htmlFor="c-city">{t("checkout.city")} *</label>
            <input id="c-city" className="field" value={f.city} onChange={set("city")} autoComplete="address-level2" aria-invalid={errors.city} />
            <Err k="city" />
          </div>
          <fieldset>
            <legend className="label">{t("checkout.mode")}</legend>
            <div className="grid grid-cols-2 gap-2" role="radiogroup">
              {(["delivery", "pickup"] as const).map((m) => (
                <button type="button" key={m} role="radio" aria-checked={mode === m} onClick={() => setMode(m)} className={cn("min-h-12 rounded-xl border-2 px-3 font-bold", mode === m ? "border-caramel bg-caramel/15" : "border-[#dccdb2] bg-white")}>
                  {t(`checkout.${m}`)}
                </button>
              ))}
            </div>
          </fieldset>
          {mode === "delivery" && (
            <div>
              <label className="label" htmlFor="c-addr">{t("checkout.address")} *</label>
              <textarea id="c-addr" rows={3} className="field" value={f.address} onChange={set("address")} autoComplete="street-address" aria-invalid={errors.address} />
              <Err k="address" />
            </div>
          )}
        </div>

        <aside className="card space-y-3 p-5 lg:sticky lg:top-24">
          <h2 className="text-xl font-bold">{t("checkout.summary")}</h2>
          <ul className="divide-y divide-cream-2 text-sm">
            {lines.map((l) => (
              <li key={l.pid + l.opt} className="flex justify-between gap-3 py-2">
                <span>{pick(l.product.nomFr, l.product.nomAr)}, {optionLabel(l.product, l.opt, lang)} × {l.qty}</span>
                <span className="shrink-0 font-semibold">{money(l.total)}</span>
              </li>
            ))}
          </ul>
          {note.trim() && <p className="rounded-lg bg-cream-2 p-2 text-sm"><b>{t("wa.note")} :</b> {note}</p>}
          <div className="flex justify-between text-sm"><span>{t("cart.subtotal")}</span><span>{money(subtotal)}</span></div>
          {mode === "delivery" && (
            <div className="flex justify-between text-sm">
              <span>{t("checkout.fee")}</span>
              <span>{siteConfig.delivery.fee > 0 ? (fee > 0 ? money(fee) : t("checkout.free")) : t("checkout.feeTbd")}</span>
            </div>
          )}
          <div className="flex justify-between border-t border-cream-2 pt-3 text-lg font-bold"><span>{t("wa.total")}</span><span>{money(total)}</span></div>
          <button type="submit" className="btn btn-wa w-full !text-base"><MessageCircle size={20} /> {t("checkout.cta")}</button>
          <p className="text-xs text-cocoa/70">{t("checkout.note")}</p>
        </aside>
      </form>
    </div>
  );
}
