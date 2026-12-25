import productsJson from "./products.json";
import categoriesJson from "./categories.json";
import eventsJson from "./events.json";
import type { Lang } from "@/i18n/LangContext";

export type Product = {
  id: string;
  nomFr: string;
  nomAr: string;
  categorie: string;
  unite?: string;
  descriptionFr: string;
  descriptionAr: string;
  ingredientsFr: string;
  ingredientsAr: string;
  conservationFr?: string;
  conservationAr?: string;
  prix: Record<string, number>;
  images: string[];
  allergenes: string[];
  occasions: string[];
  badge: string | null;
  meilleureVente: boolean;
  disponible: boolean;
  exemple: boolean;
};

export type Category = {
  id: string;
  nomFr: string;
  nomAr: string;
  accent: string;
  visible: boolean;
  image: string;
  target: string;
  descFr: string;
  descAr: string;
};

export type EventItem = {
  id: string;
  nomFr: string;
  nomAr: string;
  image: string;
  descFr: string;
  descAr: string;
  compositions: string[];
};

export const products = productsJson as unknown as Product[];
export const categories = (categoriesJson as Category[]).filter((c) => c.visible);
export const events = eventsJson as EventItem[];

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const getCategory = (id: string) => (categoriesJson as Category[]).find((c) => c.id === id);

export const optionKeys = (p: Product) => Object.keys(p.prix).sort((a, b) => Number(a) - Number(b));
export const minPrice = (p: Product) => Math.min(...Object.values(p.prix));
export const productName = (p: Product, lang: Lang) => (lang === "ar" ? p.nomAr : p.nomFr);

export function optionLabel(p: Product, key: string, lang: Lang): string {
  const n = Number(key);
  if (p.unite === "piece") {
    if (n === 1) return lang === "ar" ? "قطعة" : "1 pièce";
    return lang === "ar" ? `${n} قطعة` : `Lot de ${n}`;
  }
  if (n >= 1000 && n % 1000 === 0) return lang === "ar" ? `${n / 1000} كلغ` : `${n / 1000} kg`;
  return lang === "ar" ? `${n} غ` : `${n} g`;
}

/** Texte de conservation par défaut selon la catégorie (conseils généraux, sans allégation santé) */
export const defaultStorage: Record<string, "dry" | "sweet" | "party" | "gift"> = {
  "fruits-secs": "dry",
  "fruits-a-coque": "dry",
  patisserie: "dry",
  sucreries: "sweet",
  anniversaires: "party",
  coffrets: "gift",
};
