import { Link } from "react-router-dom";
import { Instagram } from "./InstagramIcon";
import { Logo } from "./Logo";
import { siteConfig } from "@/config/site";
import { useLang } from "@/i18n/LangContext";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-cocoa pb-24 text-cream md:pb-0">
      <div className="zellige" aria-hidden="true" />
      <div className="container-x grid gap-8 py-10 md:grid-cols-3">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-sm text-cream/80">{t("footer.about")}</p>
        </div>
        <nav aria-label={t("footer.links")}>
          <p className="mb-3 font-bold text-caramel">{t("footer.links")}</p>
          <ul className="space-y-1 text-sm">
            <li><Link className="inline-flex min-h-9 items-center hover:text-caramel" to="/boutique">{t("nav.shop")}</Link></li>
            <li><Link className="inline-flex min-h-9 items-center hover:text-caramel" to="/" state={{ scrollTo: "anniversaires" }}>{t("nav.birthdays")}</Link></li>
            <li><Link className="inline-flex min-h-9 items-center hover:text-caramel" to="/" state={{ scrollTo: "coffrets" }}>{t("nav.coffrets")}</Link></li>
            <li><Link className="inline-flex min-h-9 items-center hover:text-caramel" to="/" state={{ scrollTo: "contact" }}>{t("nav.contact")}</Link></li>
          </ul>
        </nav>
        <div>
          <p className="mb-3 font-bold text-caramel">Instagram</p>
          <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline text-cream" dir="ltr">
            <Instagram size={18} /> {siteConfig.instagramHandle}
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-cream/70">
        © {new Date().getFullYear()} {siteConfig.name}. {t("footer.rights")}
      </div>
    </footer>
  );
}
