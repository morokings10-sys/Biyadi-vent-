import { siteConfig } from "@/config/site";

export const hasWhatsApp = () => siteConfig.whatsapp.replace(/\D/g, "").length > 5;

/** Lien WhatsApp avec message prérempli. Sans numéro configuré, WhatsApp demande de choisir un contact. */
export function waUrl(text: string): string {
  const num = siteConfig.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}

export function openWhatsApp(text: string) {
  window.open(waUrl(text), "_blank", "noopener,noreferrer");
}
