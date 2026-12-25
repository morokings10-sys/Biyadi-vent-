import type { Bi } from "@/config/site";

/**
 * FAQ. Une réponse vide ("") s'affiche comme « À compléter » :
 * la maison remplit uniquement ce qu'elle sait avec certitude.
 */
export const faq: { q: Bi; a: Bi }[] = [
  {
    q: { fr: "Comment commander ?", ar: "كيفاش نطلب؟" },
    a: {
      fr: "Choisissez vos produits, ajoutez-les au panier, puis envoyez la commande sur WhatsApp. Nous confirmons avec vous les détails.",
      ar: "اختار المنتجات، زيدها للسلة، ومن بعد صيفط الطلب عبر واتساب. غادي نأكدو معاك التفاصيل.",
    },
  },
  { q: { fr: "Quels sont les délais ?", ar: "شحال كتدوز المدة؟" }, a: { fr: "", ar: "" } },
  { q: { fr: "Livrez-vous dans ma ville ?", ar: "واش كتوصلو لمدينتي؟" }, a: { fr: "", ar: "" } },
  {
    q: { fr: "Comment conserver les fruits secs ?", ar: "كيفاش نحافظ على الفواكه الجافة؟" },
    a: {
      fr: "Conseil général : gardez-les dans une boîte bien fermée, au frais et au sec, à l'abri de la lumière.",
      ar: "نصيحة عامة: حطها فعلبة مسدودة مزيان، فبلاصة باردة ويابسة، بعيدة على الضو.",
    },
  },
  { q: { fr: "Peut-on commander en gros ?", ar: "واش ممكن نطلب بالجملة؟" }, a: { fr: "", ar: "" } },
  { q: { fr: "Comment payer ?", ar: "كيفاش نخلص؟" }, a: { fr: "", ar: "" } },
  {
    q: { fr: "Y a-t-il des allergènes ?", ar: "واش كاين مسببات الحساسية؟" },
    a: {
      fr: "Beaucoup de produits contiennent ou peuvent contenir des fruits à coque, des arachides, du sésame, du lait ou du gluten. Les allergènes sont indiqués sur chaque fiche. En cas de doute, demandez-nous avant de commander.",
      ar: "بزاف ديال المنتجات فيها ولا يمكن تكون فيها مكسرات، كاوكاو، سمسم، حليب ولا كلوتين. كنبينو الحساسية فكل صفحة منتج. إلا كان شك، سولونا قبل الطلب.",
    },
  },
];
