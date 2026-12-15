import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "@/shared/components/AppImage";
import { AppLink as Link } from "@/shared/components/AppLink";
import { CATEGORIES } from "@/features/catalog/data/servicesData";
import { ServiceCategory } from "@/shared/types";

interface CategoryStripProps {
  categories: ServiceCategory[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export const CategoryStrip: React.FC<CategoryStripProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [updateScrollButtons, categories.length]);

  const scrollCategories = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(240, Math.floor(el.clientWidth * 0.7));
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="pt-8 pb-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="w-1 h-9 rounded-full bg-gradient-to-b from-[#581c3c] via-rose-400 to-amber-300 shrink-0"
          />
          <div>
            <span className="block text-[10px] uppercase tracking-[0.18em] text-[#581c3c]/80 font-medium">
              Specializations
            </span>
            <div className="flex items-center gap-2 mt-0.5">
              <h2 className="text-lg sm:text-xl font-medium tracking-tight font-serif bg-gradient-to-r from-[#4a1232] via-[#581c3c] to-[#8a2d5c] bg-clip-text text-transparent">
                Explore Service Categories
              </h2>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#581c3c] text-white">
                {Math.max(0, categories.length - 1)}
              </span>
            </div>
          </div>
        </div>

        <Link
          href="/categories"
          className="inline-flex items-center gap-1 text-xs font-medium text-[#581c3c] hover:text-[#481430] transition-colors shrink-0"
        >
          <span>View All</span>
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
          ref={scrollRef}
          onScroll={updateScrollButtons}
          className="flex items-stretch gap-3.5 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-none"
        >
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const fallbackImg =
              CATEGORIES.find((c) => c.id === cat.id)?.image ||
              CATEGORIES[0]?.image;
            const categoryImage = cat.image || cat.imageUrl || fallbackImg;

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
    </section>
  );
};
