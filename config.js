// config.js — single source of truth
export const CONFIG = {
  name: "Dr_M",
  whatsapp: "20XXXXXXXXXX", // placeholder — replace with the real number
  whatsappMessage: {
    ar: "أهلاً Dr_M، شفت موقعك وعايز أكلمك عن مشروع.",
    en: "Hey Dr_M, I saw your site and want to talk about a project."
  },
  work: [
    {
      index: "01",
      title: { ar: "علامة عسل", en: "Honey Brand" },
      category: { ar: "هوية + متجر بطلبات واتساب", en: "Identity + store with WhatsApp orders" },
      year: "2026",
      liveUrl: "https://mohamedmohnad88-byte.github.io/honey-seller-template/"
    },
    {
      index: "02",
      title: { ar: "حقائب يدوية", en: "Handmade Bags" },
      category: { ar: "متجر + لوحة تحكم مخزون", en: "Store + inventory dashboard" },
      year: "2026",
      liveUrl: "https://mohamedmohnad88-byte.github.io/handmade-bags-template/"
    }
  ],
  services: [
    {
      index: "01",
      title: { ar: "مواقع براند", en: "Brand websites" },
      desc: { ar: "هوية وموقع يبيع من أول انطباع — تصميم سينمائي بحركة مدروسة.", en: "Identity and a site that sells at first glance — cinematic design, deliberate motion." }
    },
    {
      index: "02",
      title: { ar: "متاجر بلوحة تحكم", en: "Stores with a dashboard" },
      desc: { ar: "تدير منتجاتك وطلباتك بنفسك، من غير سطر كود واحد.", en: "Run your products and orders yourself, without a single line of code." }
    },
    {
      index: "03",
      title: { ar: "طلبات واتساب", en: "WhatsApp ordering" },
      desc: { ar: "الطلب يوصل منظم ومؤتمت — من المحادثة للتسليم.", en: "Orders arrive structured and automated — from chat to delivery." }
    }
  ],
  process: [
    { index: "01", title: { ar: "المكالمة", en: "The call" }, desc: { ar: "نفهم البراند والجمهور والهدف.", en: "We understand the brand, the audience, the goal." } },
    { index: "02", title: { ar: "التصميم", en: "Design" }, desc: { ar: "اتجاه بصري واحد قوي، مش قوالب.", en: "One strong visual direction, no templates." } },
    { index: "03", title: { ar: "البناء", en: "Build" }, desc: { ar: "كود نظيف، حركة GSAP، أداء عالي.", en: "Clean code, GSAP motion, high performance." } },
    { index: "04", title: { ar: "التسليم", en: "Handover" }, desc: { ar: "لوحة تحكم والمصدر كله ليك.", en: "A dashboard and the full source, all yours." } }
  ]
};
