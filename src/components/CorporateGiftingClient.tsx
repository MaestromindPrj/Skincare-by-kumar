"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  Send,
  Sparkles,
} from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ProductCard } from "@/components/ProductCard";
import { CorporateAutoplayVideo } from "@/components/CorporateAutoplayVideo";
import { PRODUCTS, Product } from "@/data/products";
import {
  BRANDING_OPTIONS,
  buildCorporateWhatsAppUrl,
  CORPORATE_EMAIL,
  CORPORATE_FORMATS,
  CORPORATE_OCCASIONS,
  QUANTITY_RANGES,
} from "@/data/corporateGifting";

const CORPORATE_CURATED_IDS = [
  "zaap-men-special-soap",
  "kid-soap-extra-luxurious",
  "caffe-latte-creamy-exfoliating-spa",
  "chandaan-gold-face-soap",
];

function CorporateSearchParamsSync({
  onParamsMatched,
}: {
  onParamsMatched: (occasion?: string, format?: string) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const occasionParam = searchParams.get("occasion");
    const formatParam = searchParams.get("format");

    let matchedOccasion: string | undefined;
    let matchedFormat: string | undefined;

    if (occasionParam) {
      matchedOccasion = CORPORATE_OCCASIONS.find(
        (item) => item.toLowerCase() === occasionParam.toLowerCase()
      );
    }

    if (formatParam) {
      matchedFormat = CORPORATE_FORMATS.find(
        (item) =>
          item.name.toLowerCase().includes(formatParam.toLowerCase()) ||
          formatParam.toLowerCase().includes(item.name.toLowerCase())
      )?.name;
    }

    if (matchedOccasion || matchedFormat) {
      onParamsMatched(matchedOccasion, matchedFormat);
    }
  }, [searchParams, onParamsMatched]);

  return null;
}

export const CorporateGiftingClient: React.FC = () => {
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [occasion, setOccasion] = useState(CORPORATE_OCCASIONS[0]);
  const [giftFormat, setGiftFormat] = useState(CORPORATE_FORMATS[1].name);
  const [quantityRange, setQuantityRange] = useState(QUANTITY_RANGES[1]);
  const [brandingOptions, setBrandingOptions] = useState<string[]>([
    "Company Logo on Box / Sleeve",
  ]);
  const [notes, setNotes] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitted" | "error">("idle");
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleParamsMatched = React.useCallback(
    (matchedOccasion?: string, matchedFormat?: string) => {
      if (matchedOccasion) setOccasion(matchedOccasion);
      if (matchedFormat) setGiftFormat(matchedFormat);
    },
    []
  );

  const toggleBrandingOption = (option: string) => {
    setBrandingOptions((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  const scrollToEnquiry = (selectedOccasion?: string, selectedFormat?: string) => {
    if (selectedOccasion) setOccasion(selectedOccasion);
    if (selectedFormat) setGiftFormat(selectedFormat);
    setSubmitStatus("idle");
    setValidationError(null);

    const el = document.getElementById("corporate-enquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const currentPayload = {
    companyName: companyName.trim() || undefined,
    contactName: contactName.trim() || undefined,
    phone: phone.trim() || undefined,
    email: email.trim() || undefined,
    occasion,
    giftFormat,
    quantityRange,
    brandingOptions,
    notes: notes.trim() || undefined,
  };

  const whatsAppQuoteUrl = buildCorporateWhatsAppUrl(currentPayload);

  const postEnquiryToApi = async () => {
    const res = await fetch("/api/enquire", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        enquiryType: "corporate",
        ...currentPayload,
      }),
    });
    if (!res.ok) {
      throw new Error("Failed to submit corporate enquiry");
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!companyName.trim() && !contactName.trim()) {
      setValidationError(
        "Please enter your company or contact name so we can address your quotation."
      );
      return;
    }

    if (!phone.trim() && !email.trim()) {
      setValidationError(
        "Please provide a phone/WhatsApp number or work email for us to send your quotation."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      await postEnquiryToApi();
      setSubmitStatus("submitted");
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppDirectClick = () => {
    postEnquiryToApi().catch(() => {});
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#0F0F0F] animate-fade-in">
      <Suspense fallback={null}>
        <CorporateSearchParamsSync onParamsMatched={handleParamsMatched} />
      </Suspense>
      {/* HERO SECTION */}
      <section className="relative bg-white pt-8 pb-14 sm:pt-12 sm:pb-18 lg:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 flex flex-col gap-5 items-start text-left animate-hero-slide-up">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8F5] border border-[rgba(15,15,15,0.08)] text-xs font-semibold uppercase tracking-widest text-[#CB8C00]">
                <Building2 className="w-3.5 h-3.5" />
                <span>Corporate Gifting &amp; Bulk Orders</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-[#0F0F0F] leading-[1.12]">
                Thoughtful Handcrafted Gifts{" "}
                <span className="italic font-normal text-[#444444]">
                  for Organisations.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#444444] leading-relaxed max-w-xl">
                Skincare By Kumar undertakes bulk and customised corporate
                gifting orders for companies, businesses, and institutions —
                crafted for employees, valued clients, and business associates.
              </p>

              {/* Key Bullet Strip */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-[#222222] pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#CB8C00]" />
                  Bulk &amp; Custom Orders Accepted
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#CB8C00]" />
                  Company Logo Branding
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#CB8C00]" />
                  Pan-India Dispatch
                </span>
              </div>

              {/* Hero CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2 w-full sm:w-auto">
                <a
                  href={buildCorporateWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  onClick={handleWhatsAppDirectClick}
                  className="bg-[#020101] hover:bg-[#25D366] active:bg-[#20b858] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider min-h-[48px] px-7 py-3.5 rounded-md transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => scrollToEnquiry()}
                  className="bg-white border border-gray-300 text-[#181818] hover:bg-[#181818] hover:text-white text-xs sm:text-sm font-semibold uppercase tracking-wider min-h-[48px] px-7 py-3.5 rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request Custom Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Visual Showcase */}
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[10/9] rounded-2xl overflow-hidden shadow-xl border border-[rgba(15,15,15,0.08)] bg-[#FAF8F5]">
                <Image
                  src="/corporate/corporate-gift-hero.jpg"
                  alt="Corporate leader presenting an open Skincare By Kumar luxury gift box containing three handcrafted soaps"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS & CAPABILITIES RIBBON */}
      <section className="py-5 bg-[#FAF8F5] border-y border-[rgba(15,15,15,0.06)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center divide-x divide-transparent sm:divide-[rgba(15,15,15,0.08)]">
            <div className="py-2 px-3 flex flex-col items-center">
              <span className="font-serif text-lg sm:text-xl font-bold text-[#0F0F0F]">
                Bulk Orders
              </span>
              <span className="text-[11px] sm:text-xs text-[#6B6B6B] uppercase tracking-wider font-semibold mt-0.5">
                Teams, Clients &amp; Associates
              </span>
            </div>
            <div className="py-2 px-3 flex flex-col items-center">
              <span className="font-serif text-lg sm:text-xl font-bold text-[#0F0F0F]">
                Logo Branding
              </span>
              <span className="text-[11px] sm:text-xs text-[#6B6B6B] uppercase tracking-wider font-semibold mt-0.5">
                Custom Sleeves &amp; Note Cards
              </span>
            </div>
            <div className="py-2 px-3 flex flex-col items-center">
              <span className="font-serif text-lg sm:text-xl font-bold text-[#0F0F0F]">
                Festive &amp; Events
              </span>
              <span className="text-[11px] sm:text-xs text-[#6B6B6B] uppercase tracking-wider font-semibold mt-0.5">
                Diwali, New Year &amp; Milestones
              </span>
            </div>
            <div className="py-2 px-3 flex flex-col items-center">
              <span className="font-serif text-lg sm:text-xl font-bold text-[#0F0F0F]">
                10+ Years Trust
              </span>
              <span className="text-[11px] sm:text-xs text-[#6B6B6B] uppercase tracking-wider font-semibold mt-0.5">
                Handcrafted &amp; Quality Assured
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* A PERSONAL NOTE (VIDEO SHOWCASE) */}
      <section className="py-20 bg-white border-b border-[rgba(15,15,15,0.06)]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="text-xs uppercase tracking-widest text-[#CB8C00] font-semibold block mb-1.5">
              A Personal Note
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F0F0F]">
              The Thought Behind Every Gift
            </h2>
            <p className="text-sm sm:text-base text-[#555555] mt-3 leading-relaxed">
              Hear from the person behind Skincare By Kumar about thoughtful corporate gifting.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-3xl mx-auto">
            <CorporateAutoplayVideo
              src="/videos/skincarebykumar-brand-video.mp4"
              ariaLabel="Skincare By Kumar Brand and Corporate Gifting Video"
            />
            <CorporateAutoplayVideo
              src="/videos/calendula-craft-video.mp4"
              ariaLabel="Skincare By Kumar Craftsmanship Video"
            />
          </div>
        </ScrollReveal>
      </section>

      {/* GIFTING FOR EVERY CORPORATE OCCASION */}
      <section className="py-20 bg-[#FAF8F5] border-b border-[rgba(15,15,15,0.06)]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <span className="text-xs uppercase tracking-widest text-[#CB8C00] font-semibold block mb-1.5">
              Tailored Presentations
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F0F0F]">
              Crafted for Business &amp; Festive Moments
            </h2>
            <p className="text-sm sm:text-base text-[#555555] mt-3 leading-relaxed">
              From formal client meetings and employee onboarding to vibrant festive celebrations, our gift boxes adapt effortlessly to every occasion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Executive & Client Gifting */}
            <div className="group bg-white rounded-2xl border border-[rgba(15,15,15,0.08)] overflow-hidden flex flex-col justify-between hover-lift">
              <div>
                <div className="relative aspect-[10/9] overflow-hidden bg-[#FAF8F5]">
                  <Image
                    src="/corporate/corporate-executive-gift.jpg"
                    alt="Executive presenting a sleek navy and gold Skincare By Kumar corporate gift box in an office"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-7 flex flex-col gap-2.5">
                  <span className="text-[11px] uppercase tracking-widest text-[#CB8C00] font-bold">
                    Corporate &amp; Client Relations
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F0F0F]">
                    Executive &amp; Business Associate Gifting
                  </h3>
                  <p className="text-sm text-[#555555] leading-relaxed">
                    Polished, understated gift boxes tailored for client appreciation, onboarding kits, conferences, and leadership milestones — customisable with your company branding and note card.
                  </p>
                </div>
              </div>
              <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    scrollToEnquiry("Client & Business Associate Gifts")
                  }
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F0F0F] hover:text-[#CB8C00] transition-colors cursor-pointer"
                >
                  <span>Request Corporate Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Festive & Occasion Gifting */}
            <div className="group bg-white rounded-2xl border border-[rgba(15,15,15,0.08)] overflow-hidden flex flex-col justify-between hover-lift">
              <div>
                <div className="relative aspect-[10/9] overflow-hidden bg-[#FAF8F5]">
                  <Image
                    src="/corporate/corporate-festive-gift.jpg"
                    alt="Business leader presenting a festive navy and gold embroidered corporate gift box for celebrations"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-7 flex flex-col gap-2.5">
                  <span className="text-[11px] uppercase tracking-widest text-[#CB8C00] font-bold">
                    Festive &amp; Seasonal Hampers
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F0F0F]">
                    Diwali, New Year &amp; Celebrations
                  </h3>
                  <p className="text-sm text-[#555555] leading-relaxed">
                    Celebrate festive milestones with curated botanical hampers designed for employees, partners, and teams — blending traditional Indian warmth with pure handcrafted skincare.
                  </p>
                </div>
              </div>
              <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToEnquiry("Diwali & Festive Gifting")}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F0F0F] hover:text-[#CB8C00] transition-colors cursor-pointer"
                >
                  <span>Enquire for Festive Orders</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* PRODUCTS FOR CORPORATE GIFTING */}
      <section className="py-20 bg-white border-b border-[rgba(15,15,15,0.06)]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#CB8C00] font-semibold block">
                Curated for Corporate Gifting
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F0F0F] mt-1">
                Products for Corporate Gifting
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-semibold uppercase tracking-wider text-[#0F0F0F] hover:text-[#CB8C00] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Browse Individual Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORPORATE_CURATED_IDS.map((id) => PRODUCTS.find((p) => p.id === id))
              .filter((p): p is Product => Boolean(p))
              .map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  hidePriceAndWeight
                />
              ))}
          </div>
        </ScrollReveal>
      </section>

      {/* HOW BULK ORDERING WORKS */}
      <section className="py-20 bg-[#F9F8F6] border-b border-[rgba(15,15,15,0.06)]">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-widest text-[#CB8C00] font-semibold block mb-1.5">
              Seamless Process
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#111111]">
              From Brief to Delivered Gift Boxes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-300/70">
            <div className="py-6 md:py-0 md:pr-8 flex flex-col">
              <span className="text-2xl font-bold text-[#111111] mb-2">01</span>
              <h3 className="text-base font-semibold text-[#111111] mb-2">
                Share Requirements
              </h3>
              <p className="text-sm text-[#555555] leading-relaxed">
                Tell us your occasion, estimated quantity, preferred gift box
                style, and target delivery timeline.
              </p>
            </div>

            <div className="py-6 md:py-0 md:px-8 flex flex-col">
              <span className="text-2xl font-bold text-[#111111] mb-2">02</span>
              <h3 className="text-base font-semibold text-[#111111] mb-2">
                Curate &amp; Customise
              </h3>
              <p className="text-sm text-[#555555] leading-relaxed">
                Choose your soap &amp; skincare combinations and finalise your
                company logo sleeve and message card.
              </p>
            </div>

            <div className="py-6 md:py-0 md:px-8 flex flex-col">
              <span className="text-2xl font-bold text-[#111111] mb-2">03</span>
              <h3 className="text-base font-semibold text-[#111111] mb-2">
                Craft &amp; Assemble
              </h3>
              <p className="text-sm text-[#555555] leading-relaxed">
                Every bar is inspected, wrapped, and hand-packed into your
                branded boxes with ribbons and protective cushioning.
              </p>
            </div>

            <div className="py-6 md:py-0 md:pl-8 flex flex-col">
              <span className="text-2xl font-bold text-[#111111] mb-2">04</span>
              <h3 className="text-base font-semibold text-[#111111] mb-2">
                Pan-India Dispatch
              </h3>
              <p className="text-sm text-[#555555] leading-relaxed">
                Shipped reliably to your corporate headquarters or directly to
                remote team members and clients across India.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* BULK ORDER ENQUIRY & QUOTATION SECTION */}
      <section
        id="corporate-enquiry"
        className="py-20 sm:py-24 bg-white scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info & Direct Channels */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#CB8C00] font-semibold block mb-1.5">
                  Bulk Order Enquiries
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F0F0F] leading-tight">
                  Request a Tailored Corporate Quotation
                </h2>
                <p className="text-sm sm:text-base text-[#555555] mt-3 leading-relaxed">
                  We accept bulk and customised corporate gifting requirements
                  for organisations of all sizes. Share your details or message
                  us directly on WhatsApp for prompt pricing and customisation
                  options.
                </p>
              </div>

              {/* Direct WhatsApp Box */}
              <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#CB8C00]/25 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#020101] text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#0F0F0F]">
                      Direct WhatsApp Desk
                    </h3>
                    <p className="text-xs text-[#6B6B6B]">
                      Fastest way to receive bulk pricing &amp; box options
                    </p>
                  </div>
                </div>

                <a
                  href={buildCorporateWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  onClick={handleWhatsAppDirectClick}
                  className="w-full bg-[#020101] hover:bg-[#25D366] active:bg-[#20b858] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider min-h-[46px] py-3 px-5 rounded-md flex items-center justify-center gap-2 transition-colors shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp (+91 99528 20016)</span>
                </a>
              </div>

              {/* Contact Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                <div className="p-4 rounded-xl border border-[rgba(15,15,15,0.08)] bg-[#FAFAFA] flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#CB8C00] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#111111] block">
                      Corporate Email
                    </span>
                    <a
                      href={`mailto:${CORPORATE_EMAIL}?subject=${encodeURIComponent(
                        "Corporate Gifting & Bulk Order Enquiry"
                      )}`}
                      className="text-sm font-medium text-[#333333] hover:text-[#CB8C00] inline-flex items-center gap-1 mt-0.5"
                    >
                      {CORPORATE_EMAIL}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-[rgba(15,15,15,0.08)] bg-[#FAFAFA] flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#CB8C00] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#111111] block">
                      Dispatch &amp; Coverage
                    </span>
                    <span className="text-sm text-[#555555] block mt-0.5">
                      Tamil Nadu, India &bull; Nationwide Corporate Shipping
                    </span>
                  </div>
                </div>
              </div>

              {/* Accepted Occasions Summary */}
              <div className="pt-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[#6B6B6B] block mb-2.5">
                  Occasions We Cater To
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Diwali Hampers",
                    "New Year Gifts",
                    "Employee Appreciation",
                    "Onboarding Kits",
                    "Client Gifting",
                    "Corporate Events",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-3 py-1.5 rounded-full bg-[#FAFAFA] border border-[rgba(15,15,15,0.08)] text-[#222222]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Interactive Quotation Builder Form */}
            <div className="lg:col-span-7 bg-[#FAFAFA] border border-[rgba(15,15,15,0.08)] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xs">
              {submitStatus === "submitted" ? (
                <div className="py-10 text-center flex flex-col items-center gap-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-[#F7F0E0] text-[#CB8C00] flex items-center justify-center">
                    <PackageCheck className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F0F0F]">
                    Corporate Enquiry Recorded
                  </h3>
                  <p className="text-sm sm:text-base text-[#555555] max-w-md leading-relaxed">
                    Thank you{contactName ? `, ${contactName}` : ""}. Your
                    corporate gifting requirement
                    {companyName ? ` for ${companyName}` : ""} has been logged.
                    For immediate response and sample photos, continue directly
                    to WhatsApp below.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2 w-full sm:w-auto">
                    <a
                      href={whatsAppQuoteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-[#020101] hover:bg-[#25D366] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider px-7 py-3.5 rounded-md flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Open Pre-filled WhatsApp Quote</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitStatus("idle")}
                      className="bg-white border border-gray-300 text-[#0F0F0F] hover:bg-gray-50 text-xs sm:text-sm font-semibold uppercase tracking-wider px-6 py-3.5 rounded-md transition-colors cursor-pointer"
                    >
                      Edit Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
                  <div className="border-b border-[rgba(15,15,15,0.08)] pb-4">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F0F0F]">
                      Bulk &amp; Custom Gifting Brief
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B6B6B] mt-1">
                      Fill in your preferences and send instantly via WhatsApp
                      or submit your quotation request directly.
                    </p>
                  </div>

                  {validationError && (
                    <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-700 font-medium">
                      {validationError}
                    </div>
                  )}

                  {submitStatus === "error" && (
                    <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-800 font-medium">
                      We couldn&apos;t save the form right now — please click{" "}
                      <strong>Enquire on WhatsApp</strong> below to send your
                      brief directly.
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="corp-company"
                        className="block text-xs font-bold uppercase tracking-wider text-[#333333] mb-1.5"
                      >
                        Company / Organisation
                      </label>
                      <input
                        id="corp-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g., Acme Technologies Pvt Ltd"
                        className="w-full bg-white text-sm text-[#0F0F0F] px-3.5 py-2.5 min-h-[44px] rounded-md border border-[rgba(15,15,15,0.14)] focus:outline-none focus:border-[#020101]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="corp-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#333333] mb-1.5"
                      >
                        Contact Person
                      </label>
                      <input
                        id="corp-name"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full bg-white text-sm text-[#0F0F0F] px-3.5 py-2.5 min-h-[44px] rounded-md border border-[rgba(15,15,15,0.14)] focus:outline-none focus:border-[#020101]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="corp-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#333333] mb-1.5"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="corp-phone"
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full bg-white text-sm text-[#0F0F0F] px-3.5 py-2.5 min-h-[44px] rounded-md border border-[rgba(15,15,15,0.14)] focus:outline-none focus:border-[#020101]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="corp-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#333333] mb-1.5"
                      >
                        Work Email
                      </label>
                      <input
                        id="corp-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full bg-white text-sm text-[#0F0F0F] px-3.5 py-2.5 min-h-[44px] rounded-md border border-[rgba(15,15,15,0.14)] focus:outline-none focus:border-[#020101]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="corp-occasion"
                        className="block text-xs font-bold uppercase tracking-wider text-[#333333] mb-1.5"
                      >
                        Occasion
                      </label>
                      <div className="relative">
                        <select
                          id="corp-occasion"
                          value={occasion}
                          onChange={(e) => setOccasion(e.target.value)}
                          className="w-full bg-white text-sm text-[#0F0F0F] pl-3.5 pr-9 py-2.5 min-h-[44px] rounded-md border border-[rgba(15,15,15,0.14)] focus:outline-none focus:border-[#020101] appearance-none cursor-pointer"
                        >
                          {CORPORATE_OCCASIONS.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-[#888888] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="corp-format"
                        className="block text-xs font-bold uppercase tracking-wider text-[#333333] mb-1.5"
                      >
                        Preferred Gift Box
                      </label>
                      <div className="relative">
                        <select
                          id="corp-format"
                          value={giftFormat}
                          onChange={(e) => setGiftFormat(e.target.value)}
                          className="w-full bg-white text-sm text-[#0F0F0F] pl-3.5 pr-9 py-2.5 min-h-[44px] rounded-md border border-[rgba(15,15,15,0.14)] focus:outline-none focus:border-[#020101] appearance-none cursor-pointer"
                        >
                          {CORPORATE_FORMATS.map((f) => (
                            <option key={f.id} value={f.name}>
                              {f.name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-[#888888] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="corp-qty"
                        className="block text-xs font-bold uppercase tracking-wider text-[#333333] mb-1.5"
                      >
                        Estimated Quantity
                      </label>
                      <div className="relative">
                        <select
                          id="corp-qty"
                          value={quantityRange}
                          onChange={(e) => setQuantityRange(e.target.value)}
                          className="w-full bg-white text-sm text-[#0F0F0F] pl-3.5 pr-9 py-2.5 min-h-[44px] rounded-md border border-[rgba(15,15,15,0.14)] focus:outline-none focus:border-[#020101] appearance-none cursor-pointer"
                        >
                          {QUANTITY_RANGES.map((q) => (
                            <option key={q} value={q}>
                              {q}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-[#888888] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Customisation Options */}
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#333333] mb-2">
                      Customisation &amp; Branding Options
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {BRANDING_OPTIONS.map((option) => {
                        const selected = brandingOptions.includes(option);
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => toggleBrandingOption(option)}
                            className={`text-xs font-medium px-3.5 py-2 rounded-md border transition-all flex items-center gap-1.5 cursor-pointer ${
                              selected
                                ? "bg-[#020101] text-white border-[#020101]"
                                : "bg-white text-[#222222] border-[rgba(15,15,15,0.14)] hover:border-[#020101]"
                            }`}
                          >
                            {selected ? (
                              <Check className="w-3.5 h-3.5 text-[#CB8C00]" />
                            ) : (
                              <Sparkles className="w-3.5 h-3.5 text-[#888888]" />
                            )}
                            <span>{option}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label
                      htmlFor="corp-notes"
                      className="block text-xs font-bold uppercase tracking-wider text-[#333333] mb-1.5"
                    >
                      Additional Requirements / Budget / Delivery Date
                    </label>
                    <textarea
                      id="corp-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share your preferred soap varieties, logo printing needs, per-box budget, or delivery timeline..."
                      className="w-full bg-white text-sm text-[#0F0F0F] px-3.5 py-2.5 rounded-md border border-[rgba(15,15,15,0.14)] focus:outline-none focus:border-[#020101] resize-y"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <a
                      href={whatsAppQuoteUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={handleWhatsAppDirectClick}
                      className="flex-1 bg-[#020101] hover:bg-[#25D366] active:bg-[#20b858] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider min-h-[48px] px-6 py-3.5 rounded-md flex items-center justify-center gap-2 transition-colors shadow-sm text-center"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>Enquire on WhatsApp</span>
                    </a>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="sm:w-auto bg-white border border-[#020101] text-[#0F0F0F] hover:bg-[#181818] hover:text-white text-xs sm:text-sm font-semibold uppercase tracking-wider min-h-[48px] px-6 py-3.5 rounded-md flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <Send className="w-4 h-4 shrink-0" />
                      <span>
                        {isSubmitting
                          ? "Sending..."
                          : "Submit Quotation Request"}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
