// config.js - Single source of truth for all content and settings
export const CONFIG = {
  // Personal Info
  name: "Dr_M",
  age: 18,
  tagline: "طالب برمجة وتصميم | بعمل مواقع تخلي براندك شكله غالي",
  title: "Dr_M | مطور ومصمم واجهات",
  description: "Dr_M - طالب برمجة وتصميم (18 سنة). أبني مواقع براند مميزة، متاجر بلوحة تحكم، وصفحات طلب واتساب. تواصل على واتساب.",

  // Contact
  whatsapp: "20XXXXXXXXXX",
  email: "dr.m@example.com",
  github: "https://github.com/dr-m",
  linkedin: "https://linkedin.com/in/dr-m",
  twitter: "https://x.com/dr_m",

  // Theme
  accent: "dual", // "cyan" | "gold" | "dual"

  // Work Projects (Real projects, no fake clients/prices)
  work: [
    {
      id: "honey-brand",
      title: "موقع علامة عسل",
      category: "موقع براند + متجر",
      description: "هوية بصرية كاملة ومتجر إلكتروني مع لوحة تحكم للتاجر لإدارة المنتجات والطلبات",
      image: "./placeholder-work-1.svg",
      liveUrl: "#",
      tags: ["Next.js", "GSAP", "Supabase", "RTL", "Admin Panel"]
    },
    {
      id: "handmade-bags",
      title: "موقع حقائب يدوية",
      category: "متجر إلكتروني",
      description: "متجر بنظام طلب واتساب، لوحة مخزون، وتصميم يعكس الحرفية والجودة",
      image: "./placeholder-work-2.svg",
      liveUrl: "#",
      tags: ["Vite", "Three.js", "Tailwind", "WhatsApp Orders", "Admin Panel"]
    }
  ],

  // Services
  services: [
    {
      icon: "globe",
      title: "مواقع براند مميزة",
      desc: "هوية بصرية كاملة + موقع يبيع من أول انطباع مع أنيميشن سينمائية"
    },
    {
      icon: "store",
      title: "متاجر إلكترونية بلوحة تحكم",
      desc: "تدير منتجاتك وطلباتك بنفسك بلا سطر كود واحد، عربية 100%"
    },
    {
      icon: "message-square",
      title: "صفحات طلب واتساب",
      desc: "تحويل المحادثة لطلب منظم ومؤتمت مع متابعة حالة الطلب"
    }
  ],

  // Process Steps
  process: [
    { step: "01", title: "المقابلة", desc: "نفهم براندك، جمهورك، وأهدافك بجلسة استراتيجية مركزة" },
    { step: "02", title: "التصميم", desc: "Wireframes → UI System متكامل مع Design Tokens موحدة" },
    { step: "03", title: "البناء", desc: "كود نظيف، أنيميشن GSAP، أداء 90+، SEO تقني كامل" },
    { step: "04", title: "التسليم", desc: "لوحة تحكم + كود مصدر مفتوح + تدريب على الإدارة" }
  ],

  // Why Me
  whyMe: [
    "تسليم سريع (أسبوعين - شهر حسب حجم المشروع)",
    "لوحة تحكم تديرها أنت بلا سطر كود واحد",
    "كود آمن، نظيف، ومفتوح المصدر بالكامل لك",
    "دعم RTL واللغة العربية أولاً في كل تفصيل",
    "ملفات المصدر كاملة (Figma + Code) عند التسليم"
  ],

  // Skills for Marquee
  skills: [
    "HTML", "CSS", "JavaScript", "TypeScript",
    "React", "Next.js", "Three.js", "GSAP",
    "Tailwind CSS", "Supabase", "Firebase",
    "UI Design", "Motion Design", "Figma",
    "Git", "Vite", "PWA", "SEO"
  ],

  // SEO / Meta
  meta: {
    description: "Dr_M - طالب برمجة وتصميم (18 سنة). أبني مواقع براند مميزة، متاجر بلوحة تحكم، وصفحات طلب واتساب. تواصل على واتساب.",
    ogImage: "/og-image.jpg",
    twitterCard: "summary_large_image"
  }
};