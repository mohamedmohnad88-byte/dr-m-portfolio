// config.js — single source of truth
export const CONFIG = {
  name: "Dr_M",
  whatsapp: "20XXXXXXXXXX", // placeholder — replace with the real number
  whatsappMessage: {
    ar: "أهلاً Dr_M، شفت موقعك وعايز أكلمك عن مشروع.",
    en: "Hey Dr_M, I saw your site and want to talk about a project."
  },
  directions: [
    { id: "fashion", index: "01", tone: "bone", font: "serif-italic",
      name: { ar: "أزياء", en: "Fashion" },
      word: { ar: "أناقة", en: "Atelier" },
      desc: { ar: "مساحات بيضاء واسعة، صور كبيرة، وحركة هادية تخلي القطعة هي البطل.", en: "Wide white space, large imagery and quiet motion that lets the piece lead." },
      tags: { ar: ["سيريف مائل", "عظمي وكحلي", "صور كاملة"], en: ["Italic serif", "Bone and ink", "Full-bleed images"] } },
    { id: "food", index: "02", tone: "clay", font: "serif",
      name: { ar: "أكل ومطاعم", en: "Food" },
      word: { ar: "طعم", en: "Savour" },
      desc: { ar: "ألوان دافية، تصوير قريب، وقائمة بتتطلب بضغطة من واتساب.", en: "Warm tones, close-up photography and a menu that orders in one tap." },
      tags: { ar: ["طين وكريمي", "قائمة سريعة", "طلب واتساب"], en: ["Clay and cream", "Quick menu", "WhatsApp order"] } },
    { id: "clinic", index: "03", tone: "sage", font: "sans",
      name: { ar: "عيادات", en: "Clinic" },
      word: { ar: "ثقة", en: "Calm" },
      desc: { ar: "هدوء ووضوح: خدمات مرتبة، حجز سهل، وإحساس بالأمان من أول نظرة.", en: "Calm and clear: ordered services, easy booking, and trust at first glance." },
      tags: { ar: ["أخضر هادي", "خط نظيف", "حجز مباشر"], en: ["Soft sage", "Clean type", "Direct booking"] } },
    { id: "realestate", index: "04", tone: "pine", font: "serif",
      name: { ar: "عقارات", en: "Real estate" },
      word: { ar: "مكان", en: "Estate" },
      desc: { ar: "فخامة هادية: معارض كبيرة للوحدات، خرائط، وأرقام واضحة من غير ضجيج.", en: "Quiet luxury: large unit galleries, maps and clear numbers without noise." },
      tags: { ar: ["أخضر غامق ونحاسي", "معارض صور", "خريطة"], en: ["Pine and brass", "Galleries", "Map view"] } },
    { id: "tech", index: "05", tone: "steel", font: "mono",
      name: { ar: "تقنية", en: "Tech" },
      word: { ar: "نظام", en: "System" },
      desc: { ar: "شبكات دقيقة، خط تقني، ومنتج يتشرح بحركة بدل فقرات طويلة.", en: "Fine grids, technical type and a product explained through motion, not paragraphs." },
      tags: { ar: ["رمادي معدني", "خط تقني", "شرح متحرك"], en: ["Steel grey", "Technical type", "Animated explainer"] } },
    { id: "education", index: "06", tone: "ink", font: "serif",
      name: { ar: "تعليم", en: "Education" },
      word: { ar: "علم", en: "Learn" },
      desc: { ar: "ترتيب واضح للمواد والمدربين، وألوان واثقة تشجّع على التسجيل.", en: "Clear structure for courses and teachers, with confident colours that invite sign-ups." },
      tags: { ar: ["كحلي وأصفر دافي", "جدول دورات", "تسجيل سريع"], en: ["Navy and warm yellow", "Course list", "Quick sign-up"] } }
  ],
  quiz: {
    size: {
      k: { ar: "الحجم", en: "Size" },
      q: { ar: "براندك أقرب لإيه؟", en: "Which fits your brand better?" },
      options: [
        { id: "small", label: { ar: "براند صغير", en: "Small brand" }, desc: { ar: "بيبدأ أو شغال لوحده، محتاج موقع بسيط وقوي.", en: "Starting out or solo, needs a simple, strong site." } },
        { id: "big", label: { ar: "براند كبير", en: "Big brand" }, desc: { ar: "فريق ومنتجات كتير، محتاج موقع أكبر ومتعدد الصفحات.", en: "A team and many products, needs a larger multi-page site." } }
      ]
    },
    industries: [
      { ar: "أزياء", en: "Fashion" }, { ar: "أكل ومطاعم", en: "Food" }, { ar: "عيادة", en: "Clinic" },
      { ar: "عقارات", en: "Real estate" }, { ar: "تقنية", en: "Tech" }, { ar: "تعليم", en: "Education" }, { ar: "مجال تاني", en: "Something else" }
    ],
    styles: [
      { ar: "هادي وفخم", en: "Calm and luxe" }, { ar: "جريء وقوي", en: "Bold and loud" },
      { ar: "دافي وحرفي", en: "Warm and handmade" }, { ar: "نظيف وحديث", en: "Clean and modern" }
    ],
    small: [
      { id: "industry", type: "industries", k: { ar: "المجال", en: "Industry" }, q: { ar: "شغلك في إيه؟", en: "What field are you in?" } },
      { id: "sells", type: "text", k: { ar: "بتبيع إيه", en: "Sells" }, q: { ar: "بتبيع إيه بالظبط؟", en: "What exactly do you sell?" }, ph: { ar: "مثال: شنط يدوية، عسل، كورسات", en: "e.g. handmade bags, honey, courses" } },
      { id: "style", type: "styles", k: { ar: "الإحساس", en: "Feeling" }, q: { ar: "عايز الموقع يحسسهم بإيه؟", en: "How should the site feel?" } },
      { id: "deadline", type: "choice", k: { ar: "الموعد", en: "Timing" }, q: { ar: "محتاجه امتى؟", en: "When do you need it?" },
        options: [ { ar: "في أسرع وقت", en: "As soon as possible" }, { ar: "خلال شهر", en: "Within a month" }, { ar: "أكتر من شهر", en: "More than a month" }, { ar: "مفيش استعجال", en: "No rush" } ] }
    ],
    big: [
      { id: "industry", type: "industries", k: { ar: "المجال", en: "Industry" }, q: { ar: "شغلكم في إيه؟", en: "What field are you in?" } },
      { id: "goal", type: "choice", k: { ar: "الهدف", en: "Goal" }, q: { ar: "الموقع لازم يحقق إيه؟", en: "What must the site achieve?" },
        options: [ { ar: "مبيعات أونلاين", en: "Online sales" }, { ar: "طلبات على واتساب", en: "WhatsApp orders" }, { ar: "تقديم البراند بشكل راقي", en: "Present the brand with weight" }, { ar: "حجوزات وعملاء جدد", en: "Bookings and new leads" } ] },
      { id: "style", type: "styles", k: { ar: "الإحساس", en: "Feeling" }, q: { ar: "عايزين الموقع يحسسهم بإيه؟", en: "How should the site feel?" } },
      { id: "budget", type: "choice", k: { ar: "الميزانية", en: "Budget" }, q: { ar: "ميزانيتكم أقرب لإيه؟", en: "Where does your budget sit?" },
        options: [ { ar: "محدودة", en: "Limited" }, { ar: "متوسطة", en: "Medium" }, { ar: "مفتوحة للجودة", en: "Open for quality" }, { ar: "لسه مش محددة", en: "Not decided yet" } ] }
    ]
  },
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
