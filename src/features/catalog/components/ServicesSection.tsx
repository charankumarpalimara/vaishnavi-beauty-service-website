import React from "react";
import { Search } from "lucide-react";
import { ServiceCard } from "@/features/catalog/components/ServiceCard";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { ServiceCategory, ServiceItem } from "@/shared/types";

interface ServicesSectionProps {
  categories: ServiceCategory[];
  services: ServiceItem[];
  selectedCategory: string;
  searchQuery: string;
  onSelectCategory: (categoryId: string) => void;
  onResetFilters: () => void;
  onBookService: (service: ServiceItem) => void;
  onViewDetails: (service: ServiceItem) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  categories,
  services,
  selectedCategory,
  searchQuery,
  onSelectCategory,
  onResetFilters,
  onBookService,
  onViewDetails,
}) => {
  const activeCategoryName =
    selectedCategory === "all"
      ? "Available Beauty & Bridal Services"
      : categories.find((c) => c.id === selectedCategory)?.name || "Services";

  return (
    <section
      id="services-section"
      className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="w-1 h-9 rounded-full bg-gradient-to-b from-[#581c3c] via-rose-400 to-amber-300 shrink-0"
          />
          <div key={activeCategoryName} className="animate-[fadeSlideIn_0.3s_ease-out]">
            <span className="block text-[10px] uppercase tracking-[0.18em] text-[#581c3c]/80 font-medium">
              Doorstep Catalog
            </span>
            <div className="flex items-center gap-2 mt-0.5">
              <h2 className="text-lg sm:text-xl font-medium tracking-tight font-serif bg-gradient-to-r from-[#4a1232] via-[#581c3c] to-[#8a2d5c] bg-clip-text text-transparent">
                {activeCategoryName}
              </h2>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#581c3c] text-white">
                {services.length}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Category filter pills */}
        {/* <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectCategory(cat.id)}
                className={`text-xs px-4 py-1.5 rounded-full font-medium border transition-all cursor-pointer shrink-0 ${isSelected
                    ? "bg-[#581c3c] text-white border-[#581c3c] shadow-xs"
                    : "bg-white hover:bg-stone-50 text-stone-700 hover:text-[#581c3c] border-stone-200/90 hover:border-[#581c3c]/35"
                  }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div> */}
      </div>

      {/* Services Grid */}
      {services.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-stone-200">
          <Search className="w-10 h-10 text-stone-300 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-stone-800">
            No matching services found
          </h3>
          <p className="text-xs text-stone-500 mt-1">
            Try searching for &quot;saree&quot;, &quot;facial&quot;,
            &quot;makeup&quot;, or clear your filter.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 px-5 py-2 bg-[#581c3c] hover:bg-[#481430] text-white text-xs font-medium rounded-full transition-colors cursor-pointer"
          >
            View All Services
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {services.map((service, idx) => (
            <ScrollReveal key={service.id} delayMs={Math.min(idx * 45, 270)}>
              <ServiceCard
                service={service}
                onBook={onBookService}
                onViewDetails={onViewDetails}
              />
            </ScrollReveal>
          ))}
        </div>
      )}
    </section>
  );
};
