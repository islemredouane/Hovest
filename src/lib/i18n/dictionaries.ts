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
      "ZR EXPRESS 58 WILAYAS",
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
    eyebrow: "ORAN, ALGERIA • FW26/27 EDITION",
    headlineLine1: "WEAR YOUR",
    headlineLine2: "NARRATIVE.",
    subcopy:
      "Architectural streetwear designed in Oran. Heavyweight 340 GSM 100% combed cotton, structured boxy silhouettes, and ZR Express delivery across all of Algeria.",
    ctaPrimary: "Shop FW26/27",
    ctaSecondary: "All Collections",
    statFabric: "340 GSM Heavyweight Cotton",
    statCoverage: "58/69 Wilayas ZR Express",
    statPayment: "Cash on Delivery",
    communityProof: "@hovesst • Oran 31000",
    liveDropTag: "FW26/27 — LIVE NOW",
    instantOrderBtn: "Order Now (Cash on Delivery)",
    addBagBtn: "Add to Bag",
    fitHelperLink: "Calculate my size (cm / kg)",
    deliveryFrom: "ZR Express from 300 DZD • Zero online payment",
    moreColors: "Explore all 15 colorways",
  },
  drop: {
    sectionEyebrow: "LATEST RELEASES • LAST 2 MONTHS",
    sectionTitle: "FW26/27 SELECTION",
    sectionDesc:
      "This season's active pieces. Pick from 15 signature colorways, choose your size, and get quick confirmation by phone or WhatsApp.",
    activeBadge: "IN STOCK",
    archiveBadge: "ARCHIVE",
    selectColor: "Color",
    selectSize: "Size",
    addToBag: "Add to Bag",
    quickOrder: "Order Now",
    viewPiece: "View Piece",
    colorsAvailable: "colors available",
    sizeGuideBtn: "Size Guide",
  },
  craft: {
    eyebrow: "FABRIC & PACKAGING",
    title: "Studio Craftsmanship",
    card1Title: "340 GSM Heavyweight Fleece",
    card1Desc: "High-density 100% combed cotton engineered to hold its boxy structure wash after wash.",
    card2Title: "Woven Labels & Studio Details",
    card2Desc: "Custom interior woven neck label, official HOVEST™ hangtag, and durable high-density screen print.",
    card3Title: "Frosted Lilac Packaging",
    card3Desc: "Every order arrives sealed inside its signature HOVEST™ frosted lilac zip pouch.",
    card4Title: "Fast Human Confirmation",
    card4Desc: "Order with zero account needed: our Oran team calls or messages you on WhatsApp before dispatch.",
  },
  lookbook: {
    eyebrow: "VISUAL CULTURE • @HOVESST",
    title: "ORAN & STUDIO LOOKBOOK",
    subtitle: "From matte concrete studio floors to golden-hour street shoots in Oran.",
    pollEyebrow: "YOUR VOICE MATTERS",
    pollTitle: "VOTE FOR THE NEXT COLORWAY",
    pollSubtitle: "Just like our Instagram story polls, the community decides the next release shade.",
    votedLabel: "votes recorded",
  },
  pdp: {
    backToDrops: "Back to In-Stock Shop",
    tabSpecs: "Fabric & Fit",
    tabSizing: "Size Chart (cm)",
    tabDelivery: "ZR Express Rates",
    estimatorTitle: "Wilaya Shipping Estimator",
    domicile: "Home Delivery",
    stopdesk: "ZR Stopdesk",
    estTotal: "Estimated Total (COD)",
    sizeCol: "Size",
    chestCol: "Chest",
    lengthCol: "Length",
    shoulderCol: "Shoulders",
    heightCol: "Recommended Height",
  },
  bag: {
    title: "Your Bag",
    emptyTitle: "Your bag is empty",
    emptyDesc: "Choose an Urban Legacy or New Person hoodie to start your order.",
    subtotal: "Items subtotal",
    deliveryNote: "ZR Express shipping rate is calculated by wilaya at the next step.",
    proceedCheckout: "Proceed to COD Checkout",
    remove: "Remove",
    packagingNote: "Included: Frosted lilac HOVEST™ zip pouch + official hangtag",
  },
  checkout: {
    eyebrow: "EXPRESS ORDER • NO ACCOUNT NEEDED",
    title: "COMPLETE & CONFIRM",
    subtitle:
      "Pay in cash on delivery after inspecting your piece. Our team calls or WhatsApps you to confirm ZR Express dispatch.",
    fullName: "Full Name",
    fullNamePlaceholder: "e.g. Amine Benali",
    phone: "Phone / WhatsApp (For Confirmation)",
    phoneHint: "We will contact you on this number by phone or WhatsApp.",
    phoneError: "Enter a valid Algerian mobile number (05, 06, or 07 — 10 digits).",
    wilaya: "Wilaya (ZR Express)",
    selectWilaya: "Select your wilaya...",
    commune: "City / Street Address",
    communePlaceholder: "e.g. Bir El Djir, Oran",
    deliveryMode: "ZR Express Delivery Method",
    domicileLabel: "Home Delivery",
    stopdeskLabel: "ZR Express Pickup Office (Stopdesk)",
    stopdeskUnavailable: "Stopdesk pickup is unavailable in this wilaya — Home Delivery selected.",
    notes: "Delivery Note (Optional)",
    notesPlaceholder: "Preferred call hours, building landmark...",
    slideConfirm: "Slide to Confirm COD Order",
    slideRelease: "Release to Confirm",
    submitting: "Placing your order...",
    orderSummary: "Order Summary",
    subtotal: "Items",
    shipping: "ZR Express Shipping",
    totalCod: "Total Due on Delivery",
    codBadge: "Cash on Delivery • Zero online payment",
    confirmNotice: "Phone or WhatsApp confirmation required before shipping.",
    successTitle: "Order Confirmed",
    successDesc:
      "Thank you for choosing HOVEST™. Our Oran studio team will call or message you shortly to confirm dispatch.",
    orderRef: "Order Reference",
    whatsappBtn: "Send Reference on WhatsApp",
    continueShopping: "Back to Store",
    trackOrderBtn: "View My Receipt",
    promoLabel: "Promo / Creator Code",
    promoPlaceholder: "e.g. ORAN31 or HOVEST10",
    promoApply: "Apply",
    promoInvalid: "Invalid or inactive code.",
    bundleBadge: "Bundle Deal (2+ items): -400 DZD applied",
    discountLine: "Discount",
  },
  track: {
    eyebrow: "HOVEST™ ORAN • ORDER RECEIPT",
    title: "My Order",
    subtitle:
      "Enter your phone number to retrieve your official receipt, ordered pieces, and confirmation status.",
    codeLabel: "Order Reference (Optional)",
    codePlaceholder: "e.g. HV-4821AB",
    phoneLabel: "Your Phone Number",
    phonePlaceholder: "05 XX XX XX XX",
    submitBtn: "View My Receipt",
    notFound: "No order found for this number (double-check the 05/06/07 number used at checkout).",
    trackingCodeLabel: "ZR Express Waybill #",
    statusTitles: {
      pending_confirmation: "Awaiting confirmation call",
      confirmed: "Confirmed • Handed over to ZR Express",
      packed: "Confirmed • Handed over to ZR Express",
      dispatched: "Confirmed • In transit with ZR Express",
      delivered: "Confirmed • Delivered",
      cancelled: "Order Cancelled",
    },
  },
  atelier: {
    eyebrow: "ORAN 31000 • STUDIO STANDARDS",
    title: "Quality, Care & Delivery",
    subtitle:
      "Everything about our 340 GSM combed cotton, boxy fit care instructions, and Cash on Delivery inspection guarantees across Algeria.",
  },
  concierge: {
    title: "Size & Delivery Guide",
    subtitle: "340 GSM boxy fit & ZR Express rates for your wilaya.",
    heightLabel: "Your height (cm)",
    weightLabel: "Your weight (kg)",
    fitPreference: "Preferred drape",
    fitBoxy: "True Boxy (Standard HOVEST)",
    fitExtra: "Extra Oversized",
    wilayaLabel: "Delivery wilaya",
    runBtn: "Calculate Size & Rate",
    resultFit: "Recommended Size",
    resultDelivery: "ZR Express Rates",
    addRecommended: "Select This Size",
  },
  footer: {
    manifesto: "Founded in Oran (31000). Architectural 340 GSM heavyweight cotton garments built to last.",
    socialTitle: "Official Channels",
    opsTitle: "Language & Theme",
    collectionsTitle: "Collections",
    supportTitle: "Customer Care",
    dropAlertEyebrow: "PRIORITY ACCESS • NEXT RELEASE",
    dropAlertTitle: "Join the private Oran & 58-Wilaya waitlist",
    dropAlertPlaceholder: "Your WhatsApp (05/06/07) or email...",
    dropAlertBtn: "Join",
    dropAlertDone: "You're in — you'll be notified before public launch.",
    rights: "HOVEST™ Algeria — All rights reserved.",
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
      "ZR EXPRESS 58 WILAYAS",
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
    eyebrow: "ORAN, ALGÉRIE • ÉDITION FW26/27",
    headlineLine1: "WEAR YOUR",
    headlineLine2: "NARRATIVE.",
    subcopy:
      "Mode urbaine architecturale conçue à Oran. Molleton lourd 340 GSM 100 % coton peigné, coupes boxy structurées et livraison ZR Express partout en Algérie.",
    ctaPrimary: "Voir la Collection FW26/27",
    ctaSecondary: "Toutes les Collections",
    statFabric: "340 GSM Coton Lourd",
    statCoverage: "58/69 Wilayas ZR Express",
    statPayment: "Paiement à la Livraison",
    communityProof: "@hovesst • Oran 31000",
    liveDropTag: "FW26/27 — EN STOCK",
    instantOrderBtn: "Commander (Paiement à la livraison)",
    addBagBtn: "Ajouter au Panier",
    fitHelperLink: "Calculer ma taille (cm / kg)",
    deliveryFrom: "ZR Express dès 300 DA • Zéro paiement en ligne",
    moreColors: "Voir les 15 coloris",
  },
  drop: {
    sectionEyebrow: "NOUVEAUTÉS • 2 DERNIERS MOIS",
    sectionTitle: "SÉLECTION FW26/27",
    sectionDesc:
      "Les pièces disponibles de la saison. Choisissez votre coloris parmi 15 teintes, sélectionnez votre taille et recevez une confirmation rapide par téléphone ou WhatsApp.",
    activeBadge: "EN STOCK",
    archiveBadge: "ARCHIVE",
    selectColor: "Coloris",
    selectSize: "Taille",
    addToBag: "Ajouter au Panier",
    quickOrder: "Commander Maintenant",
    viewPiece: "Détails de la Pièce",
    colorsAvailable: "coloris disponibles",
    sizeGuideBtn: "Guide des Tailles",
  },
  craft: {
    eyebrow: "MATIÈRE & EMBALLAGE",
    title: "Qualité d'Atelier",
    card1Title: "Molleton Lourd 340 GSM",
    card1Desc: "100 % coton peigné haute densité qui garde sa structure boxy au fil des lavages.",
    card2Title: "Étiquettes & Finitions Atelier",
    card2Desc: "Griffe tissée intérieure, étiquette HOVEST™ officielle et sérigraphie haute tenue.",
    card3Title: "Pochette Lilas Givrée",
    card3Desc: "Chaque commande est scellée dans sa pochette zippée translucide HOVEST™.",
    card4Title: "Confirmation Humaine Rapide",
    card4Desc: "Commandez sans compte : nous vous appelons ou écrivons sur WhatsApp avant l'expédition.",
  },
  lookbook: {
    eyebrow: "CULTURE VISUELLE • @HOVESST",
    title: "LOOKBOOK ORAN & STUDIO",
    subtitle: "Des dalles de béton gris mat aux séances photo en ville à Oran.",
    pollEyebrow: "VOTRE AVIS COMPTE",
    pollTitle: "VOTEZ POUR LE PROCHAIN COLORIS",
    pollSubtitle: "Comme dans nos stories Instagram, la communauté choisit la prochaine teinte.",
    votedLabel: "votes enregistrés",
  },
  pdp: {
    backToDrops: "Retour à la Boutique",
    tabSpecs: "Matière & Coupe",
    tabSizing: "Guide Tailles (cm)",
    tabDelivery: "Livraison ZR Express",
    estimatorTitle: "Simulateur Livraison Wilaya",
    domicile: "À Domicile",
    stopdesk: "Bureau ZR (Stopdesk)",
    estTotal: "Total Estimé",
    sizeCol: "Taille",
    chestCol: "Poitrine",
    lengthCol: "Longueur",
    shoulderCol: "Épaules",
    heightCol: "Taille recommandée",
  },
  bag: {
    title: "Votre Panier",
    emptyTitle: "Votre panier est vide",
    emptyDesc: "Sélectionnez un sweat Urban Legacy ou New Person pour démarrer votre commande.",
    subtotal: "Sous-total pièces",
    deliveryNote: "Frais ZR Express calculés selon votre wilaya à l'étape suivante.",
    proceedCheckout: "Finaliser la Commande",
    remove: "Retirer",
    packagingNote: "Inclus : Pochette zippée lilas HOVEST™ + étiquette officielle",
  },
  checkout: {
    eyebrow: "COMMANDE RAPIDE • SANS COMPTE",
    title: "FINALISER & CONFIRMER",
    subtitle:
      "Paiement en espèces à la livraison après vérification. Notre équipe vous contacte par téléphone ou WhatsApp pour valider l'envoi ZR Express.",
    fullName: "Nom & Prénom",
    fullNamePlaceholder: "Ex : Amine Benali",
    phone: "Téléphone / WhatsApp (Confirmation)",
    phoneHint: "Vous serez contacté sur ce numéro par appel ou WhatsApp.",
    phoneError: "Entrez un numéro algérien valide (05, 06 ou 07 — 10 chiffres).",
    wilaya: "Wilaya (ZR Express)",
    selectWilaya: "Choisissez votre wilaya...",
    commune: "Commune / Adresse",
    communePlaceholder: "Ex : Bir El Djir, Oran",
    deliveryMode: "Mode de Réception ZR Express",
    domicileLabel: "Livraison à Domicile",
    stopdeskLabel: "Bureau ZR Express (Stopdesk)",
    stopdeskUnavailable: "Bureau Stopdesk indisponible sur cette wilaya — Livraison à domicile sélectionnée.",
    notes: "Note (Optionnel)",
    notesPlaceholder: "Préférence d'appel, horaire, précision d'adresse...",
    slideConfirm: "Glisser pour Valider la Commande",
    slideRelease: "Relâcher pour Confirmer",
    submitting: "Enregistrement en cours...",
    orderSummary: "Récapitulatif",
    subtotal: "Articles",
    shipping: "Livraison ZR Express",
    totalCod: "Total à Payer à la Livraison",
    codBadge: "Paiement à la livraison • Zéro paiement en ligne",
    confirmNotice: "Confirmation obligatoire par appel ou WhatsApp avant expédition.",
    successTitle: "Commande Enregistrée",
    successDesc:
      "Merci pour votre confiance. Notre équipe HOVEST™ vous contactera très rapidement par téléphone ou WhatsApp pour confirmer votre colis.",
    orderRef: "Référence Commande",
    whatsappBtn: "Envoyer ma Référence sur WhatsApp",
    continueShopping: "Retour à la Boutique",
    trackOrderBtn: "Voir mon Reçu",
    promoLabel: "Code Promo / Créateur",
    promoPlaceholder: "Ex : ORAN31 ou HOVEST10",
    promoApply: "Appliquer",
    promoInvalid: "Code invalide ou inactif.",
    bundleBadge: "Offre Duo (2+ pièces) : -400 DA appliqués",
    discountLine: "Réduction",
  },
  track: {
    eyebrow: "HOVEST™ ORAN • REÇU DE COMMANDE",
    title: "Ma Commande",
    subtitle:
      "Entrez votre numéro de téléphone pour retrouver votre reçu, vos articles et vérifier si l'appel de confirmation a été validé.",
    codeLabel: "Référence (Optionnel)",
    codePlaceholder: "Ex : HV-4821AB",
    phoneLabel: "Votre Téléphone",
    phonePlaceholder: "05 XX XX XX XX",
    submitBtn: "Voir mon reçu",
    notFound: "Aucune commande trouvée pour ce numéro (vérifiez le 05/06/07 utilisé).",
    trackingCodeLabel: "N° Bordereau ZR Express",
    statusTitles: {
      pending_confirmation: "En attente d'appel de confirmation",
      confirmed: "Confirmée • Prise en charge par ZR Express",
      packed: "Confirmée • Prise en charge par ZR Express",
      dispatched: "Confirmée • Transmise à ZR Express",
      delivered: "Confirmée • Livrée",
      cancelled: "Commande Annulée",
    },
  },
  atelier: {
    eyebrow: "ORAN 31000 • SAVOIR-FAIRE",
    title: "Qualité, Entretien & Livraison",
    subtitle:
      "Tout savoir sur le molleton 340 GSM, l'entretien de nos coupes boxy et les garanties du paiement à la livraison en Algérie.",
  },
  concierge: {
    title: "Guide Coupe & Tarifs",
    subtitle: "Coupe boxy 340 GSM et tarifs ZR Express.",
    heightLabel: "Votre taille (cm)",
    weightLabel: "Votre poids (kg)",
    fitPreference: "Rendu souhaité",
    fitBoxy: "Boxy Fidèle (Standard HOVEST)",
    fitExtra: "Très Ample",
    wilayaLabel: "Wilaya de livraison",
    runBtn: "Analyser ma Taille & Tarif",
    resultFit: "Taille Recommandée",
    resultDelivery: "Tarifs ZR Express",
    addRecommended: "Choisir cette Taille",
  },
  footer: {
    manifesto: "Fondé à Oran (31000). Pièces architecturales en coton lourd 340 GSM pensées pour durer.",
    socialTitle: "Réseaux Officiels",
    opsTitle: "Langue & Thème",
    collectionsTitle: "Collections",
    supportTitle: "Service Client",
    dropAlertEyebrow: "ACCÈS PRIORITAIRE • PROCHAINE SORTIE",
    dropAlertTitle: "Rejoignez la liste privée Oran & 58 Wilayas",
    dropAlertPlaceholder: "Votre WhatsApp (05/06/07) ou e-mail...",
    dropAlertBtn: "Rejoindre",
    dropAlertDone: "Inscrit — vous serez averti avant l'ouverture publique.",
    rights: "HOVEST™ Algérie — Tous droits réservés.",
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
      "توصيل ZR EXPRESS لـ 58 ولاية",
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
    eyebrow: "وهران، الجزائر • إصدار FW26/27",
    headlineLine1: "WEAR YOUR",
    headlineLine2: "NARRATIVE.",
    subcopy:
      "ستريت وير معماري مصمم في وهران. قطن فاخر بوزن 340 GSM، قصات بوكسي متماسكة وتوصيل سريع عبر ZR Express إلى كل ولايات الجزائر.",
    ctaPrimary: "تصفح تشكيلة FW26/27",
    ctaSecondary: "كل المجموعات",
    statFabric: "قطن ثقيل 340 GSM",
    statCoverage: "توصيل ZR Express لجميع الولايات",
    statPayment: "الدفع نقداً عند الاستلام",
    communityProof: "@hovesst • وهران 31000",
    liveDropTag: "FW26/27 — متوفر الآن",
    instantOrderBtn: "إتمام الطلب (الدفع عند الاستلام)",
    addBagBtn: "أضف إلى الحقيبة",
    fitHelperLink: "احسب مقاسك المناسب",
    deliveryFrom: "توصيل ZR Express ابتداءً من 300 دج • بدون دفع مسبق",
    moreColors: "تصفح 15 لوناً",
  },
  drop: {
    sectionEyebrow: "أحدث الإصدارات • آخر شهرين",
    sectionTitle: "تشكيلة FW26/27",
    sectionDesc:
      "القطع المتوفرة حالياً. اختر لونك من بين 15 لوناً، حدد مقاسك وسنتصل بك عبر الهاتف أو واتساب لتأكيد الطلب قبل الشحن.",
    activeBadge: "متوفر",
    archiveBadge: "الأرشيف",
    selectColor: "اللون",
    selectSize: "المقاس",
    addToBag: "أضف إلى الحقيبة",
    quickOrder: "اطلب الآن",
    viewPiece: "تفاصيل القطعة",
    colorsAvailable: "ألوان متوفرة",
    sizeGuideBtn: "دليل المقاسات",
  },
  craft: {
    eyebrow: "الخامة والتغليف",
    title: "جودة الأتيليه",
    card1Title: "قطن ثقيل 340 GSM",
    card1Desc: "قطن ممشط 100% بكثافة عالية يحافظ على قصة البوكسي المتماسكة بعد الغسيل.",
    card2Title: "تفاصيل الأتيليه الرسمية",
    card2Desc: "ليبل منسوج داخلي، بطاقة HOVEST™ الرسمية وطباعة عالية الثبات.",
    card3Title: "تغليف ليليكي شفاف",
    card3Desc: "كل طلب يُجهز داخل كيس HOVEST™ الليليكي المحكم الإغلاق.",
    card4Title: "تأكيد سريع عبر الهاتف أو واتساب",
    card4Desc: "اطلب بدون تسجيل حساب: يتصل بك فريقنا أو يراسلك على واتساب لتأكيد الشحن.",
  },
  lookbook: {
    eyebrow: "الهوية البصرية • @HOVESST",
    title: "استوديو وإطلالات وهران",
    subtitle: "من تصوير الأسطح الإسمنتية في الاستوديو إلى شوارع وهران.",
    pollEyebrow: "رأيك يصنع الفرق",
    pollTitle: "صوّت للون القادم",
    pollSubtitle: "كما في ستوري إنستغرام، الجمهور يشارك في اختيار الإصدار القادم.",
    votedLabel: "صوت مسجل",
  },
  pdp: {
    backToDrops: "العودة للمتوفر",
    tabSpecs: "الخامة والتفصيل",
    tabSizing: "جدول المقاسات (سم)",
    tabDelivery: "أسعار ZR Express",
    estimatorTitle: "حاسبة التوصيل حسب الولاية",
    domicile: "توصيل للمنزل",
    stopdesk: "مكتب ZR Express",
    estTotal: "المجموع التقديري",
    sizeCol: "المقاس",
    chestCol: "العرض",
    lengthCol: "الطول",
    shoulderCol: "الأكتاف",
    heightCol: "الطول المناسب",
  },
  bag: {
    title: "حقيبة الطلب",
    emptyTitle: "حقيبتك فارغة حالياً",
    emptyDesc: "اختر هودي Urban Legacy أو New Person لبدء طلبك.",
    subtotal: "مجموع القطع",
    deliveryNote: "يتم احتساب رسوم التوصيل حسب ولايتك في الخطوة التالية.",
    proceedCheckout: "تأكيد الطلب (الدفع عند الاستلام)",
    remove: "حذف",
    packagingNote: "يشمل: التغليف الليليكي الفاخر + بطاقة HOVEST™",
  },
  checkout: {
    eyebrow: "طلب سريع • بدون تسجيل حساب",
    title: "تأكيد الطلب",
    subtitle:
      "الدفع نقداً عند الاستلام بعد المعاينة. سيتصل بك فريقنا عبر الهاتف أو واتساب لتأكيد الطرد وإرساله عبر ZR Express.",
    fullName: "الاسم واللقب",
    fullNamePlaceholder: "مثال: أمين بن علي",
    phone: "رقم الهاتف / واتساب للتأكيد",
    phoneHint: "سيتم التواصل معك عبر الاتصال أو واتساب على هذا الرقم.",
    phoneError: "أدخل رقم هاتف جزائري صحيح (05 أو 06 أو 07 — 10 أرقام).",
    wilaya: "الولاية (ZR Express)",
    selectWilaya: "اختر ولايتك...",
    commune: "البلدية / العنوان",
    communePlaceholder: "مثال: بئر الجير، وهران",
    deliveryMode: "طريقة الاستلام ZR Express",
    domicileLabel: "توصيل إلى المنزل",
    stopdeskLabel: "استلام من المكتب (Stopdesk)",
    stopdeskUnavailable: "خدمة المكتب غير متوفرة لهذه الولاية — تم اختيار التوصيل للمنزل.",
    notes: "ملاحظة (اختياري)",
    notesPlaceholder: "الوقت المفضل للاتصال أو توضيح العنوان...",
    slideConfirm: "اسحب لتأكيد الطلب (الدفع عند الاستلام)",
    slideRelease: "أفلت للتأكيد",
    submitting: "جاري تسجيل الطلب...",
    orderSummary: "ملخص الطلب",
    subtotal: "المنتجات",
    shipping: "توصيل ZR Express",
    totalCod: "المبلغ الإجمالي عند الاستلام",
    codBadge: "الدفع عند الاستلام • بدون دفع إلكتروني",
    confirmNotice: "تأكيد الطلب عبر الهاتف أو واتساب ضروري قبل الشحن.",
    successTitle: "تم تسجيل طلبك بنجاح",
    successDesc:
      "شكراً لثقتك بـ HOVEST™. سيتواصل معك فريقنا قريباً عبر الهاتف أو واتساب لتأكيد التوصيل.",
    orderRef: "رقم الطلب",
    whatsappBtn: "إرسال رقم الطلب عبر واتساب",
    continueShopping: "العودة للمتجر",
    trackOrderBtn: "عرض إيصال الطلب",
    promoLabel: "كود خصم (اختياري)",
    promoPlaceholder: "مثال: ORAN31 أو HOVEST10",
    promoApply: "تطبيق",
    promoInvalid: "الكود غير صالح أو منتهي.",
    bundleBadge: "عرض الباك (قطعتان فأكثر): خصم 400 دج مطبّق تلقائياً",
    discountLine: "التخفيض",
  },
  track: {
    eyebrow: "HOVEST™ وهران • إيصال الطلب",
    title: "طلبي",
    subtitle: "أدخل رقم هاتفك لعرض تفاصيل طلبك، القطع وحالة التأكيد.",
    codeLabel: "رقم الطلب (اختياري)",
    codePlaceholder: "مثال: HV-4821AB",
    phoneLabel: "رقم الهاتف",
    phonePlaceholder: "05 XX XX XX XX",
    submitBtn: "عرض طلبي",
    notFound: "لم يتم العثور على طلب لهذا الرقم — تأكد من رقم الهاتف المستعمل عند الطلب.",
    trackingCodeLabel: "رقم التتبع ZR Express",
    statusTitles: {
      pending_confirmation: "بانتظار مكالمة التأكيد",
      confirmed: "تم تأكيد الطلب • التوصيل عبر ZR Express",
      packed: "تم تأكيد الطلب • التوصيل عبر ZR Express",
      dispatched: "مؤكد • تم تسليمه لـ ZR Express",
      delivered: "مؤكد • تم التسليم",
      cancelled: "تم إلغاء الطلب",
    },
  },
  atelier: {
    eyebrow: "وهران 31000 • الحرفية والجودة",
    title: "الأتيليه، العناية بالقطن والتوصيل",
    subtitle: "تفاصيل قطن 340 GSM، نصائح الغسيل للحفاظ على التصميم، وضمان المعاينة قبل الدفع في كل الولايات.",
  },
  concierge: {
    title: "دليل المقاس والتوصيل",
    subtitle: "تفصيل 340 GSM البوكسي وتعريفة ZR Express لولايتك.",
    heightLabel: "طولك (سم)",
    weightLabel: "وزنك (كغ)",
    fitPreference: "الستايل المفضل",
    fitBoxy: "بوكسي متوازن (المقاس القياسي)",
    fitExtra: "أوفرسايزد واسع جداً",
    wilayaLabel: "ولاية التوصيل",
    runBtn: "احسب المقاس والسعر",
    resultFit: "المقاس المقترح",
    resultDelivery: "تعريفة ZR Express",
    addRecommended: "اعتمد هذا المقاس",
  },
  footer: {
    manifesto: "تأسست في وهران (31000). قطع معمارية بقطن ثقيل 340 GSM صُممت لتعبر عن قصتك.",
    socialTitle: "الحسابات الرسمية",
    opsTitle: "اللغة والمظهر",
    collectionsTitle: "المجموعات",
    supportTitle: "خدمة الزبائن",
    dropAlertEyebrow: "أولوية الوصول • الإصدار القادم",
    dropAlertTitle: "انضم إلى القائمة الخاصة لإصدارات HOVEST™",
    dropAlertPlaceholder: "رقم واتساب (05/06/07) أو البريد الإلكتروني...",
    dropAlertBtn: "انضمام",
    dropAlertDone: "تم التسجيل — ستصلك رسالة قبل الإطلاق الرسمي.",
    rights: "HOVEST™ الجزائر — جميع الحقوق محفوظة.",
  },
};

export const DICTIONARIES: Record<Locale, Dictionary> = { en, fr, ar };
