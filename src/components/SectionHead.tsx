import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export function SectionHead({
  eyebrow,
  title,
  text,
  center = true,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  text?: ReactNode;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={cn("mb-8 max-w-2xl sm:mb-10", center && "mx-auto text-center")}>
      {eyebrow && (
        <p className={cn("mb-2 text-sm font-bold uppercase tracking-[0.18em]", light ? "text-caramel" : "text-caramel-dark")}>{eyebrow}</p>
      )}
      <h2 className={cn("section-title", light && "text-cream")}>{title}</h2>
      {text && <p className={cn("mt-3 text-base sm:text-lg", light ? "text-cream/85" : "text-cocoa/80")}>{text}</p>}
    </div>
  );
}
