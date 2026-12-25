import { useMemo, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Minus, Plus, MessageCircle } from "lucide-react";
import { coffretPackagings, coffretRibbons, coffretSizes } from "@/config/options";
import { minPrice, products } from "@/data/catalog";
import { img } from "@/data/images";
import { useLang } from "@/i18n/LangContext";
import { openWhatsApp } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";
import { cn } from "@/utils/cn";

const eligible = products.filter((p) => ["fruits-secs", "fruits-a-coque", "sucreries"].includes(p.categorie) && p.disponible);
/** Prix d'une portion dans un coffret (estimation, à ajuster) */
const portion = (id: string) => {
  const p = eligible.find((x) => x.id === id)!;
  return Math.max(5, Math.round((minPrice(p) * 0.5) / 5) * 5);
};

export function GiftBuilder() {
  const { t, pick, money } = useLang();
  const [step, setStep] = useState(1);
  const [sizeId, setSizeId] = useState(coffretSizes[1].id);
  const [items, setItems] = useState<Record<string, number>>({});
  const [packId, setPackId] = useState(coffretPackagings[0].id);
  const [ribbonId, setRibbonId] = useState(coffretRibbons[0].id);
  const [word, setWord] = useState("");

  const size = coffretSizes.find((s) => s.id === sizeId)!;
  const pack = coffretPackagings.find((s) => s.id === packId)!;
  const ribbon = coffretRibbons.find((s) => s.id === ribbonId)!;
  const total = Object.values(items).reduce((a, b) => a + b, 0);

  const slots = useMemo(() => Object.entries(items).flatMap(([id, n]) => Array(n).fill(id) as string[]), [items]);
  const price = size.base + pack.price + slots.reduce((s, id) => s + portion(id), 0);

  const chooseSize = (id: string) => {
    setSizeId(id);
    const max = coffretSizes.find((s) => s.id === id)!.max;
    // On retire l'excédent si la taille diminue
    setItems((cur) => {
      let left = max;
      const next: Record<string, number> = {};
      for (const [k, v] of Object.entries(cur)) {
        const keep = Math.min(v, left);
        if (keep > 0) next[k] = keep;
        left -= keep;
      }
      return next;
    });
  };
  const inc = (id: string) => total < size.max && setItems((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const dec = (id: string) =>
    setItems((c) => {
      const n = { ...c, [id]: (c[id] || 0) - 1 };
      if (n[id] <= 0) delete n[id];
      return n;
    });

  const send = () => {
    const lines = [
      t("wa.coffret.intro"),
      `- ${t("gift.size")} : ${pick(size.label)} (${size.max} ${t("gift.slots")})`,
      `- ${t("gift.products")} :`,
      ...Object.entries(items).map(([id, n]) => {
        const p = eligible.find((x) => x.id === id)!;
        return `   • ${pick(p.nomFr, p.nomAr)} x ${n}`;
      }),
      `- ${t("gift.pack")} : ${pick(pack.label)}`,
      `- ${t("gift.ribbon")} : ${pick(ribbon.label)}`,
    ];
    if (word.trim()) lines.push(`- ${t("gift.word")} : « ${word.trim()} »`);
    lines.push("", `${t("wa.total")} : ${money(price)}`);
    openWhatsApp(lines.join("\n"));
  };

  const steps = ["gift.s1", "gift.s2", "gift.s3", "gift.s4"];
  const cols = size.max <= 4 ? 2 : 3;

  const summary = (
    <div className="flex items-center justify-between gap-3 text-sm font-bold">
      <span>
        {total}/{size.max} {t("gift.slots")}
      </span>
      <span className="text-base text-caramel-dark">
        {t("gift.estimate")} : {money(price)}
      </span>
    </div>
  );

  return (
    <section id="coffrets" className="bg-cream-2 py-14 sm:py-20">
      <div className="container-x">
        <SectionHead eyebrow={t("gift.eyebrow")} title={t("gift.title")} text={t("gift.text")} />
        <Reveal>
          <div className="grid items-start gap-6 lg:grid-cols-[1.25fr_1fr]">
            <div className="card !overflow-visible p-5 sm:p-7">
              {/* Progression */}
              <div className="mb-6" role="progressbar" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step} aria-label={t("gift.title")}>
                <div className="mb-2 flex justify-between text-xs font-bold sm:text-sm">
                  {steps.map((s, i) => (
                    <span key={s} className={cn("flex-1 text-center", step >= i + 1 ? "text-cocoa" : "text-cocoa/45")}>
                      {i + 1}. {t(s)}
                    </span>
                  ))}
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-cream-2">
                  <div className="h-full rounded-full bg-caramel transition-all duration-500" style={{ width: `${(step / 4) * 100}%` }} />
                </div>
              </div>

              {/* Aperçu compact mobile, toujours visible */}
              <div className="sticky top-16 z-10 -mx-5 mb-5 border-y border-cream-2 bg-white/95 px-5 py-2 backdrop-blur sm:-mx-7 sm:px-7 lg:hidden">{summary}</div>

              {step === 1 && (
                <fieldset>
                  <legend className="mb-3 text-lg font-bold">{t("gift.s1.title")}</legend>
                  <div className="grid gap-3 sm:grid-cols-3" role="radiogroup">
                    {coffretSizes.map((s) => (
                      <button key={s.id} role="radio" aria-checked={sizeId === s.id} onClick={() => chooseSize(s.id)} className={cn("rounded-2xl border-2 p-4 text-start transition", sizeId === s.id ? "border-caramel bg-caramel/10" : "border-cream-2 hover:border-caramel/50")}>
                        <span className="block font-display text-xl font-bold">{pick(s.label)}</span>
                        <span className="block text-sm text-cocoa/75">{t("gift.upTo", { n: s.max })}</span>
                        <span className="mt-1 block text-sm font-semibold">{t("gift.from")} {money(s.base)}</span>
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}

              {step === 2 && (
                <div>
                  <h3 className="mb-1 text-lg font-bold">{t("gift.s2.title")}</h3>
                  <p className="mb-3 text-sm text-cocoa/75">{t("gift.s2.sub", { n: size.max })}</p>
                  <ul className="grid max-h-[26rem] gap-2 overflow-y-auto pe-1 sm:grid-cols-2">
                    {eligible.map((p) => {
                      const n = items[p.id] || 0;
                      return (
                        <li key={p.id} className={cn("flex items-center gap-3 rounded-xl border-2 p-2", n ? "border-caramel bg-caramel/10" : "border-cream-2")}>
                          <img src={img(p.images[0])} alt="" loading="lazy" className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-bold">{pick(p.nomFr, p.nomAr)}</span>
                            <span className="block text-xs text-cocoa/70">+ {money(portion(p.id))}</span>
                          </span>
                          <span className="flex items-center gap-1">
                            {n > 0 && (
                              <>
                                <button onClick={() => dec(p.id)} aria-label={`${t("cart.less")} ${pick(p.nomFr, p.nomAr)}`} className="flex h-11 w-11 items-center justify-center rounded-full bg-cream-2">
                                  <Minus size={16} />
                                </button>
                                <span className="w-5 text-center font-bold" aria-live="polite">{n}</span>
                              </>
                            )}
                            <button onClick={() => inc(p.id)} disabled={total >= size.max} aria-label={`${t("cart.more")} ${pick(p.nomFr, p.nomAr)}`} className="flex h-11 w-11 items-center justify-center rounded-full bg-cocoa text-cream disabled:opacity-40">
                              <Plus size={16} />
                            </button>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <fieldset>
                    <legend className="mb-3 text-lg font-bold">{t("gift.pack")}</legend>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" role="radiogroup">
                      {coffretPackagings.map((p) => (
                        <button key={p.id} role="radio" aria-checked={packId === p.id} onClick={() => setPackId(p.id)} className={cn("rounded-2xl border-2 p-3 text-start", packId === p.id ? "border-caramel bg-caramel/10" : "border-cream-2")}>
                          <span className="mb-2 block h-8 rounded-lg border-2" style={{ background: p.bg, borderColor: p.border }} aria-hidden="true" />
                          <span className="block text-sm font-bold">{pick(p.label)}</span>
                          <span className="block text-xs text-cocoa/70">{p.price ? `+ ${money(p.price)}` : t("gift.included")}</span>
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend className="mb-3 text-lg font-bold">{t("gift.ribbon")}</legend>
                    <div className="flex flex-wrap gap-2" role="radiogroup">
                      {coffretRibbons.map((r) => (
                        <button key={r.id} role="radio" aria-checked={ribbonId === r.id} onClick={() => setRibbonId(r.id)} className="chip">
                          <span className="h-5 w-5 rounded-full border border-black/20" style={{ background: r.color }} aria-hidden="true" />
                          {pick(r.label)}
                          {ribbonId === r.id && <Check size={15} />}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                </div>
              )}

              {step === 4 && (
                <div>
                  <label htmlFor="g-word" className="mb-2 block text-lg font-bold">{t("gift.s4.title")}</label>
                  <textarea id="g-word" rows={4} maxLength={140} value={word} onChange={(e) => setWord(e.target.value)} className="field" placeholder={t("gift.s4.ph")} />
                  <p className="mt-1 text-xs text-cocoa/70">{word.length}/140</p>
                  <button onClick={send} disabled={total === 0} className="btn btn-wa mt-5 w-full sm:w-auto">
                    <MessageCircle size={20} /> {t("gift.cta")}
                  </button>
                  <p className="mt-2 text-xs text-cocoa/70">{t("gift.note")}</p>
                </div>
              )}

              <div className="mt-6 flex justify-between gap-3">
                <button onClick={() => setStep((s) => Math.max(1, s - 1))} disabled={step === 1} className="btn btn-outline text-cocoa">
                  <ChevronLeft size={18} className="rtl:rotate-180" /> {t("common.back")}
                </button>
                {step < 4 && (
                  <button onClick={() => setStep((s) => Math.min(4, s + 1))} disabled={step === 2 && total === 0} className="btn btn-dark">
                    {t("common.next")} <ChevronRight size={18} className="rtl:rotate-180" />
                  </button>
                )}
              </div>
            </div>

            {/* Aperçu */}
            <aside className="card p-5 lg:sticky lg:top-24" aria-label={t("gift.preview")}>
              <h3 className="mb-4 text-lg font-bold">{t("gift.preview")}</h3>
              <div className="mx-auto max-w-xs">
                {/* Couvercle + ruban */}
                <div className="relative mx-auto h-12 rounded-t-2xl border-4 border-b-0" style={{ background: pack.bg, borderColor: pack.border }}>
                  <span className="absolute inset-y-0 start-1/2 w-6 -translate-x-1/2 rtl:translate-x-1/2" style={{ background: ribbon.color }} />
                  <span className="absolute -top-4 start-1/2 flex -translate-x-1/2 items-center rtl:translate-x-1/2" aria-hidden="true">
                    <span className="h-7 w-8 -me-1 rotate-[-25deg] rounded-full border-2 border-black/15" style={{ background: ribbon.color }} />
                    <span className="h-7 w-8 -ms-1 rotate-[25deg] rounded-full border-2 border-black/15" style={{ background: ribbon.color }} />
                    <span className="absolute inset-x-0 mx-auto h-4 w-4 rounded-full border-2 border-black/15" style={{ background: ribbon.color }} />
                  </span>
                </div>
                <div className="relative rounded-b-2xl border-4 p-3" style={{ background: pack.bg, borderColor: pack.border }}>
                  <span className="pointer-events-none absolute inset-y-0 start-1/2 w-6 -translate-x-1/2 opacity-90 rtl:translate-x-1/2" style={{ background: ribbon.color }} />
                  <div className="relative grid gap-2" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
                    {Array.from({ length: size.max }).map((_, i) => {
                      const id = slots[i];
                      const p = id ? eligible.find((x) => x.id === id) : null;
                      return p ? (
                        <img key={i} src={img(p.images[0])} alt={pick(p.nomFr, p.nomAr)} className="aspect-square w-full rounded-lg border-2 border-white/70 object-cover shadow" />
                      ) : (
                        <span key={i} className="aspect-square rounded-lg border-2 border-dashed border-black/25 bg-white/40" aria-hidden="true" />
                      );
                    })}
                  </div>
                </div>
                {word.trim() && (
                  <p className="mx-auto mt-3 max-w-[85%] rotate-[-1.5deg] rounded-md border border-caramel/50 bg-cream px-3 py-2 text-center text-sm italic shadow-sm">« {word.trim()} »</p>
                )}
              </div>

              <dl className="mt-5 space-y-1 text-sm">
                <div className="flex justify-between"><dt>{t("gift.size")}</dt><dd className="font-semibold">{pick(size.label)}</dd></div>
                <div className="flex justify-between"><dt>{t("gift.pack")}</dt><dd className="font-semibold">{pick(pack.label)}</dd></div>
                <div className="flex justify-between"><dt>{t("gift.ribbon")}</dt><dd className="font-semibold">{pick(ribbon.label)}</dd></div>
                <div className="flex justify-between border-t border-cream-2 pt-2 text-lg font-bold"><dt>{t("gift.estimate")}</dt><dd>{money(price)}</dd></div>
              </dl>
              <p className="mt-2 text-xs text-cocoa/65">{t("gift.sample")}</p>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
