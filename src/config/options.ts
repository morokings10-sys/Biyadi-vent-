import type { Bi } from "./site";

/** Options de l'espace Anniversaires et de l'outil « Composer mon coffret ». Modifiables librement. */

export const birthdayThemes: { id: string; label: Bi; swatch: string }[] = [
  { id: "princesse", label: { fr: "Princesse", ar: "أميرة" }, swatch: "#E8A7A1" },
  { id: "super-heros", label: { fr: "Super-héros (originaux)", ar: "أبطال خارقون (أصليون)" }, swatch: "#4A6FA5" },
  { id: "football", label: { fr: "Football", ar: "كرة القدم" }, swatch: "#5E8C3A" },
  { id: "pastel", label: { fr: "Pastel", ar: "ألوان باستيل" }, swatch: "#CFE3D4" },
  { id: "dore", label: { fr: "Doré", ar: "ذهبي" }, swatch: "#C8912E" },
  { id: "perso", label: { fr: "Personnalisé", ar: "حسب الطلب" }, swatch: "#3B2418" },
];

export const birthdayGuests = [10, 20, 30, 50];

export const birthdayWants: { id: string; label: Bi }[] = [
  { id: "bonbons", label: { fr: "Bonbons", ar: "حلويات وبونبون" } },
  { id: "chocolats", label: { fr: "Chocolats", ar: "شوكولا" } },
  { id: "fruits-secs", label: { fr: "Fruits secs", ar: "فواكه جافة" } },
  { id: "decoration", label: { fr: "Décoration", ar: "ديكور" } },
  { id: "bougies", label: { fr: "Bougies", ar: "شموع" } },
  { id: "sachets", label: { fr: "Sachets surprise", ar: "أكياس مفاجآت" } },
];

/** Prix d'EXEMPLE : à remplacer par vos vrais tarifs */
export const coffretSizes: { id: string; label: Bi; max: number; base: number }[] = [
  { id: "small", label: { fr: "Petit", ar: "صغير" }, max: 4, base: 40 },
  { id: "medium", label: { fr: "Moyen", ar: "وسط" }, max: 6, base: 60 },
  { id: "large", label: { fr: "Grand", ar: "كبير" }, max: 9, base: 90 },
];

export const coffretPackagings: { id: string; label: Bi; price: number; bg: string; border: string }[] = [
  { id: "kraft", label: { fr: "Kraft naturel", ar: "كرافت طبيعي" }, price: 0, bg: "#D8B98A", border: "#B8955F" },
  { id: "noir-dore", label: { fr: "Noir et doré", ar: "أسود وذهبي" }, price: 15, bg: "#241811", border: "#C8912E" },
  { id: "rose", label: { fr: "Rose dragée", ar: "وردي" }, price: 10, bg: "#F2C4BF", border: "#E8A7A1" },
  { id: "blanc", label: { fr: "Blanc", ar: "أبيض" }, price: 10, bg: "#FFFFFF", border: "#DCCDB2" },
];

export const coffretRibbons: { id: string; label: Bi; color: string }[] = [
  { id: "or", label: { fr: "Or", ar: "ذهبي" }, color: "#C8912E" },
  { id: "rouge", label: { fr: "Rouge", ar: "أحمر" }, color: "#B3392F" },
  { id: "rose", label: { fr: "Rose", ar: "وردي" }, color: "#E27D8A" },
  { id: "pistache", label: { fr: "Pistache", ar: "أخضر فستقي" }, color: "#7A8F3C" },
  { id: "blanc", label: { fr: "Blanc", ar: "أبيض" }, color: "#F4EFE6" },
];
