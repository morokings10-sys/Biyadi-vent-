import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Instagram } from "./InstagramIcon";
import { siteConfig } from "@/config/site";
import { useLang } from "@/i18n/LangContext";
import { hasWhatsApp, waUrl } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Contact() {
  const { t, pick, val } = useLang();
  const todo = t("common.todo");
  const row = "flex items-start gap-3";
  const ico = "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cocoa text-caramel";
  return (
    <section id="contact" className="py-14 sm:py-20">
      <div className="container-x">
        <SectionHead eyebrow={t("nav.contact")} title={t("contact.title")} text={t("contact.text")} />
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card space-y-5 p-6">
              <div className={row}>
                <span className={ico}><MessageCircle size={20} /></span>
                <div>
                  <p className="font-bold">WhatsApp</p>
                  <a href={waUrl(t("wa.hello"))} target="_blank" rel="noopener noreferrer" className="text-caramel-dark underline" dir="ltr">
                    {hasWhatsApp() ? `+${siteConfig.whatsapp.replace(/\D/g, "")}` : todo}
                  </a>
                </div>
              </div>
              <div className={row}>
                <span className={ico}><Phone size={20} /></span>
                <div>
                  <p className="font-bold">{t("contact.phone")}</p>
                  {siteConfig.extraPhones?.length ? (
                    <div className="space-y-1">
                      {siteConfig.extraPhones.map((p) => (
                        <p key={p.tel}>
                          <span className="text-cocoa/60">{p.label} : </span>
                          <a href={p.wa ? waUrl(t("wa.hello")) : `tel:${p.tel}`} target={p.wa ? "_blank" : undefined} rel={p.wa ? "noopener noreferrer" : undefined} className="text-caramel-dark underline" dir="ltr">{p.display}</a>
                        </p>
                      ))}
                    </div>
                  ) : siteConfig.phone ? (
                    <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="text-caramel-dark underline" dir="ltr">{siteConfig.phone}</a>
                  ) : (
                    <p className="text-cocoa/70">{todo}</p>
                  )}
                </div>
              </div>
              <div className={row}>
                <span className={ico}><MapPin size={20} /></span>
                <div>
                  <p className="font-bold">{t("contact.address")}</p>
                  <p className="text-cocoa/80">{val(siteConfig.address)}{siteConfig.city ? `, ${siteConfig.city}` : ""}</p>
                </div>
              </div>
              <div className={row}>
                <span className={ico}><Clock size={20} /></span>
                <div>
                  <p className="font-bold">{t("contact.hours")}</p>
                  {siteConfig.hours.length ? (
                    siteConfig.hours.map((h, i) => <p key={i} className="text-cocoa/80">{pick(h)}</p>)
                  ) : (
                    <p className="text-cocoa/70">{todo}</p>
                  )}
                </div>
              </div>
              <div className={row}>
                <span className={ico}><Instagram size={20} /></span>
                <div>
                  <p className="font-bold">Instagram</p>
                  <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-caramel-dark underline" dir="ltr">{siteConfig.instagramHandle}</a>
                </div>
              </div>
            </div>

            <div className="card min-h-72 overflow-hidden">
              {siteConfig.mapEmbedUrl ? (
                <iframe title={t("contact.map")} src={siteConfig.mapEmbedUrl} loading="lazy" className="h-full min-h-72 w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
              ) : (
                <div className="zellige-bg flex h-full min-h-72 flex-col items-center justify-center gap-2 bg-cream-2 p-6 text-center">
                  <MapPin className="text-caramel-dark" size={34} />
                  <p className="font-display text-lg font-bold">{t("contact.mapTodo")}</p>
                  <p className="text-sm text-cocoa/70">{t("contact.mapTodoSub")}</p>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
