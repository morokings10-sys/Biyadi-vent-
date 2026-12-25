/**
 * ============================================================
 *  CONFIGURATION CENTRALE DE BIYADI EVENT
 *  Tout ce qui change d'une boutique à l'autre est ici.
 *  Laissez "" (vide) pour un champ non rempli : le site affichera
 *  « À compléter » et n'inventera jamais d'information.
 * ============================================================
 */

export type Bi = { fr: string; ar: string };

export const siteConfig = {
  name: "Biyadi Event",

  /** Adresse du site une fois en ligne, ex. "https://www.biyadi-event.ma" (sert au SEO) */
  siteUrl: "https://biyadi-vent.vercel.app",

  /** WhatsApp au format international SANS + ni espaces. Ex. Maroc : "212612345678" */
  whatsapp: "212631835517",
  /** Téléphone affiché, ex. "+212 6 12 34 56 78" */
  phone: "05 31 08 01 89",
  /** Autres numéros affichés dans la section contact (carte de visite) */
  extraPhones: [
    { label: "WhatsApp", display: "06 31 83 55 17", tel: "+212631835517", wa: true },
    { label: "Téléphone", display: "05 31 08 01 89", tel: "+212531080189" },
    { label: "Mobile", display: "06 68 15 77 68", tel: "+212668157768" },
  ] as { label: string; display: string; tel: string; wa?: boolean }[],
  email: "",
  city: "Tanger",
  address: { fr: "Fendaq Zraa, Avenue Italie - Tanger", ar: "فندق الزرعة، شارع إيطاليا - طنجة" } as Bi,
  /** Une ligne par jour ou plage d'horaires. Ex. { fr: "Lundi – Samedi : 9h – 20h", ar: "الإثنين – السبت : 9 – 20" } */
  hours: [] as Bi[],
  /** Lien d'intégration Google Maps (Partager > Intégrer une carte > copier le src="…") */
  mapEmbedUrl: "https://www.google.com/maps?q=Fendaq+Zraa+Avenue+Italie+Tanger&output=embed",

  instagramUrl: "https://www.instagram.com/biyadi.event/",
  instagramHandle: "@biyadi.event",

  currency: { fr: "DH", ar: "درهم" } as Bi,

  delivery: {
    /** Frais de livraison en DH (0 = à confirmer sur WhatsApp, non ajouté au total) */
    fee: 0,
    /** Livraison offerte à partir de ce montant (0 = non utilisé) */
    freeFrom: 0,
  },

  /** Affiche un bandeau « prix d'exemple » tant que les vrais prix ne sont pas saisis */
  showSampleNotice: true,

  /** Couleurs de la marque (appliquées au démarrage). À adapter au logo. */
  colors: {
    cocoa: "#3B2418",
    cream: "#FBF5EA",
    caramel: "#C8912E",
    pistachio: "#7A8F3C",
    dragee: "#E8A7A1",
  },

  /** Bande de confiance : modifiez ou supprimez les lignes. Aucun chiffre inventé. */
  trust: [
    {
      icon: "sparkles",
      title: { fr: "Produits sélectionnés", ar: "منتجات مختارة" },
      text: { fr: "Un choix pensé pour vos recettes et vos fêtes.", ar: "اختيار مناسب لوصفاتكم وحفلاتكم." },
    },
    {
      icon: "gift",
      title: { fr: "Préparation soignée", ar: "تحضير بعناية" },
      text: { fr: "Chaque commande est préparée avec attention.", ar: "كل طلب كيتحضر بعناية." },
    },
    {
      icon: "message",
      title: { fr: "Commande facile sur WhatsApp", ar: "طلب سهل عبر واتساب" },
      text: { fr: "Votre panier part directement dans la discussion.", ar: "السلة كتمشي مباشرة لواتساب." },
    },
    {
      icon: "truck",
      title: { fr: "Livraison ou retrait", ar: "توصيل أو استلام" },
      text: { fr: "Dites-nous ce qui vous convient.", ar: "قولو لينا شنو كيناسبكم." },
    },
  ] as { icon: string; title: Bi; text: Bi }[],

  /**
   * AVIS CLIENTS : laissez vide tant que vous n'avez pas de vrais avis écrits
   * avec l'accord des clients. Exemple :
   * { author: "Prénom N.", text: { fr: "…", ar: "…" }, rating: 5 }
   */
  reviews: [] as { author: string; text: Bi; rating: number }[],
};

export type SiteConfig = typeof siteConfig;
