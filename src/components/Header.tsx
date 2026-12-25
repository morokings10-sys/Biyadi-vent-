import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingBag, MessageCircle, Home, Store } from "lucide-react";
import { Logo } from "./Logo";
import { useLang } from "@/i18n/LangContext";
import { useCart } from "@/context/CartContext";
import { waUrl } from "@/lib/whatsapp";
import { cn } from "@/utils/cn";

const nav = [
  { key: "nav.home", to: "/" },
  { key: "nav.shop", to: "/boutique" },
  { key: "nav.birthdays", to: "/", section: "anniversaires" },
  { key: "nav.events", to: "/", section: "evenements" },
  { key: "nav.coffrets", to: "/", section: "coffrets" },
  { key: "nav.custom", to: "/", section: "sur-mesure" },
  { key: "nav.contact", to: "/", section: "contact" },
];

export function CartBadge() {
  const { count } = useCart();
  if (!count) return null;
  return (
    <span
      key={count}
      className="bump absolute -top-1 -end-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-caramel px-1 text-[11px] font-bold text-ink"
      aria-hidden="true"
    >
      {count}
    </span>
  );
}

export function Header() {
  const { t, lang, setLang } = useLang();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  const isActive = (n: (typeof nav)[number]) => !("section" in n && n.section) && loc.pathname === n.to;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-caramel/30 bg-ink text-cream">
      <div className="container-x flex h-16 items-center gap-2 sm:gap-3">
        <Link to="/" onClick={() => setOpen(false)} aria-label="Biyadi Event" className="shrink-0">
          <Logo size={40} />
        </Link>

        <nav className="ms-6 hidden items-center gap-0.5 xl:flex" aria-label={t("nav.label")}>
          {nav.map((n) => (
            <Link
              key={n.key}
              to={n.to}
              state={"section" in n ? { scrollTo: n.section } : undefined}
              aria-current={isActive(n) ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold transition-colors hover:bg-white/10",
                isActive(n) ? "text-caramel" : "text-cream/90"
              )}
            >
              {t(n.key)}
            </Link>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-1.5 sm:gap-2">
          <div role="group" aria-label={t("nav.language")} className="flex rounded-full border border-caramel/50 p-0.5">
            {(["fr", "ar"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                lang={l}
                className={cn(
                  "min-h-10 min-w-10 rounded-full px-2 text-sm font-bold transition-colors",
                  lang === l ? "bg-caramel text-ink" : "text-cream hover:bg-white/10"
                )}
              >
                {l === "fr" ? "FR" : "AR"}
              </button>
            ))}
          </div>

          <Link
            to="/panier"
            aria-label={`${t("nav.cart")} (${count})`}
            className="relative hidden h-11 w-11 items-center justify-center rounded-full hover:bg-white/10 md:inline-flex"
          >
            <ShoppingBag size={22} />
            <CartBadge />
          </Link>

          <a href={waUrl(t("wa.hello"))} target="_blank" rel="noopener noreferrer" className="btn btn-primary hidden !min-h-11 !px-4 md:inline-flex">
            <MessageCircle size={18} /> WhatsApp
          </a>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={t("nav.menu")}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10 xl:hidden"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label={t("nav.label")} className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-caramel/30 bg-ink pb-24 xl:hidden">
          <ul className="container-x py-2">
            {nav.map((n) => (
              <li key={n.key}>
                <Link
                  to={n.to}
                  state={"section" in n ? { scrollTo: n.section } : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center border-b border-white/10 text-lg font-semibold text-cream"
                >
                  {t(n.key)}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/panier" onClick={() => setOpen(false)} className="flex min-h-12 items-center gap-2 text-lg font-semibold text-caramel">
                <ShoppingBag size={20} /> {t("nav.cart")} ({count})
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export function MobileBar() {
  const { t } = useLang();
  const loc = useLocation();
  const item = "relative flex min-h-[56px] flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold";
  return (
    <nav
      aria-label={t("nav.quick")}
      className="fixed inset-x-0 bottom-0 z-50 flex border-t border-caramel/30 bg-ink pb-[env(safe-area-inset-bottom)] text-cream md:hidden"
    >
      <Link to="/" className={cn(item, loc.pathname === "/" && "text-caramel")}>
        <Home size={21} /> {t("nav.home")}
      </Link>
      <Link to="/boutique" className={cn(item, loc.pathname === "/boutique" && "text-caramel")}>
        <Store size={21} /> {t("nav.shop")}
      </Link>
      <Link to="/panier" className={cn(item, loc.pathname === "/panier" && "text-caramel")}>
        <span className="relative">
          <ShoppingBag size={21} />
          <CartBadge />
        </span>
        {t("nav.cart")}
      </Link>
      <a href={waUrl(t("wa.hello"))} target="_blank" rel="noopener noreferrer" className={cn(item, "text-[#5fe08d]")}>
        <MessageCircle size={21} /> WhatsApp
      </a>
    </nav>
  );
}
