import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { useLang } from "@/i18n/LangContext";
import { openWhatsApp } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function SurMesure() {
  const { t } = useLang();
  const [txt, setTxt] = useState("");
  return (
    <section id="sur-mesure" className="py-14 sm:py-20">
      <div className="container-x">
        <Reveal>
          <div className="zellige-bg mx-auto max-w-3xl rounded-[28px] bg-cocoa p-6 text-cream shadow-[var(--shadow-soft)] sm:p-10">
            <SectionHead light eyebrow={t("custom.eyebrow")} title={t("custom.title")} text={t("custom.text")} />
            <form
              onSubmit={(e) => {
                e.preventDefault();
                openWhatsApp(`${t("wa.custom.intro")}\n${txt.trim() || "-"}`);
              }}
            >
              <label htmlFor="custom-txt" className="label text-cream">
                {t("custom.label")}
              </label>
              <textarea id="custom-txt" rows={4} className="field" value={txt} onChange={(e) => setTxt(e.target.value)} placeholder={t("custom.ph")} />
              <button type="submit" className="btn btn-primary mt-4 w-full sm:w-auto">
                <MessageCircle size={20} /> {t("custom.cta")}
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
