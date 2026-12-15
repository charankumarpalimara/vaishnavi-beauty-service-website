"use client";

import React from "react";
import { AppLink as Link } from "@/shared/components/AppLink";
import {
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Home,
  Scissors,
  Crown,
  Gift,
  LayoutGrid,
} from "lucide-react";
import { BUSINESS_INFO } from "@/features/catalog/data/servicesData";
import { env } from "@/config/env";

interface FooterProps {
  onSelectCategory?: (id: string) => void;
}

const SERVICE_AREAS = [
  "Bahadurpally",
  "Bachupally",
  "Pragathi Nagar",
  "Miyapur",
  "Kukatpally",
  "Nizampet",
];

export const Footer: React.FC<FooterProps> = ({ onSelectCategory }) => {
  const handleCategoryClick = (id: string) => {
    if (onSelectCategory) {
      onSelectCategory(id);
    } else if (typeof window !== "undefined") {
      window.location.href = `/?category=${id}#services-section`;
    }
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#4a1232] via-[#581c3c] to-[#2b091d] text-rose-100">

      {/* Ambient Background Glow Effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-rose-500/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 w-96 h-96 rounded-full bg-amber-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 w-80 h-80 rounded-full bg-fuchsia-500/20 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          {/* Brand Info & Logo */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center group">
              <img
                src="/logo-brand.png"
                alt="Vaishnavi Beauty Services"
                className="h-12 sm:h-14 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </Link>

            <p className="text-xs sm:text-sm text-rose-100/85 max-w-sm leading-relaxed">
              Your trusted doorstep beauty partner for South Indian Bridal
              makeup, precision saree draping, hair styling, and rejuvenating
              facials across Hyderabad.
            </p>

            {/* Trust Highlights */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-medium text-rose-50">
                <ShieldCheck
                  className="w-3.5 h-3.5 text-amber-300"
                  aria-hidden="true"
                />
                Verified Women Artists
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-medium text-rose-50">
                <Home
                  className="w-3.5 h-3.5 text-amber-300"
                  aria-hidden="true"
                />
                Doorstep Service
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-medium text-rose-50">
                <Sparkles
                  className="w-3.5 h-3.5 text-amber-300"
                  aria-hidden="true"
                />
                Hygiene Kits
              </span>
            </div>

            <div className="pt-1 flex flex-wrap gap-2.5">
              <a
                href={`tel:${BUSINESS_INFO.phone1.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-300 to-amber-400 hover:from-amber-200 hover:to-amber-300 text-[#3b0d26] text-xs font-semibold shadow-md shadow-black/20 transition-all"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phone1}</span>
              </a>

              <Link
                href="/categories"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/25 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-xs font-medium transition-all"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Popular Categories */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">
              Popular Services
            </h3>
            <ul className="space-y-2.5 text-sm text-rose-100/90">
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryClick("saree")}
                  className="inline-flex items-center gap-2 hover:text-amber-200 transition-colors cursor-pointer text-left"
                >
                  <Sparkles
                    className="w-4 h-4 text-amber-300/90 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Saree Draping &amp; Box Pleating</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryClick("makeup")}
                  className="inline-flex items-center gap-2 hover:text-amber-200 transition-colors cursor-pointer text-left"
                >
                  <Crown
                    className="w-4 h-4 text-amber-300/90 shrink-0"
                    aria-hidden="true"
                  />
                  <span>HD Bridal &amp; Muhurtham Makeup</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryClick("hair")}
                  className="inline-flex items-center gap-2 hover:text-amber-200 transition-colors cursor-pointer text-left"
                >
                  <Scissors
                    className="w-4 h-4 text-amber-300/90 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Poola Jada &amp; Hair Styling</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryClick("facial")}
                  className="inline-flex items-center gap-2 hover:text-amber-200 transition-colors cursor-pointer text-left"
                >
                  <ShieldCheck
                    className="w-4 h-4 text-amber-300/90 shrink-0"
                    aria-hidden="true"
                  />
                  <span>24K Gold &amp; O3+ Facials</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryClick("packages")}
                  className="inline-flex items-center gap-2 hover:text-amber-200 transition-colors cursor-pointer text-left"
                >
                  <Gift
                    className="w-4 h-4 text-amber-300/90 shrink-0"
                    aria-hidden="true"
                  />
                  <span>All-in-One Bridal Combos</span>
                </button>
              </li>
              <li className="pt-1">
                <Link
                  href="/categories"
                  className="text-amber-300 hover:text-amber-200 hover:underline transition-colors inline-flex items-center gap-2 font-medium text-sm"
                >
                  <LayoutGrid className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>View All Categories</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">
              Service Areas
            </h3>
            <ul className="space-y-2.5 text-sm text-rose-100/90">
              {SERVICE_AREAS.map((area) => (
                <li key={area} className="flex items-center gap-2">
                  <MapPin
                    className="w-4 h-4 text-amber-300/90 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">
              Contact &amp; Studio
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-rose-100/85">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-amber-300 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="text-white block font-medium">
                    Studio Address
                  </span>
                  <span className="leading-relaxed text-xs">
                    {BUSINESS_INFO.address}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone
                  className="w-4 h-4 text-amber-300 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="text-white block font-medium">
                    Phone Numbers
                  </span>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                    <a
                      href={`tel:${BUSINESS_INFO.phone1.replace(/\s+/g, "")}`}
                      className="hover:text-amber-200 transition-colors"
                    >
                      {BUSINESS_INFO.phone1}
                    </a>
                    <span className="text-white/30">|</span>
                    <a
                      href={`tel:${BUSINESS_INFO.phone2.replace(/\s+/g, "")}`}
                      className="hover:text-amber-200 transition-colors"
                    >
                      {BUSINESS_INFO.phone2}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock
                  className="w-4 h-4 text-amber-300 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="text-white block font-medium">
                    Operating Hours
                  </span>
                  <span className="text-xs">{BUSINESS_INFO.operatingHours}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-rose-200/80">
          <div>
            © {new Date().getFullYear()} Vaishnavi Beauty Services. All rights
            reserved.
          </div>
          <div className="flex items-center gap-3">
            <span>Crafted with care for women in Hyderabad</span>
            <span className="text-white/30">•</span>
            <a
              href={env.adminUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-200 hover:text-amber-100 transition-colors inline-flex items-center gap-1.5 font-medium"
            >
              <span>Partner Admin Portal</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
