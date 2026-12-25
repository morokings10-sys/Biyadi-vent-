import { useEffect } from "react";
import { siteConfig } from "@/config/site";

function setMeta(selector: string, attr: string, key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

/** Titre et description propres à chaque page (+ Open Graph) */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    if (siteConfig.siteUrl) setMeta('meta[property="og:url"]', "property", "og:url", siteConfig.siteUrl);
  }, [title, description]);
}

/** Injecte des données structurées JSON-LD (uniquement avec des informations réelles) */
export function useJsonLd(id: string, data: Record<string, unknown> | null) {
  useEffect(() => {
    let el = document.getElementById(id) as HTMLScriptElement | null;
    if (!data) {
      el?.remove();
      return;
    }
    if (!el) {
      el = document.createElement("script");
      el.type = "application/ld+json";
      el.id = id;
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(data);
    return () => {
      document.getElementById(id)?.remove();
    };
  }, [id, data]);
}

/** LocalBusiness : on n'inclut que les champs réellement remplis dans la config */
export function localBusinessJsonLd() {
  const c = siteConfig;
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: c.name,
    sameAs: [c.instagramUrl],
  };
  if (c.siteUrl) data.url = c.siteUrl;
  if (c.phone) data.telephone = c.phone;
  if (c.email) data.email = c.email;
  if (c.address.fr || c.city) {
    data.address = { "@type": "PostalAddress", streetAddress: c.address.fr || undefined, addressLocality: c.city || undefined, addressCountry: "MA" };
  }
  if (c.hours.length) data.openingHours = c.hours.map((h) => h.fr);
  return data;
}
