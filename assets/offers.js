/* ============================================================
 Affiliate and CPA placements. One entry per slot.
 Fill "url" with your tracking link and the offer appears in the
 articles that use that slot. Leave url empty and the block is
 not rendered at all, so nothing dead or fake is ever shown.
 Every rendered block carries the disclosure line automatically.
 ============================================================ */
window.SITE_OFFERS = {
  enabled: true,
  disclosure: {
    ar: "إعلان: هذا رابط بعمولة. السعر الذي تدفعه لا يتغير.",
    en: "Ad: this is an affiliate link. The price you pay does not change."
  },
  offers: {
    bookkeeping: {
      url: "",
      ar: { tag: "إعلان", title: "برنامج محاسبة للمشاريع الصغيرة",
             body: "أداة تسجّل الفواتير والمصاريف وتطلع لك الفرق بين الربح والكاش في مكان واحد.",
             cta: "اعرف أكثر" },
      en: { tag: "Ad", title: "Small business bookkeeping software",
             body: "Keeps invoices and expenses in one place so you can see the gap between profit and cash.",
             cta: "Learn more" }
    },
    invoicing: {
      url: "",
      ar: { tag: "إعلان", title: "أداة فواتير وتذكير تلقائي",
             body: "ترسل الفاتورة وتذكّر العميل في موعده بدل أن تتابعه يدويًا كل أسبوع.",
             cta: "اعرف أكثر" },
      en: { tag: "Ad", title: "Invoicing with automatic reminders",
             body: "Sends the invoice and follows up on the due date instead of you chasing it by hand.",
             cta: "Learn more" }
    },
    crm: {
      url: "",
      ar: { tag: "إعلان", title: "أداة متابعة عملاء",
             body: "قائمة واحدة تعرف منها من لم يردّ، ومن ينتظر منك خطوة، وتاريخ المتابعة القادم.",
             cta: "اعرف أكثر" },
      en: { tag: "Ad", title: "A simple customer follow-up tool",
             body: "One list that shows who has not replied, who is waiting on you, and the next follow-up date.",
             cta: "Learn more" }
    },
    hr: {
      url: "",
      ar: { tag: "إعلان", title: "عقود ونماذج توظيف",
             body: "نماذج عقد وورقة دور وفترة تجربة جاهزة، بدل كتابة كل واحدة من الصفر.",
             cta: "اعرف أكثر" },
      en: { tag: "Ad", title: "Contracts and hiring templates",
             body: "Ready-made contract, role sheet and trial period documents instead of writing each one from scratch.",
             cta: "Learn more" }
    }
  }
};
