import type { Lang } from "@/i18n/LangContext";

type T = (key: string, vars?: Record<string, string | number>) => string;

export type MsgItem = { name: string; optLabel: string; qty: number; price: number };

export function orderMessage(
  t: T,
  money: (n: number) => string,
  items: MsgItem[],
  total: number,
  info: { name?: string; phone?: string; city?: string; mode?: string; address?: string; note?: string; fee?: string }
): string {
  const lines = [t("wa.greet")];
  for (const i of items) lines.push(`- ${i.name}, ${i.optLabel} x ${i.qty} (${money(i.price * i.qty)})`);
  lines.push("", `${t("wa.total")} : ${money(total)}`);
  if (info.fee) lines.push(info.fee);
  lines.push("");
  const parts = [
    info.name && `${t("wa.name")} : ${info.name}`,
    info.phone && `${t("wa.phone")} : ${info.phone}`,
    info.city && `${t("wa.city")} : ${info.city}`,
    info.mode && `${t("wa.mode")} : ${info.mode}`,
  ].filter(Boolean) as string[];
  if (parts.length) lines.push(parts.join(" / "));
  if (info.address) lines.push(`${t("wa.address")} : ${info.address}`);
  if (info.note) lines.push(`${t("wa.note")} : ${info.note}`);
  return lines.join("\n");
}

export const langName = (l: Lang) => (l === "ar" ? "العربية" : "Français");
