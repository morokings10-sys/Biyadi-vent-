import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { birthdayGuests, birthdayThemes, birthdayWants } from "@/config/options";
import { useLang } from "@/i18n/LangContext";
import { openWhatsApp } from "@/lib/whatsapp";
import { Confetti } from "./Confetti";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";
import { img } from "@/data/images";

export function Birthday() {
  const { t, pick } = useLang();
  const [theme, setTheme] = useState(birthdayThemes[3].id);
  const [guests, setGuests] = useState<number | "other">(20);
  const [other, setOther] = useState("");
  const [wants, setWants] = useState<string[]>(["bonbons"]);
  const [date, setDate] = useState("");
  const [msg, setMsg] = useState("");

  const toggle = (id: string) => setWants((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));

  const send = () => {
    const themeLabel = pick(birthdayThemes.find((x) => x.id === theme)!.label);
    const g = guests === "other" ? other || "?" : String(guests);
    const w = birthdayWants.filter((x) => wants.includes(x.id)).map((x) => pick(x.label)).join(", ") || "-";
    const lines = [
      t("wa.bday.intro"),
      `- ${t("bday.theme")} : ${themeLabel}`,
      `- ${t("bday.guests")} : ${g}`,
      `- ${t("bday.wants")} : ${w}`,
      `- ${t("bday.date")} : ${date || t("common.tbd")}`,
    ];
    if (msg.trim()) lines.push(`- ${t("bday.msg")} : ${msg.trim()}`);
    openWhatsApp(lines.join("\n"));
  };

  return (
    <section id="anniversaires" className="relative overflow-hidden bg-dragee-light py-14 sm:py-20">
      <Confetti />
      <div className="container-x relative">
        <SectionHead eyebrow={t("bday.eyebrow")} title={t("bday.title")} text={t("bday.text")} />
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.35fr]">
          <Reveal className="hidden lg:block">
            <div className="card zoom-host">
              <div className="overflow-hidden">
                <img src={img("bday-3")} alt={t("bday.alt")} loading="lazy" decoding="async" className="zoom-img aspect-[4/5] w-full object-cover" />
              </div>
            </div>
          </Reveal>
          <Reveal>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="card space-y-6 p-5 sm:p-7"
            >
              <fieldset>
                <legend className="label">1. {t("bday.theme")}</legend>
                <div className="flex flex-wrap gap-2" role="radiogroup">
                  {birthdayThemes.map((th) => (
                    <button type="button" key={th.id} role="radio" aria-checked={theme === th.id} onClick={() => setTheme(th.id)} className="chip">
                      <span className="h-4 w-4 rounded-full border border-black/20" style={{ background: th.swatch }} aria-hidden="true" />
                      {pick(th.label)}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="label">2. {t("bday.guests")}</legend>
                <div className="flex flex-wrap items-center gap-2" role="radiogroup">
                  {birthdayGuests.map((n) => (
                    <button type="button" key={n} role="radio" aria-checked={guests === n} onClick={() => setGuests(n)} className="chip min-w-14 justify-center">
                      {n}
                    </button>
                  ))}
                  <button type="button" role="radio" aria-checked={guests === "other"} onClick={() => setGuests("other")} className="chip">
                    {t("bday.other")}
                  </button>
                  {guests === "other" && (
                    <input
                      type="number"
                      min={1}
                      inputMode="numeric"
                      value={other}
                      onChange={(e) => setOther(e.target.value)}
                      aria-label={t("bday.guests")}
                      className="field !w-28"
                      placeholder="N°"
                    />
                  )}
                </div>
              </fieldset>

              <fieldset>
                <legend className="label">3. {t("bday.wants")}</legend>
                <div className="flex flex-wrap gap-2">
                  {birthdayWants.map((w) => (
                    <button type="button" key={w.id} aria-pressed={wants.includes(w.id)} onClick={() => toggle(w.id)} className="chip">
                      {pick(w.label)}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="b-date" className="label">
                    4. {t("bday.date")}
                  </label>
                  <input id="b-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="field" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="b-msg" className="label">
                    5. {t("bday.msg")}
                  </label>
                  <textarea id="b-msg" rows={3} value={msg} onChange={(e) => setMsg(e.target.value)} className="field" placeholder={t("bday.msgPh")} />
                </div>
              </div>

              <button type="submit" className="btn btn-wa w-full !text-base sm:w-auto">
                <MessageCircle size={20} /> {t("bday.cta")}
              </button>
              <p className="text-xs text-cocoa/70">{t("bday.note")}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
