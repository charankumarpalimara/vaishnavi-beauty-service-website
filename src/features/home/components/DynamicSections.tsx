import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, ChevronUp, Loader2 } from "lucide-react";
import { ServiceCard } from "@/features/catalog/components/ServiceCard";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { ServiceItem } from "@/shared/types";
import {
  DynamicSection,
  homeApiService,
} from "@/features/home/services/home.service";

const DEFAULT_SECTION_LIMIT = 10;

interface DynamicSectionsProps {
  sections: DynamicSection[];
  allServices: ServiceItem[];
  onBookService: (service: ServiceItem) => void;
  onViewDetails: (service: ServiceItem) => void;
}

interface DynamicSectionRowProps {
  sec: DynamicSection;
  serviceById: Map<string, ServiceItem>;
  isExpanded: boolean;
  isFetchingMore: boolean;
  loadedServices?: ServiceItem[];
  onToggleViewAll: (sec: DynamicSection) => void;
  onBookService: (service: ServiceItem) => void;
  onViewDetails: (service: ServiceItem) => void;
}

const DynamicSectionRow: React.FC<DynamicSectionRowProps> = ({
  sec,
  serviceById,
  isExpanded,
  isFetchingMore,
  loadedServices,
  onToggleViewAll,
  onBookService,
  onViewDetails,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const baseServices =
    Array.isArray(sec.services) && sec.services.length > 0
      ? sec.services
      : Array.isArray(sec.serviceIds)
        ? sec.serviceIds
          .map((id) => serviceById.get(id))
          .filter((srv): srv is ServiceItem => Boolean(srv))
        : [];

  const fullServices = loadedServices || baseServices;
  const visibleServices = isExpanded
    ? fullServices
    : baseServices.slice(0, DEFAULT_SECTION_LIMIT);

  const totalCount =
    sec.servicesPagination?.total ??
    Math.max(baseServices.length, sec.serviceIds?.length || 0);
  const hasMoreThanLimit = totalCount > DEFAULT_SECTION_LIMIT;

  const hasItems = Array.isArray(sec.items) && sec.items.length > 0;
  const hasBanner = Boolean(sec.imageUrl?.trim());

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
  }, [updateScrollButtons, visibleServices.length, isExpanded]);

  const scrollRow = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(260, Math.floor(el.clientWidth * 0.75));
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  if (visibleServices.length === 0 && !hasItems && !hasBanner) {
    return null;
  }

  return (
    <ScrollReveal>
      <section
        id={`section-${sec.key || sec.id}`}
        className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="w-1 h-9 rounded-full bg-gradient-to-b from-[#581c3c] via-rose-400 to-amber-300 shrink-0 mt-0.5"
          />
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#581c3c]/80 font-medium">
                {sec.badge || sec.subtitle || "Curated Collection"}
              </span>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <h2 className="text-lg sm:text-xl font-medium tracking-tight font-serif bg-gradient-to-r from-[#4a1232] via-[#581c3c] to-[#8a2d5c] bg-clip-text text-transparent">
                {sec.title}
              </h2>
              {totalCount > 0 && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#581c3c] text-white">
                  {totalCount}
                </span>
              )}
            </div>
            {sec.description && (
              <p className="text-xs sm:text-sm text-stone-500 mt-1 max-w-2xl">
                {sec.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {sec.ctaText && sec.ctaLink && (
            <a
              href={sec.ctaLink}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 hover:text-[#581c3c] transition-colors"
            >
              <span>{sec.ctaText}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}

          {hasMoreThanLimit && (
            <button
              type="button"
              onClick={() => onToggleViewAll(sec)}
              disabled={isFetchingMore}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#581c3c] hover:text-[#481430] transition-colors cursor-pointer disabled:opacity-60"
            >
              {isFetchingMore ? (
                <>
                  <Loader2
                    className="w-3.5 h-3.5 animate-spin"
                    aria-hidden="true"
                  />
                  <span>Loading...</span>
                </>
              ) : isExpanded ? (
                <>
                  <span>Show Less</span>
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>View All ({totalCount})</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Optional Section Banner Image */}
      {hasBanner && (
        <div className="mb-6 rounded-2xl overflow-hidden border border-stone-200/80 bg-stone-50">
          <img
            src={sec.imageUrl}
            alt={sec.title}
            className="w-full h-44 sm:h-60 object-cover"
          />
        </div>
      )}

      {/* Optional Nested Highlight Items */}
      {hasItems && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {sec.items!.map((item, idx) => (
            <div
              key={`${sec.id}-item-${idx}`}
              className="p-4 rounded-xl border border-stone-200/80 bg-white shadow-2xs flex items-start gap-3"
            >
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-12 h-12 rounded-lg object-cover shrink-0 bg-stone-100"
                />
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-medium text-stone-900 truncate">
                    {item.title}
                  </h3>
                  {item.badge && (
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-rose-50 text-[#581c3c]">
                      {item.badge}
                    </span>
                  )}
                </div>
                {item.description && (
                  <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Section Services: Horizontal Scroll by default (10 items), full Grid on View All */}
      {visibleServices.length > 0 &&
        (isExpanded ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {visibleServices.map((service) => (
              <ServiceCard
                key={`${sec.id}-${service.id}`}
                service={service}
                onBook={onBookService}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        ) : (
          <div className="relative">
            {canScrollLeft && (
              <button
                type="button"
                onClick={() => scrollRow("left")}
                aria-label={`Scroll ${sec.title} left`}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-3 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-stone-800 hover:text-[#581c3c] border border-stone-200 shadow-md flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            )}

            <div
              ref={scrollRef}
              onScroll={updateScrollButtons}
              className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-none"
            >
              {visibleServices.map((service) => (
                <div
                  key={`${sec.id}-${service.id}`}
                  className="shrink-0 w-[260px] sm:w-[275px] lg:w-[290px] snap-start flex"
                >
                  <div className="w-full">
                    <ServiceCard
                      service={service}
                      onBook={onBookService}
                      onViewDetails={onViewDetails}
                    />
                  </div>
                </div>
              ))}
            </div>

            {canScrollRight && (
              <button
                type="button"
                onClick={() => scrollRow("right")}
                aria-label={`Scroll ${sec.title} right`}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-3 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-stone-800 hover:text-[#581c3c] border border-stone-200 shadow-md flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        ))}
      </section>
    </ScrollReveal>
  );
};

export const DynamicSections: React.FC<DynamicSectionsProps> = ({
  sections,
  allServices,
  onBookService,
  onViewDetails,
}) => {
  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >({});
  const [loadedAllServices, setLoadedAllServices] = useState<
    Record<string, ServiceItem[]>
  >({});
  const [loadingSectionId, setLoadingSectionId] = useState<string | null>(null);

  const activeSections = sections
    .filter((sec) => sec.isActive !== false)
    .sort((a, b) => {
      const pDiff = (a.priority ?? 99) - (b.priority ?? 99);
      if (pDiff !== 0) return pDiff;
      return (a.displayOrder ?? 99) - (b.displayOrder ?? 99);
    });

  if (activeSections.length === 0) return null;

  const serviceById = new Map(allServices.map((srv) => [srv.id, srv]));

  const handleToggleViewAll = async (sec: DynamicSection) => {
    const secKey = sec.id || sec.key;
    const isCurrentlyExpanded = Boolean(expandedSections[secKey]);

    if (isCurrentlyExpanded) {
      setExpandedSections((prev) => ({ ...prev, [secKey]: false }));
      return;
    }

    if (loadedAllServices[secKey]) {
      setExpandedSections((prev) => ({ ...prev, [secKey]: true }));
      return;
    }

    setLoadingSectionId(secKey);
    try {
      const fetched = await homeApiService.getSectionServices(sec.id, {
        all: true,
      });
      if (fetched.length > 0) {
        setLoadedAllServices((prev) => ({ ...prev, [secKey]: fetched }));
      }
      setExpandedSections((prev) => ({ ...prev, [secKey]: true }));
    } catch {
      setExpandedSections((prev) => ({ ...prev, [secKey]: true }));
    } finally {
      setLoadingSectionId(null);
    }
  };

  return (
    <div className="space-y-2 bg-white">
      {activeSections.map((sec) => {
        const secKey = sec.id || sec.key;
        return (
          <DynamicSectionRow
            key={secKey}
            sec={sec}
            serviceById={serviceById}
            isExpanded={Boolean(expandedSections[secKey])}
            isFetchingMore={loadingSectionId === secKey}
            loadedServices={loadedAllServices[secKey]}
            onToggleViewAll={handleToggleViewAll}
            onBookService={onBookService}
            onViewDetails={onViewDetails}
          />
        );
      })}
    </div>
  );
};
