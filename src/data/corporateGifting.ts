export const CORPORATE_WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP || "919952820016";

export const CORPORATE_EMAIL = "support@skincarebykumar.com";

export interface CorporatePillar {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  defaultFormat: string;
  defaultOccasion: string;
}

export interface CorporateGiftFormat {
  id: string;
  name: string;
  tag: string;
  idealFor: string;
  contents: string;
  customisation: string;
  moq: string;
  image: string;
}

export interface CorporateEnquiryPayload {
  companyName?: string;
  contactName?: string;
  phone?: string;
  email?: string;
  occasion?: string;
  quantityRange?: string;
  giftFormat?: string;
  brandingOptions?: string[];
  notes?: string;
}

export const CORPORATE_PILLARS: CorporatePillar[] = [
  {
    id: "bulk-orders",
    eyebrow: "01 · Bulk Business Orders",
    title: "Corporate Gifts & Bulk Orders",
    description:
      "Thoughtfully curated handcrafted soap boxes and botanical care hampers crafted for companies, employees, clients, and valued business associates.",
    highlights: [
      "Flexible bulk quantities & tiered pricing",
      "Employee onboarding & welcome kits",
      "Client & executive appreciation sets",
    ],
    image: "/corporate/corporate-hero-box.jpg",
    imageAlt:
      "Luxury matte-charcoal and ivory corporate gift box holding four handcrafted cold-processed soaps",
    defaultFormat: "Signature 4-Bar Artisanal Box",
    defaultOccasion: "Client & Business Associate Gifts",
  },
  {
    id: "custom-branding",
    eyebrow: "02 · Bespoke Presentation",
    title: "Customised Corporate Gifts",
    description:
      "Personalised gifting options tailored to your brand identity — featuring your company logo, custom printed sleeves, message cards, and signature ribbon finishes.",
    highlights: [
      "Company logo sleeves & foil stamping",
      "Personalised welcome & thank-you notes",
      "Curated soap assortments by preference",
    ],
    image: "/corporate/custom-branding-gift.jpg",
    imageAlt:
      "Customised corporate gift boxes with satin ribbons, gold-foil bordered sleeves, and wax-sealed artisanal soaps",
    defaultFormat: "Bespoke Branded Assortment",
    defaultOccasion: "Corporate Events & Conferences",
  },
  {
    id: "festive-occasion",
    eyebrow: "03 · Seasonal & Milestones",
    title: "Festive & Occasion Gifting",
    description:
      "Elevate celebrations with pure, cruelty-free skincare hampers designed for Diwali, New Year, employee appreciation milestones, corporate events, and special occasions.",
    highlights: [
      "Diwali & New Year luxury hampers",
      "Employee appreciation & milestone rewards",
      "Conferences, offsites & annual events",
    ],
    image: "/corporate/festive-hamper.jpg",
    imageAlt:
      "Tiered champagne-ivory festive corporate hamper featuring swirled handcrafted soaps and skincare bottles",
    defaultFormat: "Botanical Spa & Care Hamper",
    defaultOccasion: "Diwali & Festive Gifting",
  },
];

export const CORPORATE_FORMATS: CorporateGiftFormat[] = [
  {
    id: "duo-executive-box",
    name: "Executive Duo Gift Box",
    tag: "Popular for Events",
    idealFor: "Employee onboarding, conferences & client visits",
    contents:
      "2 Handcrafted Cold-Process Soaps (e.g., Sandalwood Golden Glow & Red Clay Brightening Bar)",
    customisation: "Custom paper belly-band or branded sleeve with greeting insert",
    moq: "25+ Boxes",
    image: "/corporate/custom-branding-gift.jpg",
  },
  {
    id: "signature-quartet-box",
    name: "Signature Quartet Gift Box",
    tag: "Most Requested",
    idealFor: "Diwali, New Year & leadership appreciation",
    contents:
      "4 Artisanal Handcrafted Soap Bars in a partitioned rigid magnetic box",
    customisation:
      "Company logo card, satin ribbon colour matching & custom outer wrap",
    moq: "20+ Boxes",
    image: "/corporate/corporate-hero-box.jpg",
  },
  {
    id: "festive-spa-hamper",
    name: "Festive Botanical Hamper",
    tag: "Luxury Tier",
    idealFor: "VIP clients, executive boards & festive celebrations",
    contents:
      "Assorted Handcrafted Soaps paired with curated Hair/Sun Care & natural wooden soap tray",
    customisation:
      "Two-tiered keepsake hamper with bespoke brand plaque & festive note",
    moq: "15+ Hampers",
    image: "/corporate/festive-hamper.jpg",
  },
  {
    id: "bespoke-assortment",
    name: "Tailored Corporate Assortment",
    tag: "100% Custom",
    idealFor: "Large enterprise rollouts & multi-location teams",
    contents:
      "Mix-and-match Skincare By Kumar soaps, Teotema Milano haircare, or Malibu SPF travel sets",
    customisation:
      "Dedicated packaging design, batch curation & pan-India multi-address dispatch",
    moq: "50+ Units",
    image: "/Three soaps-1.png",
  },
];

export const CORPORATE_OCCASIONS = [
  "Diwali & Festive Gifting",
  "New Year Gifting",
  "Employee Appreciation & Onboarding",
  "Client & Business Associate Gifts",
  "Corporate Events & Conferences",
  "Special Occasions & Milestones",
];

export const QUANTITY_RANGES = [
  "20 – 50 Gift Sets",
  "50 – 100 Gift Sets",
  "100 – 250 Gift Sets",
  "250 – 500 Gift Sets",
  "500+ Gift Sets",
];

export const BRANDING_OPTIONS = [
  "Company Logo on Box / Sleeve",
  "Personalised Greeting Card",
];

/**
 * Builds a pre-filled WhatsApp quotation link for corporate and bulk gifting enquiries.
 */
export function buildCorporateWhatsAppUrl(
  payload?: CorporateEnquiryPayload
): string {
  if (!payload || Object.values(payload).every((v) => !v || (Array.isArray(v) && v.length === 0))) {
    const defaultMessage =
      "Hello Skincare By Kumar,\n\n" +
      "We are interested in Corporate Gifting & Bulk Orders for our organisation.\n\n" +
      "Please share your corporate gifting catalogue, custom branding options, and bulk quotation details. Thank you!";

    return `https://api.whatsapp.com/send?phone=${CORPORATE_WHATSAPP_NUMBER}&text=${encodeURIComponent(defaultMessage)}`;
  }

  const lines: string[] = [
    "Hello Skincare By Kumar,",
    "",
    "I would like to request a Corporate Gifting & Bulk Order quotation:",
    "",
  ];

  if (payload.companyName) lines.push(`🏢 *Organisation:* ${payload.companyName}`);
  if (payload.contactName) lines.push(`👤 *Contact Person:* ${payload.contactName}`);
  if (payload.phone) lines.push(`📞 *Phone / WhatsApp:* ${payload.phone}`);
  if (payload.email) lines.push(`✉️ *Email:* ${payload.email}`);
  if (payload.occasion) lines.push(`🎉 *Occasion:* ${payload.occasion}`);
  if (payload.giftFormat) lines.push(`🎁 *Preferred Format:* ${payload.giftFormat}`);
  if (payload.quantityRange) lines.push(`📦 *Estimated Quantity:* ${payload.quantityRange}`);
  if (payload.brandingOptions && payload.brandingOptions.length > 0) {
    lines.push(`✨ *Customisation:* ${payload.brandingOptions.join(", ")}`);
  }
  if (payload.notes) {
    lines.push(`📝 *Requirements / Notes:* ${payload.notes}`);
  }

  lines.push("");
  lines.push("Please share pricing tiers, branding timelines, and sample availability. Thank you!");

  return `https://api.whatsapp.com/send?phone=${CORPORATE_WHATSAPP_NUMBER}&text=${encodeURIComponent(lines.join("\n"))}`;
}
