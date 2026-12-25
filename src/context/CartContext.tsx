import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getProduct, type Product } from "@/data/catalog";
import { siteConfig } from "@/config/site";

export type Line = { pid: string; opt: string; qty: number };
export type DetailedLine = Line & { product: Product; unit: number; total: number };

type Ctx = {
  lines: DetailedLine[];
  count: number;
  subtotal: number;
  deliveryFee: (mode: "delivery" | "pickup") => number;
  note: string;
  setNote: (s: string) => void;
  add: (pid: string, opt: string, qty?: number) => void;
  setQty: (pid: string, opt: string, qty: number) => void;
  remove: (pid: string, opt: string) => void;
  clear: () => void;
};

const CartCtx = createContext<Ctx | null>(null);
const KEY = "biyadi.cart.v1";
const NOTE = "biyadi.cart.note";

export function CartProvider({ children }: { children: ReactNode }) {
  const [raw, setRaw] = useState<Line[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "[]");
    } catch {
      return [];
    }
  });
  const [note, setNote] = useState(() => localStorage.getItem(NOTE) || "");

  useEffect(() => localStorage.setItem(KEY, JSON.stringify(raw)), [raw]);
  useEffect(() => localStorage.setItem(NOTE, note), [note]);

  const add = useCallback((pid: string, opt: string, qty = 1) => {
    setRaw((cur) => {
      const i = cur.findIndex((l) => l.pid === pid && l.opt === opt);
      if (i >= 0) return cur.map((l, j) => (j === i ? { ...l, qty: Math.min(99, l.qty + qty) } : l));
      return [...cur, { pid, opt, qty }];
    });
  }, []);
  const setQty = useCallback((pid: string, opt: string, qty: number) => {
    setRaw((cur) =>
      cur.map((l) => (l.pid === pid && l.opt === opt ? { ...l, qty: Math.max(1, Math.min(99, qty)) } : l))
    );
  }, []);
  const remove = useCallback((pid: string, opt: string) => {
    setRaw((cur) => cur.filter((l) => !(l.pid === pid && l.opt === opt)));
  }, []);
  const clear = useCallback(() => {
    setRaw([]);
    setNote("");
  }, []);

  const value = useMemo<Ctx>(() => {
    const lines: DetailedLine[] = [];
    for (const l of raw) {
      const product = getProduct(l.pid);
      const unit = product?.prix[l.opt];
      if (!product || unit === undefined) continue; // produit retiré du catalogue
      lines.push({ ...l, product, unit, total: unit * l.qty });
    }
    const subtotal = lines.reduce((s, l) => s + l.total, 0);
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const { fee, freeFrom } = siteConfig.delivery;
    const deliveryFee = (mode: "delivery" | "pickup") =>
      mode === "pickup" || (freeFrom > 0 && subtotal >= freeFrom) ? 0 : fee;
    return { lines, count, subtotal, deliveryFee, note, setNote, add, setQty, remove, clear };
  }, [raw, note, add, setQty, remove, clear]);

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
