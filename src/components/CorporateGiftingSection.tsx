"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  MessageCircle,
  PackageCheck,
} from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { buildCorporateWhatsAppUrl } from "@/data/corporateGifting";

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
    }).catch(() => { });
  };

  return (
    <section
      id="corporate-gifting"
      className="py-20 sm:py-24 bg-white border-b border-[rgba(15,15,15,0.06)] scroll-mt-20"
    >
      <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Feature Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-6 flex flex-col gap-5 text-left items-start">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#CB8C00] font-semibold">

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
            <div className="relative aspect-[10/9] rounded-2xl overflow-hidden shadow-lg border border-[rgba(15,15,15,0.08)] bg-[#FAF8F5]">
              <Image
                src="/corporate/corporate-gift-hero.jpg"
                alt="Corporate leader presenting an open Skincare By Kumar luxury gift box containing three handcrafted soaps"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>

      </ScrollReveal>
    </section>
  );
};
