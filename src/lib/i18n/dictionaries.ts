import type { Locale } from "./config";

export interface Dictionary {
  brand: {
    tagline: string;
    city: string;
    dropPill: string;
    tickerItems: string[];
  };
  nav: {
    home: string;
    drops: string;
    archive: string;
    lookbook: string;
    track: string;
    atelier: string;
    checkout: string;
    admin: string;
    searchPlaceholder: string;
    bag: string;
    fitAi: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    subcopy: string;
    ctaPrimary: string;
    ctaSecondary: string;
    statFabric: string;
    statCoverage: string;
    statPayment: string;
    communityProof: string;
    liveDropTag: string;
    instantOrderBtn: string;
    addBagBtn: string;
    fitHelperLink: string;
    deliveryFrom: string;
    moreColors: string;
  };
  drop: {
    sectionEyebrow: string;
    sectionTitle: string;
    sectionDesc: string;
    activeBadge: string;
    archiveBadge: string;
    selectColor: string;
    selectSize: string;
    addToBag: string;
    quickOrder: string;
    viewPiece: string;
    colorsAvailable: string;
    sizeGuideBtn: string;
  };
  craft: {
    eyebrow: string;
    title: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    card3Title: string;
    card3Desc: string;
    card4Title: string;
    card4Desc: string;
  };
  lookbook: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pollEyebrow: string;
    pollTitle: string;
    pollSubtitle: string;
    votedLabel: string;
  };
  pdp: {
    backToDrops: string;
    tabSpecs: string;
    tabSizing: string;
    tabDelivery: string;
    estimatorTitle: string;
    domicile: string;
    stopdesk: string;
    estTotal: string;
    sizeCol: string;
    chestCol: string;
    lengthCol: string;
    shoulderCol: string;
    heightCol: string;
  };
  bag: {
    title: string;
    emptyTitle: string;
    emptyDesc: string;
    subtotal: string;
    deliveryNote: string;
    proceedCheckout: string;
    remove: string;
    packagingNote: string;
  };
  checkout: {
    eyebrow: string;
    title: string;
    subtitle: string;
    fullName: string;
    fullNamePlaceholder: string;
    phone: string;
    phoneHint: string;
    phoneError: string;
    wilaya: string;
    selectWilaya: string;
    commune: string;
    communePlaceholder: string;
    deliveryMode: string;
    domicileLabel: string;
    stopdeskLabel: string;
    stopdeskUnavailable: string;
    notes: string;
    notesPlaceholder: string;
    slideConfirm: string;
    slideRelease: string;
    submitting: string;
    orderSummary: string;
    subtotal: string;
    shipping: string;
    totalCod: string;
    codBadge: string;
    confirmNotice: string;
    successTitle: string;
    successDesc: string;
    orderRef: string;
    whatsappBtn: string;
    continueShopping: string;
    trackOrderBtn: string;
    promoLabel: string;
    promoPlaceholder: string;
    promoApply: string;
    promoInvalid: string;
    bundleBadge: string;
    discountLine: string;
  };
  track: {
    eyebrow: string;
    title: string;
    subtitle: string;
    codeLabel: string;
    codePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    submitBtn: string;
    notFound: string;
    trackingCodeLabel: string;
    statusTitles: {
      pending_confirmation: string;
      confirmed: string;
      packed: string;
      dispatched: string;
      delivered: string;
      cancelled: string;
    };
  };
  atelier: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  concierge: {
    title: string;
    subtitle: string;
    heightLabel: string;
    weightLabel: string;
    fitPreference: string;
    fitBoxy: string;
    fitExtra: string;
    wilayaLabel: string;
    runBtn: string;
    resultFit: string;
    resultDelivery: string;
    addRecommended: string;
  };
  footer: {
    manifesto: string;
    socialTitle: string;
    opsTitle: string;
    collectionsTitle: string;
    supportTitle: string;
    dropAlertEyebrow: string;
    dropAlertTitle: string;
    dropAlertPlaceholder: string;
    dropAlertBtn: string;
    dropAlertDone: string;
    rights: string;
  };
}

const en: Dictionary = {
  brand: {
    tagline: "WEAR YOUR NARRATIVE",
    city: "ORAN 31000 • DZ",
    dropPill: "FW26/27 IN STOCK • 15 COLORWAYS",
    tickerItems: [
      "WEAR YOUR NARRATIVE",
      "340 GSM HEAVYWEIGHT FLEECE",
      "OVERSIZED BOXY FIT",
      "ZR EXPRESS 69 WILAYAS",
      "ORAN 31000 • ALGERIA",
      "CASH ON DELIVERY",
    ],
  },
  nav: {
    home: "Home",
    drops: "In Stock",
    archive: "Archive",
    lookbook: "Lookbook",
    track: "Find My Order",
    atelier: "Quality & Delivery",
    checkout: "Checkout",
    admin: "Studio Ops",
    searchPlaceholder: "Search a piece, color, or wilaya...",
    bag: "Bag",
    fitAi: "Size & Fit Guide",
  },
  hero: {
    eyebrow: "ORAN • FW26/27",
    headlineLine1: "WEAR YOUR",
    headlineLine2: "NARRATIVE",
    subcopy: "340 GSM boxy hoodies from Oran. Pay cash on delivery",
    ctaPrimary: "Shop FW26/27",
    ctaSecondary: "All Collections",
    statFabric: "340 GSM Cotton",
    statCoverage: "69 Wilayas",
    statPayment: "Cash on Delivery",
    communityProof: "@hovesst • Oran",
    liveDropTag: "FW26/27 - IN STOCK",
    instantOrderBtn: "Order Now",
    addBagBtn: "Add to Bag",
    fitHelperLink: "Size Guide",
    deliveryFrom: "From 300 DZD • Pay on delivery",
    moreColors: "15 colors",
  },
  drop: {
    sectionEyebrow: "IN STOCK",
    sectionTitle: "FW26/27",
    sectionDesc: "15 colors. Confirmed by phone or WhatsApp",
    activeBadge: "IN STOCK",
    archiveBadge: "ARCHIVE",
    selectColor: "Color",
    selectSize: "Size",
    addToBag: "Add to Bag",
    quickOrder: "Order Now",
    viewPiece: "View Piece",
    colorsAvailable: "colors",
    sizeGuideBtn: "Size Guide",
  },
  craft: {
    eyebrow: "DETAILS",
    title: "Fabric & Delivery",
    card1Title: "340 GSM Cotton",
    card1Desc: "100% combed cotton. Holds its boxy shape",
    card2Title: "Woven Labels & Print",
    card2Desc: "Woven neck tag and thick screen print",
    card3Title: "Frosted Lilac Pouch",
    card3Desc: "Sealed inside a zip pouch",
    card4Title: "Phone Confirmation",
    card4Desc: "No account needed. We call before shipping",
  },
  lookbook: {
    eyebrow: "@HOVESST",
    title: "LOOKBOOK",
    subtitle: "Studio and street photos from Oran",
    pollEyebrow: "POLL",
    pollTitle: "NEXT COLOR",
    pollSubtitle: "Vote for the next hoodie color",
    votedLabel: "votes",
  },
  pdp: {
    backToDrops: "Back to Shop",
    tabSpecs: "Fabric & Fit",
    tabSizing: "Sizes (cm)",
    tabDelivery: "Delivery Rates",
    estimatorTitle: "Shipping Cost",
    domicile: "Home Delivery",
    stopdesk: "ZR Office",
    estTotal: "Total (COD)",
    sizeCol: "Size",
    chestCol: "Chest",
    lengthCol: "Length",
    shoulderCol: "Shoulders",
    heightCol: "Height",
  },
  bag: {
    title: "Your Bag",
    emptyTitle: "Your bag is empty",
    emptyDesc: "Pick a hoodie to start your order",
    subtotal: "Subtotal",
    deliveryNote: "Shipping is calculated at checkout",
    proceedCheckout: "Checkout",
    remove: "Remove",
    packagingNote: "Ships in a frosted lilac zip pouch",
  },
  checkout: {
    eyebrow: "NO ACCOUNT NEEDED",
    title: "CHECKOUT",
    subtitle: "Open and inspect before paying cash",
    fullName: "Full Name",
    fullNamePlaceholder: "Your name",
    phone: "Phone / WhatsApp",
    phoneHint: "For order confirmation",
    phoneError: "Enter a valid 10-digit number (05, 06, or 07)",
    wilaya: "Wilaya",
    selectWilaya: "Select wilaya",
    commune: "City / Address",
    communePlaceholder: "City or neighborhood",
    deliveryMode: "Delivery Option",
    domicileLabel: "Home Delivery",
    stopdeskLabel: "ZR Office (Stopdesk)",
    stopdeskUnavailable: "No ZR office here - Home Delivery selected",
    notes: "Note (optional)",
    notesPlaceholder: "Call time or landmark",
    slideConfirm: "Slide to Order",
    slideRelease: "Release to Order",
    submitting: "Sending order...",
    orderSummary: "Summary",
    subtotal: "Items",
    shipping: "Shipping",
    totalCod: "Total on Delivery",
    codBadge: "Cash on delivery",
    confirmNotice: "We call or WhatsApp before shipping",
    successTitle: "Order Received",
    successDesc: "We will call or message you shortly to confirm",
    orderRef: "Order Code",
    whatsappBtn: "Message on WhatsApp",
    continueShopping: "Back to Shop",
    trackOrderBtn: "View Receipt",
    promoLabel: "Promo Code",
    promoPlaceholder: "ORAN31",
    promoApply: "Apply",
    promoInvalid: "Invalid code",
    bundleBadge: "2+ items: -400 DZD applied",
    discountLine: "Discount",
  },
  track: {
    eyebrow: "ORDER RECEIPT",
    title: "My Order",
    subtitle: "Enter your phone number to check status",
    codeLabel: "Order Code (optional)",
    codePlaceholder: "HV-4821AB",
    phoneLabel: "Phone Number",
    phonePlaceholder: "05 XX XX XX XX",
    submitBtn: "Find Order",
    notFound: "No order found for this number",
    trackingCodeLabel: "ZR Tracking #",
    statusTitles: {
      pending_confirmation: "Waiting for call",
      confirmed: "Confirmed - ZR Express",
      packed: "Confirmed - ZR Express",
      dispatched: "In transit - ZR Express",
      delivered: "Delivered",
      cancelled: "Cancelled",
    },
  },
  atelier: {
    eyebrow: "ORAN 31000",
    title: "Quality & Delivery",
    subtitle: "Cotton care, open-before-pay, and 48h exchange",
  },
  concierge: {
    title: "Size & Delivery",
    subtitle: "Find your size and shipping cost",
    heightLabel: "Height (cm)",
    weightLabel: "Weight (kg)",
    fitPreference: "Fit",
    fitBoxy: "Boxy",
    fitExtra: "Extra Loose",
    wilayaLabel: "Wilaya",
    runBtn: "Calculate",
    resultFit: "Your Size",
    resultDelivery: "Shipping Cost",
    addRecommended: "Use This Size",
  },
  footer: {
    manifesto: "340 GSM hoodies from Oran. Cash on delivery across 69 wilayas",
    socialTitle: "Social",
    opsTitle: "Settings",
    collectionsTitle: "Shop",
    supportTitle: "Help",
    dropAlertEyebrow: "WAITLIST",
    dropAlertTitle: "Get notified on the next release",
    dropAlertPlaceholder: "Phone or email",
    dropAlertBtn: "Join",
    dropAlertDone: "Added. We will notify you",
    rights: "HOVEST™ Algeria",
  },
};

const fr: Dictionary = {
  brand: {
    tagline: "WEAR YOUR NARRATIVE",
    city: "ORAN 31000 • DZ",
    dropPill: "COLLECTION FW26/27 EN STOCK • 15 COLORIS",
    tickerItems: [
      "WEAR YOUR NARRATIVE",
      "MOLLETON 340 GSM",
      "COUPE BOXY AMPLE",
      "ZR EXPRESS 69 WILAYAS",
      "ORAN 31000 • ALGÉRIE",
      "PAIEMENT À LA LIVRAISON",
    ],
  },
  nav: {
    home: "Accueil",
    drops: "En Stock",
    archive: "Archive",
    lookbook: "Lookbook",
    track: "Retrouver ma commande",
    atelier: "Qualité & Livraison",
    checkout: "Commander",
    admin: "Accès Atelier",
    searchPlaceholder: "Rechercher une pièce, un coloris ou une wilaya...",
    bag: "Panier",
    fitAi: "Guide Coupe & Taille",
  },
  hero: {
    eyebrow: "ORAN • FW26/27",
    headlineLine1: "WEAR YOUR",
    headlineLine2: "NARRATIVE",
    subcopy: "Sweats boxy 340 GSM d'Oran. Paiement à la livraison",
    ctaPrimary: "Voir FW26/27",
    ctaSecondary: "Collections",
    statFabric: "Coton 340 GSM",
    statCoverage: "69 Wilayas",
    statPayment: "Paiement à la livraison",
    communityProof: "@hovesst • Oran",
    liveDropTag: "FW26/27 - EN STOCK",
    instantOrderBtn: "Commander",
    addBagBtn: "Ajouter",
    fitHelperLink: "Guide tailles",
    deliveryFrom: "Dès 300 DA • Paiement à la livraison",
    moreColors: "15 coloris",
  },
  drop: {
    sectionEyebrow: "EN STOCK",
    sectionTitle: "FW26/27",
    sectionDesc: "15 coloris. Confirmation par appel ou WhatsApp",
    activeBadge: "EN STOCK",
    archiveBadge: "ARCHIVE",
    selectColor: "Coloris",
    selectSize: "Taille",
    addToBag: "Ajouter",
    quickOrder: "Commander",
    viewPiece: "Voir la pièce",
    colorsAvailable: "coloris",
    sizeGuideBtn: "Tailles",
  },
  craft: {
    eyebrow: "DÉTAILS",
    title: "Matière & Livraison",
    card1Title: "Coton 340 GSM",
    card1Desc: "100 % coton peigné. Garde sa forme boxy",
    card2Title: "Étiquettes & Sérigraphie",
    card2Desc: "Étiquette tissée et impression épaisse",
    card3Title: "Pochette Lilas",
    card3Desc: "Livrée dans sa pochette zippée",
    card4Title: "Confirmation par Appel",
    card4Desc: "Sans compte. On appelle avant d'expédier",
  },
  lookbook: {
    eyebrow: "@HOVESST",
    title: "LOOKBOOK",
    subtitle: "Photos studio et rue à Oran",
    pollEyebrow: "SONDAGE",
    pollTitle: "PROCHAIN COLORIS",
    pollSubtitle: "Votez pour la prochaine teinte",
    votedLabel: "votes",
  },
  pdp: {
    backToDrops: "Boutique",
    tabSpecs: "Matière & Coupe",
    tabSizing: "Tailles (cm)",
    tabDelivery: "Tarifs",
    estimatorTitle: "Frais de livraison",
    domicile: "À domicile",
    stopdesk: "Bureau ZR",
    estTotal: "Total",
    sizeCol: "Taille",
    chestCol: "Poitrine",
    lengthCol: "Longueur",
    shoulderCol: "Épaules",
    heightCol: "Taille",
  },
  bag: {
    title: "Panier",
    emptyTitle: "Panier vide",
    emptyDesc: "Choisissez un sweat pour commencer",
    subtotal: "Sous-total",
    deliveryNote: "Livraison calculée à l'étape suivante",
    proceedCheckout: "Commander",
    remove: "Retirer",
    packagingNote: "Inclus : pochette zippée lilas",
  },
  checkout: {
    eyebrow: "SANS COMPTE",
    title: "COMMANDE",
    subtitle: "Vérifiez le colis avant de payer",
    fullName: "Nom complet",
    fullNamePlaceholder: "Votre nom",
    phone: "Téléphone / WhatsApp",
    phoneHint: "Pour la confirmation",
    phoneError: "Entrez un numéro à 10 chiffres (05, 06 ou 07)",
    wilaya: "Wilaya",
    selectWilaya: "Choisir une wilaya",
    commune: "Commune / Adresse",
    communePlaceholder: "Ville ou quartier",
    deliveryMode: "Mode de livraison",
    domicileLabel: "À domicile",
    stopdeskLabel: "Bureau ZR (Stopdesk)",
    stopdeskUnavailable: "Pas de bureau ZR ici - Domicile sélectionné",
    notes: "Note (optionnel)",
    notesPlaceholder: "Horaire ou repère",
    slideConfirm: "Glisser pour commander",
    slideRelease: "Relâcher",
    submitting: "Envoi...",
    orderSummary: "Résumé",
    subtotal: "Articles",
    shipping: "Livraison",
    totalCod: "Total à la livraison",
    codBadge: "Paiement à la livraison",
    confirmNotice: "Appel ou WhatsApp avant envoi",
    successTitle: "Commande reçue",
    successDesc: "Nous vous appelons bientôt pour confirmer",
    orderRef: "Code commande",
    whatsappBtn: "Écrire sur WhatsApp",
    continueShopping: "Boutique",
    trackOrderBtn: "Voir le reçu",
    promoLabel: "Code promo",
    promoPlaceholder: "ORAN31",
    promoApply: "Appliquer",
    promoInvalid: "Code invalide",
    bundleBadge: "2+ pièces : -400 DA appliqués",
    discountLine: "Réduction",
  },
  track: {
    eyebrow: "REÇU",
    title: "Ma commande",
    subtitle: "Entrez votre numéro pour voir le statut",
    codeLabel: "Code (optionnel)",
    codePlaceholder: "HV-4821AB",
    phoneLabel: "Téléphone",
    phonePlaceholder: "05 XX XX XX XX",
    submitBtn: "Chercher",
    notFound: "Aucune commande trouvée",
    trackingCodeLabel: "Suivi ZR #",
    statusTitles: {
      pending_confirmation: "En attente d'appel",
      confirmed: "Confirmée - ZR Express",
      packed: "Confirmée - ZR Express",
      dispatched: "En transit - ZR Express",
      delivered: "Livrée",
      cancelled: "Annulée",
    },
  },
  atelier: {
    eyebrow: "ORAN 31000",
    title: "Qualité & Livraison",
    subtitle: "Entretien, contrôle avant paiement et échange 48h",
  },
  concierge: {
    title: "Taille & Livraison",
    subtitle: "Votre taille et le tarif de votre wilaya",
    heightLabel: "Taille (cm)",
    weightLabel: "Poids (kg)",
    fitPreference: "Coupe",
    fitBoxy: "Boxy",
    fitExtra: "Très ample",
    wilayaLabel: "Wilaya",
    runBtn: "Calculer",
    resultFit: "Taille conseillée",
    resultDelivery: "Tarif",
    addRecommended: "Choisir cette taille",
  },
  footer: {
    manifesto: "Sweats 340 GSM d'Oran. Paiement à la livraison dans 69 wilayas",
    socialTitle: "Réseaux",
    opsTitle: "Réglages",
    collectionsTitle: "Boutique",
    supportTitle: "Aide",
    dropAlertEyebrow: "LISTE D'ATTENTE",
    dropAlertTitle: "Être prévenu de la prochaine sortie",
    dropAlertPlaceholder: "Téléphone ou e-mail",
    dropAlertBtn: "Rejoindre",
    dropAlertDone: "Inscrit. Nous vous préviendrons",
    rights: "HOVEST™ Algérie",
  },
};

const ar: Dictionary = {
  brand: {
    tagline: "WEAR YOUR NARRATIVE",
    city: "وهران 31000 • الجزائر",
    dropPill: "إصدار FW26/27 متاح الآن • 15 لوناً",
    tickerItems: [
      "WEAR YOUR NARRATIVE",
      "قطن ثقيل 340 GSM",
      "تصميم بوكسي أوفرسايزد",
      "توصيل ZR EXPRESS لـ 69 ولاية",
      "وهران 31000 • الجزائر",
      "الدفع عند الاستلام",
    ],
  },
  nav: {
    home: "الرئيسية",
    drops: "المتوفر الآن",
    archive: "الأرشيف",
    lookbook: "معرض الإطلالات",
    track: "تتبع طلبي",
    atelier: "الجودة والتوصيل",
    checkout: "إتمام الطلب",
    admin: "إدارة الاستوديو",
    searchPlaceholder: "ابحث عن قطعة، لون أو ولاية...",
    bag: "الحقيبة",
    fitAi: "دليل المقاس والتوصيل",
  },
  hero: {
    eyebrow: "وهران • FW26/27",
    headlineLine1: "WEAR YOUR",
    headlineLine2: "NARRATIVE",
    subcopy: "هوديز بوكسي \u2066340 GSM\u2069 من وهران. الدفع عند الاستلام",
    ctaPrimary: "تسوق FW26/27",
    ctaSecondary: "كل المجموعات",
    statFabric: "قطن 340 GSM",
    statCoverage: "69 ولاية",
    statPayment: "الدفع عند الاستلام",
    communityProof: "@hovesst • وهران",
    liveDropTag: "FW26/27 - متوفر",
    instantOrderBtn: "اطلب الآن",
    addBagBtn: "أضف للحقيبة",
    fitHelperLink: "دليل المقاس",
    deliveryFrom: "من 300 دج • الدفع عند الاستلام",
    moreColors: "15 لوناً",
  },
  drop: {
    sectionEyebrow: "متوفر الآن",
    sectionTitle: "تشكيلة FW26/27",
    sectionDesc: "15 لوناً. تأكيد عبر الهاتف أو واتساب",
    activeBadge: "متوفر",
    archiveBadge: "الأرشيف",
    selectColor: "اللون",
    selectSize: "المقاس",
    addToBag: "أضف للحقيبة",
    quickOrder: "اطلب الآن",
    viewPiece: "عرض القطعة",
    colorsAvailable: "ألوان",
    sizeGuideBtn: "المقاسات",
  },
  craft: {
    eyebrow: "التفاصيل",
    title: "الخامة والتوصيل",
    card1Title: "قطن 340 GSM",
    card1Desc: "قطن ممشط 100% يحافظ على شكل البوكسي",
    card2Title: "التطريز والطباعة",
    card2Desc: "ليبل داخلي منسوج وطباعة سميكة ثابتة",
    card3Title: "تغليف ليليكي",
    card3Desc: "يصل داخل كيس ليليكي محكم",
    card4Title: "تأكيد هاتفي",
    card4Desc: "بدون حساب. نتصل بك قبل الشحن",
  },
  lookbook: {
    eyebrow: "@HOVESST",
    title: "معرض الصور",
    subtitle: "صور الاستوديو وشوارع وهران",
    pollEyebrow: "تصويت",
    pollTitle: "اللون القادم",
    pollSubtitle: "اختر اللون القادم للهودي",
    votedLabel: "صوت",
  },
  pdp: {
    backToDrops: "المتجر",
    tabSpecs: "الخامة والقصة",
    tabSizing: "المقاسات (سم)",
    tabDelivery: "التوصيل",
    estimatorTitle: "سعر التوصيل",
    domicile: "للمنزل",
    stopdesk: "مكتب ZR",
    estTotal: "المجموع",
    sizeCol: "المقاس",
    chestCol: "العرض",
    lengthCol: "الطول",
    shoulderCol: "الأكتاف",
    heightCol: "الطول",
  },
  bag: {
    title: "الحقيبة",
    emptyTitle: "الحقيبة فارغة",
    emptyDesc: "اختر هودي لبدء الطلب",
    subtotal: "المجموع",
    deliveryNote: "التوصيل يُحسب في الخطوة التالية",
    proceedCheckout: "إتمام الطلب",
    remove: "حذف",
    packagingNote: "يشمل كيس التغليف الليليكي",
  },
  checkout: {
    eyebrow: "بدون حساب",
    title: "إتمام الطلب",
    subtitle: "افتح الطرد وعاين قبل الدفع",
    fullName: "الاسم الكامل",
    fullNamePlaceholder: "اسمك",
    phone: "الهاتف / واتساب",
    phoneHint: "لتأكيد الطلب",
    phoneError: "أدخل رقماً من 10 أرقام (05 أو 06 أو 07)",
    wilaya: "الولاية",
    selectWilaya: "اختر الولاية",
    commune: "البلدية / العنوان",
    communePlaceholder: "المدينة أو الحي",
    deliveryMode: "طريقة التوصيل",
    domicileLabel: "للمنزل",
    stopdeskLabel: "مكتب ZR (Stopdesk)",
    stopdeskUnavailable: "لا يوجد مكتب ZR هنا - تم اختيار المنزل",
    notes: "ملاحظة (اختياري)",
    notesPlaceholder: "وقت الاتصال أو علامة مميزة",
    slideConfirm: "اسحب للطلب",
    slideRelease: "أفلت للتأكيد",
    submitting: "جاري الإرسال...",
    orderSummary: "الملخص",
    subtotal: "القطع",
    shipping: "التوصيل",
    totalCod: "المجموع عند الاستلام",
    codBadge: "الدفع عند الاستلام",
    confirmNotice: "اتصال أو واتساب قبل الشحن",
    successTitle: "تم تسجيل الطلب",
    successDesc: "سنتصل بك قريباً لتأكيد الطلب",
    orderRef: "رقم الطلب",
    whatsappBtn: "إرسال عبر واتساب",
    continueShopping: "المتجر",
    trackOrderBtn: "عرض الإيصال",
    promoLabel: "كود خصم",
    promoPlaceholder: "ORAN31",
    promoApply: "تطبيق",
    promoInvalid: "كود غير صالح",
    bundleBadge: "قطعتان فأكثر: خصم 400 دج",
    discountLine: "الخصم",
  },
  track: {
    eyebrow: "الإيصال",
    title: "طلبي",
    subtitle: "أدخل رقم هاتفك لمعرفة الحالة",
    codeLabel: "رقم الطلب (اختياري)",
    codePlaceholder: "HV-4821AB",
    phoneLabel: "رقم الهاتف",
    phonePlaceholder: "05 XX XX XX XX",
    submitBtn: "بحث",
    notFound: "لم نجد طلباً بهذا الرقم",
    trackingCodeLabel: "رقم التتبع ZR",
    statusTitles: {
      pending_confirmation: "بانتظار الاتصال",
      confirmed: "مؤكد - ZR Express",
      packed: "مؤكد - ZR Express",
      dispatched: "في الطريق - ZR Express",
      delivered: "تم التسليم",
      cancelled: "ملغى",
    },
  },
  atelier: {
    eyebrow: "وهران 31000",
    title: "الجودة والتوصيل",
    subtitle: "العناية بالقطن، المعاينة قبل الدفع والتبديل خلال 48 ساعة",
  },
  concierge: {
    title: "المقاس والتوصيل",
    subtitle: "اعرف مقاسك وسعر ولايتك",
    heightLabel: "الطول (سم)",
    weightLabel: "الوزن (كغ)",
    fitPreference: "القصة",
    fitBoxy: "بوكسي عادي",
    fitExtra: "واسع جداً",
    wilayaLabel: "الولاية",
    runBtn: "احسب",
    resultFit: "المقاس المقترح",
    resultDelivery: "سعر التوصيل",
    addRecommended: "اختر هذا المقاس",
  },
  footer: {
    manifesto: "هوديز 340 GSM من وهران. الدفع عند الاستلام لـ 69 ولاية",
    socialTitle: "التواصل",
    opsTitle: "الإعدادات",
    collectionsTitle: "المتجر",
    supportTitle: "المساعدة",
    dropAlertEyebrow: "قائمة الانتظار",
    dropAlertTitle: "تنبيه عند الإصدار القادم",
    dropAlertPlaceholder: "الهاتف أو البريد",
    dropAlertBtn: "انضمام",
    dropAlertDone: "تم التسجيل. سنبلغك قريباً",
    rights: "HOVEST™ الجزائر",
  },
};

export const DICTIONARIES: Record<Locale, Dictionary> = { en, fr, ar };
