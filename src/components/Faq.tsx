import { Plus } from "lucide-react";
import { faq } from "@/data/faq";
import { useLang } from "@/i18n/LangContext";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Faq() {
  const { t, pick } = useLang();
  return (
    <section id="faq" className="bg-cream-2 py-14 sm:py-20">
      <div className="container-x max-w-3xl">
        <SectionHead eyebrow="FAQ" title={t("faq.title")} />
        <Reveal>
          <div className="space-y-3">
            {faq.map((item, i) => {
              const a = pick(item.a);
              return (
                <details key={i} className="group card !overflow-visible">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-bold [&::-webkit-details-marker]:hidden">
                    {pick(item.q)}
                    <Plus className="shrink-0 text-caramel-dark transition-transform group-open:rotate-45" size={22} />
                  </summary>
                  <div className="px-5 pb-5 text-cocoa/85">
                    {a ? (
                      <p>{a}</p>
                    ) : (
                      <p className="rounded-lg border border-dashed border-caramel/60 bg-cream px-3 py-2 text-sm italic">{t("faq.todo")}</p>
                    )}
                  </div>
                </details>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
