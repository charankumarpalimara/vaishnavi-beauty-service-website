import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  Sparkles,
  MapPin,
  Phone,
  Search,
  Layers,
  Home,
  X,
  Clock,
  ChevronDown,
  User,
} from "lucide-react";
import { AppLink as Link } from "@/shared/components/AppLink";
import { LocationModal } from "@/shared/components/LocationModal";
import { BUSINESS_INFO } from "@/features/catalog/data/servicesData";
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

  const phoneHref = `tel:${BUSINESS_INFO.phone1.replace(/\s+/g, "")}`;

  return (
    <header
      className={`sticky top-0 z-30 transition-all duration-200 ${isScrolled
        ? "bg-white/95 backdrop-blur-lg shadow-sm border-b border-stone-200/90"
        : "bg-white/90 backdrop-blur-md border-b border-stone-200/60"
        }`}
    >
      {/* Top Announcement Ribbon */}
      <div className="bg-gradient-to-r from-[#4a1532] via-[#581c3c] to-[#682348] text-white text-[11px] sm:text-xs">
        <div className="w-full px-3 sm:px-5 lg:px-6 py-1.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center gap-1.5 font-medium text-amber-300 shrink-0">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Doorstep Salon</span>
            </span>
            <span className="hidden sm:inline text-rose-200/40" aria-hidden="true">
              •
            </span>
            <span className="hidden sm:inline text-rose-100/90 truncate">
              Saree Draping • HD Bridal Makeup • Hairstyling • Facials
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1 text-rose-100/85">
              <Clock className="w-3 h-3 text-amber-300/90" aria-hidden="true" />
              <span>9 AM – 8:30 PM</span>
            </span>
            <span className="hidden md:inline text-rose-200/40" aria-hidden="true">
              |
            </span>
            <span className="hidden lg:inline-flex items-center gap-1 text-rose-100/85">
              <MapPin className="w-3 h-3 text-amber-300/90" aria-hidden="true" />
              <span>Bahadurpally &amp; Nearby</span>
            </span>
            <a
              href={phoneHref}
              className="inline-flex items-center gap-1 font-medium text-white hover:text-amber-200 transition-colors"
            >
              <Phone className="w-3 h-3 text-amber-300" aria-hidden="true" />
              <span>{BUSINESS_INFO.phone1}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="w-full px-3 sm:px-5 lg:px-6 py-3">
        <div className="flex items-center justify-between gap-3 lg:gap-6">
          {/* Left: Brand Logo + Location Selector */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {/* Brand Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
            >
              <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white border border-stone-200/90 p-1 shadow-2xs group-hover:border-[#581c3c]/40 transition-colors">
                <img
                  src="/logo.png"
                  alt="Vaishnavi Beauty Services"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-lg sm:text-[22px] font-normal tracking-[0.06em] font-serif leading-none bg-gradient-to-r from-[#4a1532] via-[#6e244c] to-[#4a1532] bg-clip-text text-transparent group-hover:from-[#581c3c] group-hover:to-[#8b3260] transition-all">
                  VAISHNAVI
                </span>
                <div className="flex items-center gap-1.5 mt-1 leading-none">
                  <span className="text-[9.5px] sm:text-[10.5px] font-medium tracking-[0.16em] text-stone-500 uppercase">
                    Beauty Services
                  </span>
                  {/* <span className="w-1 h-1 rounded-full bg-amber-500/80 shrink-0" aria-hidden="true" /> */}
                  {/* <span className="text-[10px] sm:text-[11px] font-serif italic text-[#7a2e55] tracking-wide">
                  By Anusha
                </span> */}
                </div>
              </div>
            </Link>


            {/* Location Selector */}
            <div ref={locationContainerRef} className="relative hidden sm:block shrink-0">
              <button
                type="button"
                onClick={() => setIsLocationModalOpen((prev) => !prev)}
                aria-expanded={isLocationModalOpen}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl  transition-all text-left cursor-pointer group"
                aria-label={`Change location, currently ${selectedLocation}`}
              >
                <MapPin className="w-4 h-4 text-[#581c3c] shrink-0" aria-hidden="true" />
                <div className="flex flex-col leading-tight">
                  <span className="text-[10px] uppercase tracking-wider text-stone-400 font-medium">
                    Location
                  </span>
                  <span className="text-xs font-semibold text-stone-800 group-hover:text-[#581c3c] transition-colors max-w-[130px] truncate">
                    {selectedLocation}
                  </span>
                </div>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-stone-400 group-hover:text-[#581c3c] transition-transform duration-150 shrink-0 ${isLocationModalOpen ? "rotate-180 text-[#581c3c]" : ""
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

          {/* Desktop Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label="Search beauty services"
                placeholder="Search saree draping, bridal makeup, facial..."
                className="w-full pl-10 pr-9 py-2 text-xs sm:text-sm bg-stone-100/90 hover:bg-stone-100 focus:bg-white border border-stone-200/90 focus:border-[#581c3c] focus:ring-2 focus:ring-[#581c3c]/15 rounded-md outline-hidden transition-all placeholder:text-stone-400 text-stone-800"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-200/70 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-stone-700 bg-stone-100/90 hover:bg-stone-200/80 border border-stone-200/90 rounded-full transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#581c3c]" aria-hidden="true" />
              <span className="hidden xl:inline">Call Now</span>
            </a>

            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#581c3c] bg-[#581c3c]/8 hover:bg-[#581c3c]/15 border border-[#581c3c]/20 rounded-full transition-colors cursor-pointer"
              aria-label="Login"
            >
              <User className="w-3.5 h-3.5 text-[#581c3c]" aria-hidden="true" />
              <span className="hidden sm:inline">Login</span>
            </button>
          </div>
        </div>

        {/* Mobile Quick Nav & Search */}
        <div className="mt-2.5 flex items-center gap-2 md:hidden">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search beauty services"
              placeholder="Search services..."
              className="w-full pl-8.5 pr-8 py-2 text-xs bg-stone-100/90 focus:bg-white border border-stone-200 rounded-full outline-hidden focus:border-[#581c3c] placeholder:text-stone-400 text-stone-800"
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
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium bg-stone-100 text-stone-700 border border-stone-200 hover:bg-stone-200/80 transition-colors shrink-0"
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
