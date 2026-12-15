"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Phone,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { Header } from "@/layouts/Header";
import { Hero, DynamicSections, WhyChooseUs, GallerySection, ReviewsSection, FaqSection, homeApiService, DEFAULT_HERO_BANNERS, DynamicSection } from "@/features/home";
import { CategoryStrip, ServicesSection, ServiceDetailsModal } from "@/features/catalog";
import { CartDrawer } from "@/features/cart";
import { BookingModal } from "@/features/booking";
import { Toast } from "@/shared/components/Toast";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { ScrollToTopButton } from "@/shared/components/ScrollToTopButton";
import { Footer } from "@/layouts/Footer";
import { MobileStickyBar } from "@/layouts/MobileStickyBar";
import { SERVICES, CATEGORIES, BUSINESS_INFO } from "@/features/catalog/data/servicesData";
import { ServiceItem, CartItem, ServiceCategory, HeroBanner } from "@/shared/types";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);
  const [toastMessage, setToastMessage] = useState("");
  const [isToastVisible, setIsToastVisible] = useState(false);

  // Dynamic banners, categories, services & sections from /api/home/website
  const [allBanners, setAllBanners] = useState<HeroBanner[]>(DEFAULT_HERO_BANNERS);
  const [allServices, setAllServices] = useState<ServiceItem[]>(SERVICES);
  const [allCategories, setAllCategories] = useState<ServiceCategory[]>(CATEGORIES);
  const [allSections, setAllSections] = useState<DynamicSection[]>([]);

  useEffect(() => {
    let active = true;
    homeApiService
      .getWebsiteHome({
        sectionServicesPage: 1,
        sectionServicesLimit: 10,
      })
      .then((data) => {
        if (!active || !data) return;

        if (Array.isArray(data.banners) && data.banners.length > 0) {
          const activeBanners = data.banners
            .filter((b) => b.isActive !== false && Boolean(b.imageUrl))
            .sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
          if (activeBanners.length > 0) {
            setAllBanners(activeBanners);
          }
        }

        if (Array.isArray(data.categories) && data.categories.length > 0) {
          const normalizedCategories: ServiceCategory[] = data.categories.map((cat) => ({
            ...cat,
            image: cat.image || cat.imageUrl,
          }));
          setAllCategories([
            {
              id: "all",
              name: "All Services",
              image: CATEGORIES[0]?.image,
              description: "Browse all salon, bridal and grooming services",
            },
            ...normalizedCategories.filter((c) => c.id !== "all"),
          ]);
        }

        if (Array.isArray(data.services) && data.services.length > 0) {
          setAllServices(data.services);
        }

        if (Array.isArray(data.sections)) {
          setAllSections(data.sections);
        }
      })
      .catch(() => {
        // Fallback to initial static catalog/banners if API is unreachable
      });

    return () => {
      active = false;
    };
  }, []);

  // Sync category from URL parameter if present
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get("category");
      if (catParam) {
        setSelectedCategory(catParam);
        setTimeout(() => {
          const el = document.getElementById("services-section");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, []);

  // Cart operations
  const handleAddToCart = (service: ServiceItem) => {
    setToastMessage(`Added "${service.title}" to cart`);
    setIsToastVisible(true);
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.service.id === service.id);
      if (existing) {
        return prevCart.map((item) =>
          item.service.id === service.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { service, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (serviceId: string) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.service.id === serviceId);
      if (!existing) return prevCart;
      if (existing.quantity === 1) {
        return prevCart.filter((item) => item.service.id !== serviceId);
      }
      return prevCart.map((item) =>
        item.service.id === serviceId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
    });
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const getQuantityInCart = (serviceId: string) => {
    const item = cart.find((i) => i.service.id === serviceId);
    return item ? item.quantity : 0;
  };

  const handleBookDirect = (service: ServiceItem) => {
    if (getQuantityInCart(service.id) === 0) {
      handleAddToCart(service);
    }
    setActiveModalService(null);
    setIsBookingOpen(true);
  };

  // Filtered services
  const filteredServices = useMemo(() => {
    return allServices.filter((service) => {
      const matchesCategory =
        selectedCategory === "all" || service.categoryId === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.categoryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.inclusions.some((inc) =>
          inc.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [allServices, selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-900 selection:bg-rose-200 selection:text-[#581c3c]">
      {/* 1. Header */}
      <Header
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="flex-1 pb-20 lg:pb-0">
        {/* 2. Hero Section */}
        <Hero
          banners={allBanners}
          onSelectCategory={(id) => {
            setSelectedCategory(id);
            const el = document.getElementById("services-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          selectedCategory={selectedCategory}
          categories={allCategories}
          onBookNow={() => {
            if (cart.length === 0) {
              const el = document.getElementById("services-section");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            } else {
              setIsBookingOpen(true);
            }
          }}
        />

        {/* 2.5. Highlighted Service Categories */}
        <ScrollReveal>
          <CategoryStrip
            categories={allCategories}
            selectedCategory={selectedCategory}
            onSelectCategory={(id) => {
              setSelectedCategory(id);
              const el = document.getElementById("services-section");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
          />
        </ScrollReveal>

        {/* 2.8. Dynamic Admin Sections */}
        <DynamicSections
          sections={allSections}
          allServices={allServices}
          onBookService={handleBookDirect}
          onViewDetails={setActiveModalService}
        />

        {/* 3. Main Services Catalog */}
        {/* <ScrollReveal>
          <ServicesSection
            categories={allCategories}
            services={filteredServices}
            selectedCategory={selectedCategory}
            searchQuery={searchQuery}
            onSelectCategory={setSelectedCategory}
            onResetFilters={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            onBookService={handleBookDirect}
            onViewDetails={setActiveModalService}
          />
        </ScrollReveal> */}

        {/* 4. Consultation & Custom Bridal Booking Banner */}
        <ScrollReveal>
          <section className="relative overflow-hidden py-14 sm:py-16 bg-gradient-to-br from-[#4a1232] via-[#581c3c] to-[#2b091d] text-white">
            {/* Ambient Gradient Glow Orbs */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-20 w-80 h-80 rounded-full bg-rose-500/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 rounded-full bg-amber-400/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/3 w-72 h-72 rounded-full bg-fuchsia-500/20 blur-3xl"
            />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl space-y-4 text-center md:text-left">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-amber-300 text-xs font-medium border border-amber-300/30">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> Direct Artist Booking
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium font-serif leading-tight bg-gradient-to-r from-white via-rose-100 to-amber-200 bg-clip-text text-transparent">
                  Plan Your Bridal &amp; Event Beauty with Anusha
                </h2>
                <p className="text-xs sm:text-sm text-rose-100/90 leading-relaxed font-normal">
                  Have a wedding, sangeet, or family event coming up? We take advance slot reservations for brides, bridesmaids, and group saree draping across Hyderabad.
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
                  <a
                    href={`tel:${BUSINESS_INFO.phone1.replace(/\s+/g, "")}`}
                    className="px-5 py-2.5 bg-gradient-to-r from-amber-300 to-amber-400 hover:from-amber-200 hover:to-amber-300 text-[#3b0d26] font-semibold text-xs sm:text-sm rounded-lg shadow-md shadow-black/20 flex items-center gap-2 transition-all"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" /> Call {BUSINESS_INFO.phone1}
                  </a>

                  <a
                    href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                      "Hello Anusha, I would like to check availability for an upcoming event."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-medium text-xs sm:text-sm rounded-lg flex items-center gap-2 transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-300" aria-hidden="true" /> WhatsApp Anusha
                  </a>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* 5. Bridal & Styling Portfolio Gallery */}
        <ScrollReveal>
          <GallerySection />
        </ScrollReveal>

        {/* 6. Why Choose Us (Urban Company standard) */}
        <ScrollReveal>
          <WhyChooseUs />
        </ScrollReveal>

        {/* 7. Customer Reviews */}
        <ScrollReveal>
          <ReviewsSection />
        </ScrollReveal>

        {/* 8. FAQs */}
        <ScrollReveal>
          <FaqSection />
        </ScrollReveal>
      </main>

      <ScrollToTopButton />

      {/* 9. Footer */}
      <Footer
        onSelectCategory={(id) => {
          setSelectedCategory(id);
          const el = document.getElementById("services-section");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* 10. Mobile Sticky Action Bar */}
      <MobileStickyBar
        cart={cart}
        onOpenCart={() => setIsCartOpen(true)}
        onBookNow={() => {
          if (cart.length === 0) {
            const el = document.getElementById("services-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          } else {
            setIsBookingOpen(true);
          }
        }}
      />

      {/* 11. Modals */}
      <ServiceDetailsModal
        service={activeModalService}
        onClose={() => setActiveModalService(null)}
        quantityInCart={activeModalService ? getQuantityInCart(activeModalService.id) : 0}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        onBookDirect={handleBookDirect}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onProceedToBooking={() => {
          setIsCartOpen(false);
          setIsBookingOpen(true);
        }}
      />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        cart={
          cart.length > 0
            ? cart
            : [
              {
                service: SERVICES[0],
                quantity: 1,
              },
            ]
        }
      />

      {/* 12. Toast Notifications */}
      <Toast
        message={toastMessage}
        isVisible={isToastVisible}
        onClose={() => setIsToastVisible(false)}
        onViewCart={() => setIsCartOpen(true)}
      />
    </div>
  );
}
