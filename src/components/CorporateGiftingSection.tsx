"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Gift,
  MessageCircle,
  PackageCheck,
  Sparkles,
} from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  buildCorporateWhatsAppUrl,
  CORPORATE_PILLARS,
} from "@/data/corporateGifting";

export const CorporateGiftingSection: React.FC = () => {
  const sendQuickCorporatePing = () => {
    fetch("/api/enquire", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        enquiryType: "corporate",
        occasion: "General Corporate Gifting & Bulk Order Enquiry",
        notes: "Clicked direct Corporate Gifting WhatsApp enquiry on homepage",
      }),
    }).catch(() => {});
  };

  return (
    <section
      id="corporate-gifting"
      className="py-20 sm:py-24 bg-white border-y border-[rgba(15,15,15,0.06)] scroll-mt-20"
    >
      <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Feature Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14 lg:mb-16">
          {/* Left Narrative */}
          <div className="lg:col-span-6 flex flex-col gap-5 text-left items-start">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#CB8C00] font-semibold">
              <Building2 className="w-3.5 h-3.5" />
              <span>Corporate Gifting &amp; Bulk Orders</span>
            </span>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#0F0F0F] leading-[1.18]">
              Bespoke Handcrafted Gifts{" "}
              <span className="italic font-normal text-[#444444]">
                for Teams, Clients &amp; Organisations.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-[#444444] leading-relaxed max-w-xl">
              Beyond everyday personal care, Skincare By Kumar partners with
              companies, institutions, and organisations for bulk and
              customised corporate gifting — crafted with pure cold-processed
              botanicals and refined presentation.
            </p>

            {/* Bulk Order Highlight Pill */}
            <div className="w-full sm:w-auto inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-[#FAF8F5] border border-[#CB8C00]/25 text-xs sm:text-sm font-medium text-[#111111]">
              <PackageCheck className="w-4 h-4 text-[#CB8C00] shrink-0" />
              <span>
                We accept <strong>bulk &amp; customised corporate gifting</strong>{" "}
                requirements across India
              </span>
            </div>

            {/* Key Quick Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full pt-1">
              <div className="flex items-start gap-2.5 text-sm text-[#333333]">
                <CheckCircle2 className="w-4 h-4 text-[#CB8C00] shrink-0 mt-0.5" />
                <span>Employees, clients &amp; business associates</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-[#333333]">
                <CheckCircle2 className="w-4 h-4 text-[#CB8C00] shrink-0 mt-0.5" />
                <span>Company logo sleeves &amp; branded cards</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-[#333333]">
                <CheckCircle2 className="w-4 h-4 text-[#CB8C00] shrink-0 mt-0.5" />
                <span>Diwali, New Year &amp; appreciation hampers</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-[#333333]">
                <CheckCircle2 className="w-4 h-4 text-[#CB8C00] shrink-0 mt-0.5" />
                <span>Corporate events &amp; milestone occasions</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2 w-full sm:w-auto">
              <a
                href={buildCorporateWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                onClick={sendQuickCorporatePing}
                className="bg-[#020101] hover:bg-[#25D366] active:bg-[#20b858] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider min-h-[48px] px-7 py-3.5 rounded-md transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Enquire on WhatsApp</span>
              </a>

              <Link
                href="/corporate-gifting"
                className="bg-white border border-gray-300 text-[#181818] hover:bg-[#181818] hover:text-white text-xs sm:text-sm font-semibold uppercase tracking-wider min-h-[48px] px-7 py-3.5 rounded-md transition-colors flex items-center justify-center gap-2 group"
              >
                <span>Explore Corporate Gifting</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Hero Showcase Image */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-[rgba(15,15,15,0.08)] bg-[#FAF8F5]">
              <Image
                src="/corporate/corporate-hero-box.jpg"
                alt="Skincare By Kumar Corporate Gift Box Collection"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="hidden sm:flex absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md border border-[rgba(15,15,15,0.08)] rounded-xl px-4 py-3 items-center justify-between gap-4 shadow-sm">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#F7F0E0] text-[#CB8C00] flex items-center justify-center shrink-0">
                    <Gift className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0F0F0F] uppercase tracking-wider">
                      Customised Bulk Quotations
                    </p>
                    <p className="text-xs text-[#6B6B6B]">
                      Tailored boxes, branding &amp; pan-India dispatch
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-[#020101] text-white shrink-0">
                  B2B Ready
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Visual Corporate Gifting Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {CORPORATE_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="group bg-[#FAFAFA] rounded-xl border border-[rgba(15,15,15,0.07)] overflow-hidden flex flex-col justify-between hover-lift"
            >
              <div>
                <Link
                  href={`/corporate-gifting?occasion=${encodeURIComponent(pillar.defaultOccasion)}&format=${encodeURIComponent(pillar.defaultFormat)}#corporate-enquiry`}
                  className="block relative aspect-[4/3] overflow-hidden bg-[#FAF8F5]"
                >
                  <Image
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-[#0F0F0F] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-xs shadow-xs">
                    {pillar.eyebrow}
                  </div>
                </Link>

                <div className="p-6 flex flex-col gap-2.5">
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0F0F0F] group-hover:text-[#CB8C00] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                    {pillar.description}
                  </p>
                  <ul className="mt-1 space-y-1.5">
                    {pillar.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-[#333333] font-medium"
                      >
                        <Sparkles className="w-3 h-3 text-[#CB8C00] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-1">
                <Link
                  href={`/corporate-gifting?occasion=${encodeURIComponent(pillar.defaultOccasion)}&format=${encodeURIComponent(pillar.defaultFormat)}#corporate-enquiry`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0F0F0F] hover:text-[#CB8C00] transition-colors"
                >
                  <span>Request Quotation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
};
