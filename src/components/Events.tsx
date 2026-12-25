import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { events } from "@/data/catalog";
import { img } from "@/data/images";
import { useLang } from "@/i18n/LangContext";
import { openWhatsApp } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Events() {
  const { t, pick } = useLang();
  const [type, setType] = useState(events[0]?.id ?? "");
  const [f, setF] = useState({ date: "", city: "", guests: "", budget: "", phone: "", notes: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((s) => ({ ...s, [k]: e.target.value }));

  const choose = (id: string) => {
    setType(id);
    document.getElementById("event-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const send = () => {
    const ev = events.find((x) => x.id === type);
    const lines = [
      t("wa.event.intro"),
      `- ${t("ev.type")} : ${ev ? pick(ev.nomFr, ev.nomAr) : "-"}`,
      `- ${t("ev.date")} : ${f.date || t("common.tbd")}`,
      `- ${t("ev.city")} : ${f.city || "-"}`,
      `- ${t("ev.guests")} : ${f.guests || "-"}`,
      `- ${t("ev.budget")} : ${f.budget ? f.budget + " " + t("common.dh") : "-"}`,
      `- ${t("ev.phone")} : ${f.phone || "-"}`,
    ];
    if (f.notes.trim()) lines.push(`- ${t("ev.notes")} : ${f.notes.trim()}`);
    openWhatsApp(lines.join("\n"));
  };

  return (
    <section id="evenements" className="py-14 sm:py-20">
      <div className="container-x">
        <SectionHead eyebrow={t("ev.eyebrow")} title={t("ev.title")} text={t("ev.text")} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((e, i) => (
            <Reveal key={e.id} delay={(i % 3) * 70}>
              <article className="card zoom-host flex h-full flex-col">
                <div className="relative h-44 overflow-hidden">
                  <img src={img(e.image)} alt={pick(e.nomFr, e.nomAr)} loading="lazy" decoding="async" className="zoom-img h-full w-full object-cover" />
                  <span className="absolute inset-x-0 bottom-0 h-1.5 bg-dragee" />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h3 className="text-xl font-bold">{pick(e.nomFr, e.nomAr)}</h3>
                  <p className="line-clamp-2 text-sm text-cocoa/80">{pick(e.descFr, e.descAr)}</p>
                  <ul className="flex flex-wrap gap-1.5" aria-label={t("ev.ideas")}>
                    {e.compositions.map((c) => (
                      <li key={c} className="rounded-full bg-dragee-light px-3 py-1 text-xs font-semibold">
                        {t(`ev.comp.${c}`)}
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => choose(e.id)} className="btn btn-dark mt-auto">
                    {t("ev.quoteBtn")}
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-12 max-w-3xl">
          <form
            id="event-form"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
            className="card scroll-mt-24 space-y-4 p-5 sm:p-8"
          >
            <h3 className="text-2xl font-bold">{t("ev.formTitle")}</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="e-type">{t("ev.type")}</label>
                <select id="e-type" className="field" value={type} onChange={(e) => setType(e.target.value)}>
                  {events.map((x) => (
                    <option key={x.id} value={x.id}>{pick(x.nomFr, x.nomAr)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="e-date">{t("ev.date")}</label>
                <input id="e-date" type="date" className="field" value={f.date} onChange={set("date")} />
              </div>
              <div>
                <label className="label" htmlFor="e-city">{t("ev.city")}</label>
                <input id="e-city" className="field" value={f.city} onChange={set("city")} autoComplete="address-level2" />
              </div>
              <div>
                <label className="label" htmlFor="e-guests">{t("ev.guests")}</label>
                <input id="e-guests" type="number" min={1} inputMode="numeric" className="field" value={f.guests} onChange={set("guests")} />
              </div>
              <div>
                <label className="label" htmlFor="e-budget">{t("ev.budget")} ({t("common.dh")})</label>
                <input id="e-budget" type="number" min={0} inputMode="numeric" className="field" value={f.budget} onChange={set("budget")} />
              </div>
              <div>
                <label className="label" htmlFor="e-phone">{t("ev.phone")}</label>
                <input id="e-phone" type="tel" inputMode="tel" autoComplete="tel" className="field" value={f.phone} onChange={set("phone")} dir="ltr" style={{ textAlign: "start" }} />
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="e-notes">{t("ev.notes")}</label>
                <textarea id="e-notes" rows={3} className="field" value={f.notes} onChange={set("notes")} />
              </div>
            </div>
            <button type="submit" className="btn btn-wa w-full sm:w-auto">
              <MessageCircle size={20} /> {t("ev.cta")}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
