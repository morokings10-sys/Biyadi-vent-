import { Instagram } from "./InstagramIcon";
import { siteConfig } from "@/config/site";
import { img } from "@/data/images";
import { useLang } from "@/i18n/LangContext";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

/** Photos réelles de la page Instagram @biyadi.event (fichiers ig-*.webp dans src/assets/images).
 *  Chaque photo ouvre le post Instagram d'origine. */
const photos: { key: string; href: string; fr: string; ar: string }[] = [
  { key: "ig-ferrero-box", href: "https://www.instagram.com/p/CaBNNw6s3pZ/", fr: "Coffret de chocolats et fleurs", ar: "علبة شوكولاتة وورد" },
  { key: "ig-mixed-nuts", href: "https://www.instagram.com/p/CervoOeDbiB/", fr: "Mélange d'amandes, noisettes et noix", ar: "خليط لوز وبندق وجوز" },
  { key: "ig-dates-plate", href: "https://www.instagram.com/p/CdNAyawjIQA/", fr: "Plateau de dattes fourrées pour mariage", ar: "طبق تمر محشي للزواج" },
  { key: "ig-chocolates-display", href: "https://www.instagram.com/p/CsSUiKbo0Zb/", fr: "Présentoir de chocolats dorés en boutique", ar: "عرض شوكولاتة ذهبية فالمحل" },
  { key: "ig-shop", href: "https://www.instagram.com/p/CfDIcDDoNz7/", fr: "La boutique Chez Biyadi à Tanger", ar: "محل Chez Biyadi فطنجة" },
  { key: "ig-brand-card", href: "https://www.instagram.com/p/CWekf7vIWVr/", fr: "Chez Biyadi — fruits secs, mariage et anniversaires", ar: "Chez Biyadi — فواكه جافة، زواج وأعياد ميلاد" },
  { key: "ig-dates", href: "https://www.instagram.com/p/CerWrKbjBr5/", fr: "Dattes premium", ar: "تمر ممتاز" },
  { key: "ig-almonds-wood", href: "https://www.instagram.com/p/CfnIIUfDTRa/", fr: "Amandes premium", ar: "لوز ممتاز" },
  { key: "ig-raisins", href: "https://www.instagram.com/p/Cerwe8TDqjB/", fr: "Raisins secs", ar: "زبيب" },
  { key: "ig-cones-plate", href: "https://www.instagram.com/p/CfROjdgDRub/", fr: "Plateau de cornets dorés pour événements", ar: "طبق مخاريط ذهبية للمناسبات" },
  { key: "ig-chocolate-tray", href: "https://www.instagram.com/p/CZ8AwLRD_z9/", fr: "Plateau de chocolats et roses à Tanger", ar: "طبق شوكولاتة وورد فطنجة" },
  { key: "ig-milka-gift", href: "https://www.instagram.com/p/CYMd6TzjStF/", fr: "Idée cadeau chocolat", ar: "فكرة هدية شوكولاتة" },
];

export function Gallery() {
  const { t, pick } = useLang();
  return (
    <section id="instagram" className="bg-cream-2 py-14 sm:py-20">
      <div className="container-x">
        <SectionHead eyebrow="Instagram" title={`${t("insta.follow")} ${siteConfig.instagramHandle}`} text={t("insta.text")} />
        <Reveal>
          <ul className="grid grid-cols-3 gap-1.5 sm:gap-3">
            {photos.map((p) => (
              <li key={p.key}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="zoom-host group relative block aspect-square overflow-hidden rounded-xl sm:rounded-2xl"
                  aria-label={`${pick(p.fr, p.ar)} — ${t("insta.open")}`}
                >
                  <img src={img(p.key)} alt={pick(p.fr, p.ar)} loading="lazy" decoding="async" className="zoom-img h-full w-full object-cover" />
                  <span className="absolute inset-0 flex items-center justify-center bg-ink/45 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Instagram className="text-white" size={28} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 text-center">
            <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
              <Instagram size={18} /> {t("insta.cta")}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
