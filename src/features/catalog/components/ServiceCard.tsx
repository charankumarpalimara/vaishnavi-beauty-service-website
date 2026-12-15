import React from "react";
import Image from "@/shared/components/AppImage";
import {
  Star,
  Clock,
  Sparkles,
  ArrowUpRight,
  CalendarCheck,
} from "lucide-react";
import { ServiceItem } from "@/shared/types";

interface ServiceCardProps {
  service: ServiceItem;
  onBook: (service: ServiceItem) => void;
  onViewDetails: (service: ServiceItem) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onBook,
  onViewDetails,
}) => {
  const discountPercent = service.originalPrice
    ? Math.round(
        ((service.originalPrice - service.price) / service.originalPrice) * 100
      )
    : 0;

  return (
    <article className="group bg-white rounded-2xl border border-stone-200/90 hover:border-[#581c3c]/35 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col justify-between">
      <div>
        {/* Compact Media Header */}
        <div
          onClick={() => onViewDetails(service)}
          className="relative h-36 sm:h-40 w-full overflow-hidden bg-stone-100 cursor-pointer"
        >
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
          />

          {/* Top-left Tags */}
          <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
            {service.tag && (
              <span className="inline-flex items-center gap-1 bg-[#581c3c]/90 backdrop-blur-md text-white text-[10px] font-semibold tracking-wider px-2 py-0.5 rounded-full shadow-xs">
                <Sparkles className="w-2.5 h-2.5 text-amber-300" aria-hidden="true" />
                <span>{service.tag}</span>
              </span>
            )}
            {discountPercent > 0 && (
              <span className="inline-flex items-center bg-emerald-600/95 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-0.5 rounded-full shadow-xs">
                {discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Bottom-left Duration Pill */}
          <div className="absolute bottom-2 left-2.5 bg-white/90 backdrop-blur-md text-stone-800 text-[10.5px] font-medium px-2 py-0.5 rounded-full shadow-xs inline-flex items-center gap-1">
            <Clock className="w-3 h-3 text-[#581c3c]" aria-hidden="true" />
            <span>{service.durationMinutes} mins</span>
          </div>

          {/* Bottom-right Rating Pill */}
          <div className="absolute bottom-2 right-2.5 bg-white/95 backdrop-blur-md text-stone-900 text-[10.5px] font-semibold px-2 py-0.5 rounded-full shadow-xs inline-flex items-center gap-1">
            <Star
              className="w-3 h-3 fill-amber-400 text-amber-500"
              aria-hidden="true"
            />
            <span>{service.rating}</span>
            <span className="text-[10px] text-stone-500 font-normal">
              ({service.reviewsCount})
            </span>
          </div>
        </div>

        {/* Compact Card Body */}
        <div className="p-3.5 pb-2.5">
          <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#581c3c]">
            {service.categoryName}
          </span>

          <h3
            onClick={() => onViewDetails(service)}
            className="mt-0.5 font-serif text-sm sm:text-[15px] font-semibold text-stone-900 line-clamp-1 group-hover:text-[#581c3c] transition-colors cursor-pointer"
          >
            {service.title}
          </h3>

          <p className="mt-1 text-xs text-stone-500 line-clamp-1 leading-relaxed">
            {service.description}
          </p>
        </div>
      </div>

      {/* Compact Footer: Price & Book Button */}
      <div className="px-3.5 py-2.5 border-t border-stone-100 bg-white flex items-center justify-between gap-2">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-semibold text-stone-900">
              ₹{service.price.toLocaleString("en-IN")}
            </span>
            {service.originalPrice && (
              <span className="text-[11px] text-stone-400 line-through">
                ₹{service.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => onViewDetails(service)}
            className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#581c3c] hover:underline cursor-pointer"
          >
            <span>Details</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onBook(service)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#581c3c] hover:bg-[#481430] active:scale-[0.98] text-white text-xs font-medium tracking-wide shadow-sm shadow-[#581c3c]/15 transition-all cursor-pointer shrink-0"
        >
          <CalendarCheck className="w-3.5 h-3.5 text-rose-200" aria-hidden="true" />
          <span>Book</span>
        </button>
      </div>
    </article>
  );
};
