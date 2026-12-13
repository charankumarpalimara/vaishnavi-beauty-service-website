import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, MapPin, Navigation, Search, X } from "lucide-react";

const POPULAR_LOCATIONS = [
  "Bachupally",
  "Bahadurpally",
  "Miyapur",
  "Nizampet",
  "Pragathi Nagar",
  "Kukatpally",
  "Kompally",
  "Kondapur",
  "Madhapur",
  "Bowenpally",
  "Gachibowli",
  "Alwal",
];

interface LocationModalProps {
  isOpen: boolean;
  selectedLocation: string;
  onSelectLocation: (location: string) => void;
  onClose: () => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({
  isOpen,
  selectedLocation,
  onSelectLocation,
  onClose,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setQuery("");
    const frame = requestAnimationFrame(() => inputRef.current?.focus());

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const filteredLocations = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return POPULAR_LOCATIONS;
    return POPULAR_LOCATIONS.filter((loc) =>
      loc.toLowerCase().includes(trimmed)
    );
  }, [query]);

  if (!isOpen) return null;

  const trimmedQuery = query.trim();
  const hasExactMatch = POPULAR_LOCATIONS.some(
    (loc) => loc.toLowerCase() === trimmedQuery.toLowerCase()
  );

  const handleChoose = (loc: string) => {
    const clean = loc.trim();
    if (!clean) return;
    onSelectLocation(clean);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trimmedQuery) {
      handleChoose(
        filteredLocations.length === 1 && !hasExactMatch
          ? trimmedQuery
          : filteredLocations[0] || trimmedQuery
      );
    }
  };

  return (
    <div
      role="dialog"
      aria-labelledby={titleId}
      className="absolute left-0 top-full mt-2 z-50 w-[min(92vw,360px)] rounded-2xl bg-white p-4 text-stone-900 shadow-2xl border border-stone-200/90"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#581c3c]/10 text-[#581c3c] flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h2
              id={titleId}
              className="text-sm font-semibold text-stone-900 font-serif leading-tight"
            >
              Select Your Location
            </h2>
            <p className="text-[11px] text-stone-500">
              Doorstep beauty services in Hyderabad
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close location selector"
          className="p-1 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Search / Enter Location Input */}
      <form onSubmit={handleSubmit} className="mt-3">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 pointer-events-none"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search or enter your area"
            placeholder="Search or enter area (e.g. Bachupally...)"
            className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-stone-50 focus:bg-white border border-stone-200 focus:border-[#581c3c] focus:ring-2 focus:ring-[#581c3c]/15 rounded-xl outline-hidden transition-all placeholder:text-stone-400 text-stone-800"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear location search"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full text-stone-400 hover:text-stone-700 cursor-pointer"
            >
              <X className="w-3 h-3" aria-hidden="true" />
            </button>
          )}
        </div>

        {trimmedQuery && !hasExactMatch && (
          <button
            type="submit"
            className="mt-2 w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#581c3c] hover:bg-[#481430] text-white text-xs font-medium transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5 truncate">
              <Navigation className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
              <span className="truncate">Use &ldquo;{trimmedQuery}&rdquo;</span>
            </span>
            <span className="text-[11px] text-rose-100 shrink-0">Select</span>
          </button>
        )}
      </form>

      {/* Area List */}
      <div className="mt-3">
        <div className="text-[10px] font-medium uppercase tracking-wider text-stone-400 mb-1.5">
          {trimmedQuery ? "Matching Areas" : "Popular Service Areas"}
        </div>

        {filteredLocations.length > 0 ? (
          <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto pr-0.5">
            {filteredLocations.map((loc) => {
              const isSelected =
                loc.toLowerCase() === selectedLocation.toLowerCase();
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => handleChoose(loc)}
                  className={`flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg text-left text-xs border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#581c3c]/8 border-[#581c3c] text-[#581c3c] font-medium"
                      : "bg-stone-50/70 border-stone-200/80 text-stone-700 hover:bg-stone-100 hover:border-stone-300"
                  }`}
                >
                  <span className="truncate">{loc}</span>
                  {isSelected && (
                    <Check
                      className="w-3 h-3 text-[#581c3c] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-xs text-stone-500 py-2.5 text-center bg-stone-50 rounded-xl border border-stone-200/70">
            No preset area matched. Press Enter or click above to use &ldquo;{trimmedQuery}&rdquo;.
          </p>
        )}
      </div>
    </div>
  );
};
