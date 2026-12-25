import { Gift, MessageCircle, Sparkles, Truck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLang } from "@/i18n/LangContext";
import { Reveal } from "./Reveal";

const icons: Record<string, typeof Gift> = { sparkles: Sparkles, gift: Gift, message: MessageCircle, truck: Truck };

export function TrustBar() {
  const { pick } = useLang();
  return (
    <section className="bg-cream-2 py-8 sm:py-10" aria-label="Biyadi Event">
      <div className="container-x">
        <Reveal>
          <ul className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-4">
            {siteConfig.trust.map((item, i) => {
              const Icon = icons[item.icon] ?? Sparkles;
              return (
                <li key={i} className="flex items-start gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cocoa text-caramel">
                    <Icon size={22} />
                  </span>
                  <span>
                    <span className="block font-bold leading-snug">{pick(item.title)}</span>
                    <span className="block text-sm text-cocoa/75">{pick(item.text)}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
