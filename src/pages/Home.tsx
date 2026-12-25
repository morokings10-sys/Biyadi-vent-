import { useMemo } from "react";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { Categories } from "@/components/Categories";
import { BestSellers } from "@/components/BestSellers";
import { Birthday } from "@/components/Birthday";
import { Events } from "@/components/Events";
import { GiftBuilder } from "@/components/GiftBuilder";
import { SurMesure } from "@/components/SurMesure";
import { Gallery } from "@/components/Gallery";
import { Reviews } from "@/components/Reviews";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { useLang } from "@/i18n/LangContext";
import { localBusinessJsonLd, useJsonLd, usePageMeta } from "@/lib/seo";

const Divider = () => <div className="zellige" aria-hidden="true" />;

export default function Home() {
  const { t } = useLang();
  usePageMeta(t("seo.home.title"), t("seo.home.desc"));
  const ld = useMemo(() => localBusinessJsonLd(), []);
  useJsonLd("ld-local", ld);
  return (
    <>
      <Hero />
      <TrustBar />
      <Categories />
      <Divider />
      <BestSellers />
      <Birthday />
      <Events />
      <Divider />
      <GiftBuilder />
      <SurMesure />
      <Gallery />
      <Reviews />
      <Faq />
      <Contact />
    </>
  );
}
