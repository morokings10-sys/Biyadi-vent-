// Toutes les photos sont dans src/assets/images (WebP, légères).
// Pour remplacer une photo : gardez le même nom de fichier, ou changez la clé dans les fichiers JSON.
const modules = import.meta.glob("../assets/images/*.webp", { eager: true, import: "default" }) as Record<string, string>;

export function img(key: string): string {
  return modules[`../assets/images/${key}.webp`] ?? modules["../assets/images/hero2.webp"];
}
