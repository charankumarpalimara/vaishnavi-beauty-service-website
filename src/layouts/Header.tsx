import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  MapPin,
  Search,
  Layers,
  Home,
  X,
  ChevronDown,
  User,
} from "lucide-react";
import { AppLink as Link } from "@/shared/components/AppLink";
import { LocationModal } from "@/shared/components/LocationModal";
import { CartItem } from "@/shared/types";

interface HeaderProps {
  cart: CartItem[];
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenLogin?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  onOpenLogin,
}) => {
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const locationContainerRef = useRef<HTMLDivElement>(null);
  const [selectedLocation, setSelectedLocation] = useState<string>(() => {
    try {
      return localStorage.getItem("vaishnavi_selected_location") || "Bachupally";
    } catch {
      return "Bachupally";
    }
  });

  const handleSelectLocation = (location: string) => {
    setSelectedLocation(location);
    try {
      localStorage.setItem("vaishnavi_selected_location", location);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isLocationModalOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (
        locationContainerRef.current &&
        !locationContainerRef.current.contains(e.target as Node)
      ) {
        setIsLocationModalOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isLocationModalOpen]);

  const isCategories = pathname.startsWith("/categories");

  return (
    <header
      className={`sticky top-0 z-30 bg-white/95 backdrop-blur-lg transition-all duration-200 ${isScrolled
        ? "shadow-sm border-b border-stone-200/90"
        : "border-b border-stone-200/60"
        }`}
    >
      {/* Subtle Brand Accent Line */}
      <div
        aria-hidden="true"
        className="h-0.5 w-full bg-gradient-to-r from-[#581c3c] via-rose-400 to-amber-300"
      />

      {/* Main Header Row */}
      <div className="w-full px-3 sm:px-5 lg:px-8 py-2.5 sm:py-3">
        <div className="flex items-center justify-between gap-3 lg:gap-6">
          {/* Left: Brand Logo + Location Selector */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <Link href="/" className="flex items-center group shrink-0">
              <img
                src="/logo-brand.png"
                alt="Vaishnavi Beauty Services"
                className="h-11 sm:h-13 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </Link>

            <span
              aria-hidden="true"
              className="hidden sm:block h-7 w-px bg-stone-200/90"
            />

            {/* Location Selector */}
            <div ref={locationContainerRef} className="relative hidden sm:block shrink-0">
              <button
                type="button"
                onClick={() => setIsLocationModalOpen((prev) => !prev)}
                aria-expanded={isLocationModalOpen}
                className="inline-flex items-center gap-2 py-1 transition-all text-left cursor-pointer group"
                aria-label={`Change location, currently ${selectedLocation}`}
              >
                <MapPin
                  className="w-4 h-4 text-[#581c3c] group-hover:scale-110 transition-transform shrink-0"
                  aria-hidden="true"
                />
                <div className="flex flex-col leading-tight">
                  <span className="text-[9.5px] uppercase tracking-[0.14em] text-stone-400 font-medium">
                    Location
                  </span>
                  <span className="text-xs sm:text-[13px] font-semibold text-stone-800 group-hover:text-[#581c3c] border-b border-dashed border-stone-300 group-hover:border-[#581c3c]/50 transition-colors max-w-[135px] truncate pb-0.5">
                    {selectedLocation}
                  </span>
                </div>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-stone-400 group-hover:text-[#581c3c] transition-transform duration-150 shrink-0 ${
                    isLocationModalOpen ? "rotate-180 text-[#581c3c]" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <LocationModal
                isOpen={isLocationModalOpen}
                selectedLocation={selectedLocation}
                onSelectLocation={handleSelectLocation}
                onClose={() => setIsLocationModalOpen(false)}
              />
            </div>
          </div>

          {/* Center Search Bar */}
          <div className="hidden md:flex flex-1 max-w-lg">
            <div className="relative w-full group">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label="Search beauty services"
                placeholder="Search saree draping, bridal makeup, facial..."
                className="w-full pl-11 pr-10 py-2.5 text-xs sm:text-sm bg-stone-50/90 hover:bg-stone-100/70 focus:bg-white border border-stone-200/90 focus:border-stone-300 rounded-lg outline-none focus:outline-none shadow-2xs transition-all placeholder:text-stone-400 text-stone-800"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-stone-400 hover:text-stone-700 hover:bg-stone-200/70 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Right Action Cluster */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#581c3c] hover:bg-[#481430] rounded-lg shadow-xs shadow-[#581c3c]/20 transition-all cursor-pointer"
              aria-label="Login"
            >
              <User className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              <span>Login</span>
            </button>
          </div>
        </div>

        {/* Mobile Quick Nav & Search */}
        <div className="mt-2.5 flex items-center gap-2 md:hidden">
          <div className="relative flex-1">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search beauty services"
              placeholder="Search services..."
              className="w-full pl-9 pr-8 py-2 text-xs bg-stone-50 focus:bg-white border border-stone-200 focus:border-stone-300 rounded-lg outline-none focus:outline-none placeholder:text-stone-400 text-stone-800"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <Link
            href={isCategories ? "/" : "/categories"}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium bg-stone-50 text-stone-700 border border-stone-200 hover:bg-stone-100 transition-colors shrink-0"
          >
            {isCategories ? (
              <>
                <Home className="w-3.5 h-3.5 text-[#581c3c]" aria-hidden="true" />
                <span>Services</span>
              </>
            ) : (
              <>
                <Layers className="w-3.5 h-3.5 text-[#581c3c]" aria-hidden="true" />
                <span>Categories</span>
              </>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};
