import { Instagram } from "./InstagramIcon";
import { siteConfig } from "@/config/site";
import { img } from "@/data/images";
import { useLang } from "@/i18n/LangContext";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

/** 9 images locales. Remplacez les fichiers de src/assets/images (ou changez les clés ci-dessous) par vos propres photos. */
const photos: { key: string; fr: string; ar: string }[] = [
  { key: "hero2", fr: "Bols de fruits secs et de noix", ar: "أطباق فواكه جافة ومكسرات" },
  { key: "bday-2", fr: "Bougies d'anniversaire colorées", ar: "شموع عيد ميلاد ملونة" },
  { key: "sweets-3", fr: "Noix caramélisées sur un plateau", ar: "مكسرات بالكراميل فطبق" },
  { key: "gift-3", fr: "Coffret cadeau garni de douceurs", ar: "علبة هدية معمرة بالحلويات" },
  { key: "dried-4", fr: "Dattes, figues et pistaches", ar: "تمر وتين وفستق" },
  { key: "event-3", fr: "Table sucrée d'événement", ar: "مائدة حلوة لمناسبة" },
  { key: "sweets-5", fr: "Guimauves colorées", ar: "مارشميلو ملون" },
  { key: "nuts-6", fr: "Mélange de fruits à coque", ar: "خليط مكسرات" },
  { key: "baking-1", fr: "Décors et pépites pour pâtisserie", ar: "زينة وحبيبات للحلويات" },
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
                  href={siteConfig.instagramUrl}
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
