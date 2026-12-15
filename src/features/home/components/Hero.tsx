import React, { useEffect, useState } from "react";
import {
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Image from "@/shared/components/AppImage";
import { CATEGORIES } from "@/features/catalog/data/servicesData";
import {
  DEFAULT_HERO_BANNERS,
  heroBannersService,
} from "@/features/home/services/banners.service";
import { HeroBanner, ServiceCategory } from "@/shared/types";

interface HeroProps {
  onSelectCategory: (id: string) => void;
  selectedCategory?: string;
  onBookNow: () => void;
  categories?: ServiceCategory[];
  banners?: HeroBanner[];
}

export const Hero: React.FC<HeroProps> = ({
  onSelectCategory,
  onBookNow,
  categories,
  banners: propBanners,
}) => {
  const displayCategories =
    categories && categories.length > 0 ? categories : CATEGORIES;

  const [banners, setBanners] = useState<HeroBanner[]>(
    propBanners && propBanners.length > 0 ? propBanners : DEFAULT_HERO_BANNERS
  );
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (propBanners && propBanners.length > 0) {
      setBanners(propBanners);
      setActiveSlide(0);
      return;
    }

    let active = true;
    heroBannersService.getWebHeroBanners().then((data) => {
      if (active && data.length > 0) {
        setBanners(data);
        setActiveSlide(0);
      }
    });
    return () => {
      active = false;
    };
  }, [propBanners]);

  useEffect(() => {
    if (isPaused || banners.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused, banners.length]);

  const goToPrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const goToNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % banners.length);
  };

  const handleBannerAction = (banner: HeroBanner) => {
    const link = banner.linkUrl || "";
    if (link.startsWith("/#")) {
      const targetId = link.slice(2);
      const matchedCat = displayCategories.find((c) => c.id === targetId);
      if (matchedCat) {
        onSelectCategory(matchedCat.id);
        return;
      }
    }
    onBookNow();
  };

  return (
    <section className="bg-white pt-5 sm:pt-7 pb-6 sm:pb-8 border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Scrolling Hero Banners Carousel */}
        <div
          className="relative rounded-3xl overflow-hidden border border-stone-200/90 shadow-sm bg-stone-100"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          aria-roledescription="carousel"
          aria-label="Featured offers and services"
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {banners.map((banner, index) => (
              <div
                key={banner.id}
                className="relative w-full shrink-0 min-h-[260px] sm:min-h-[330px] lg:min-h-[380px] flex items-end sm:items-center"
              >
                <Image
                  src={banner.imageUrl}
                  alt={banner.title}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover"
                />

                {/* Gradient Scrim for Readability */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-stone-950/85 via-stone-950/50 to-stone-950/15"
                />

                {/* Banner Content */}
                {/* <div className="relative z-10 w-full max-w-2xl p-6 sm:p-10 lg:p-12 text-white">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    {banner.badge && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-[11px] font-medium">
                        <Sparkles
                          className="w-3 h-3 text-amber-300"
                          aria-hidden="true"
                        />
                        <span>{banner.badge}</span>
                      </span>
                    )}
                    {banner.discountText && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-300 text-[#4a1532] text-[11px] font-semibold">
                        {banner.discountText}
                      </span>
                    )}
                  </div>

                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-normal font-serif tracking-tight leading-tight text-white">
                    {banner.title}
                  </h1>

                  {banner.subtitle && (
                    <p className="mt-2 text-xs sm:text-sm lg:text-base text-stone-200/95 max-w-xl leading-relaxed line-clamp-2 sm:line-clamp-3">
                      {banner.subtitle}
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleBannerAction(banner)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-[#581c3c] hover:bg-[#481430] text-white text-xs sm:text-sm font-medium shadow-md transition-all cursor-pointer border border-white/15"
                    >
                      <span>{banner.buttonText || "Book Home Service"}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <a
                      href="#services-section"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-xs sm:text-sm font-medium border border-white/25 transition-all"
                    >
                      <span>Explore Services</span>
                    </a>
                  </div>
                </div> */}
              </div>
            ))}
          </div>

          {/* Banner Left / Right Controls */}
          {banners.length > 1 && (
            <>
              <button
                type="button"
                onClick={goToPrevSlide}
                aria-label="Previous banner"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-stone-900 shadow-md flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={goToNextSlide}
                aria-label="Next banner"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/85 hover:bg-white text-stone-900 shadow-md flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>

              {/* Slide Dots */}
              <div className="absolute bottom-3.5 right-4 sm:right-6 z-20 flex items-center gap-1.5 bg-black/30 backdrop-blur-md px-2.5 py-1.5 rounded-full">
                {banners.map((banner, idx) => (
                  <button
                    key={banner.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Go to banner ${idx + 1}: ${banner.title}`}
                    aria-current={activeSlide === idx ? "true" : undefined}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${activeSlide === idx
                        ? "w-6 bg-amber-300"
                        : "w-1.5 bg-white/60 hover:bg-white"
                      }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
