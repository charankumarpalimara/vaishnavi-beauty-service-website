import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Sparkles,
  ArrowRight,
  Layers,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Image from "@/shared/components/AppImage";
import { AppLink as Link } from "@/shared/components/AppLink";
import { CATEGORIES } from "@/features/catalog/data/servicesData";
import {
  DEFAULT_HERO_BANNERS,
  heroBannersService,
} from "@/features/home/services/banners.service";
import { HeroBanner, ServiceCategory } from "@/shared/types";

interface HeroProps {
  onSelectCategory: (id: string) => void;
  selectedCategory: string;
  onBookNow: () => void;
  categories?: ServiceCategory[];
}

export const Hero: React.FC<HeroProps> = ({
  onSelectCategory,
  selectedCategory,
  onBookNow,
  categories,
}) => {
  const displayCategories =
    categories && categories.length > 0 ? categories : CATEGORIES;

  const [banners, setBanners] = useState<HeroBanner[]>(DEFAULT_HERO_BANNERS);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const categoriesScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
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
  }, []);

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

  const updateScrollButtons = useCallback(() => {
    const el = categoriesScrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [updateScrollButtons, displayCategories.length]);

  const scrollCategories = (direction: "left" | "right") => {
    const el = categoriesScrollRef.current;
    if (!el) return;
    const distance = Math.max(240, Math.floor(el.clientWidth * 0.7));
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-white pt-5 sm:pt-7 pb-10 sm:pb-12 border-b border-stone-200/80">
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
                <div className="relative z-10 w-full max-w-2xl p-6 sm:p-10 lg:p-12 text-white">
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

                  <p className="mt-2 text-xs sm:text-sm lg:text-base text-stone-200/95 max-w-xl leading-relaxed line-clamp-2 sm:line-clamp-3">
                    {banner.subtitle}
                  </p>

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
                </div>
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
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      activeSlide === idx
                        ? "w-6 bg-amber-300"
                        : "w-1.5 bg-white/60 hover:bg-white"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Highlighted Service Categories */}
        <div className="mt-8 pt-6 border-t border-stone-200/80">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <Layers
                className="w-4 h-4 text-[#581c3c]"
                aria-hidden="true"
              />
              <h2 className="text-sm sm:text-base font-semibold text-stone-900">
                Explore Service Categories
              </h2>
            </div>

            <Link
              href="/categories"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#581c3c] hover:text-[#481430] transition-colors"
            >
              <span>
                View All ({Math.max(0, displayCategories.length - 1)})
              </span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="relative">
            {canScrollLeft && (
              <button
                type="button"
                onClick={() => scrollCategories("left")}
                aria-label="Scroll categories left"
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-3 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-stone-800 hover:text-[#581c3c] border border-stone-200 shadow-md flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            )}

            <div
              ref={categoriesScrollRef}
              onScroll={updateScrollButtons}
              className="flex items-stretch gap-3.5 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-none"
            >
              {displayCategories.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                const fallbackImg =
                  CATEGORIES.find((c) => c.id === cat.id)?.image ||
                  CATEGORIES[0]?.image;
                const categoryImage = cat.image || fallbackImg;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectCategory(cat.id)}
                    className={`group relative shrink-0 w-[195px] sm:w-[225px] lg:w-[240px] aspect-[4/3] snap-start text-left rounded-2xl border overflow-hidden transition-all cursor-pointer bg-stone-100 ${
                      isSelected
                        ? "border-[#581c3c] ring-2 ring-[#581c3c]/30 shadow-lg shadow-[#581c3c]/15"
                        : "border-stone-200/90 hover:border-[#581c3c]/40 hover:shadow-md"
                    }`}
                  >
                    {categoryImage && (
                      <Image
                        src={categoryImage}
                        alt={cat.name}
                        fill
                        sizes="(max-width: 640px) 195px, (max-width: 1024px) 225px, 240px"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    )}

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
                    />

                    {cat.badge && (
                      <span
                        className={`absolute top-2.5 right-2.5 text-[10px] font-semibold px-2.5 py-0.5 rounded-full shadow-xs backdrop-blur-md ${
                          isSelected
                            ? "bg-amber-300 text-[#4a1532]"
                            : "bg-white/90 text-[#581c3c]"
                        }`}
                      >
                        {cat.badge}
                      </span>
                    )}

                    {/* Bottom Glassy Text Overlay */}
                    <div
                      className={`absolute inset-x-2 bottom-2 rounded-xl px-3 py-2 backdrop-blur-md border transition-colors ${
                        isSelected
                          ? "bg-[#581c3c]/85 border-white/25 text-white"
                          : "bg-white/75 group-hover:bg-white/85 border-white/60 text-stone-900"
                      }`}
                    >
                      <span className="block text-xs sm:text-sm font-semibold leading-tight truncate">
                        {cat.name}
                      </span>

                      {cat.description && (
                        <p
                          className={`text-[10.5px] leading-snug line-clamp-1 mt-0.5 ${
                            isSelected ? "text-rose-100/90" : "text-stone-600"
                          }`}
                        >
                          {cat.description}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {canScrollRight && (
              <button
                type="button"
                onClick={() => scrollCategories("right")}
                aria-label="Scroll categories right"
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-3 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-stone-800 hover:text-[#581c3c] border border-stone-200 shadow-md flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
