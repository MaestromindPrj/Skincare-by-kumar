import type { Metadata } from "next";
import { CorporateGiftingClient } from "@/components/CorporateGiftingClient";

export const metadata: Metadata = {
  title: "Corporate Gifting & Bulk Orders",
  description:
    "Bespoke corporate gifts and bulk handcrafted skincare hampers for companies, employees, clients, and business associates. Custom company logo branding, Diwali & New Year festive boxes, and pan-India delivery.",
  keywords: [
    "corporate gifting India",
    "customised corporate soap gifts",
    "bulk skincare gift boxes",
    "Diwali corporate hampers",
    "New Year corporate gifts",
    "branded corporate gifting",
    "Skincare By Kumar corporate orders",
  ],
  openGraph: {
    title: "Corporate Gifting & Bulk Orders | Skincare By Kumar",
    description:
      "Handcrafted cold-processed soap gift boxes and customised corporate hampers with company logo branding for Diwali, New Year, onboarding, and business appreciation.",
    images: ["/corporate/corporate-gift-hero.jpg"],
  },
};

export default function CorporateGiftingPage() {
  return <CorporateGiftingClient />;
}
