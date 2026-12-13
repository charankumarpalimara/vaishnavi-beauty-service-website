import { apiClient } from "@/shared/api/apiClient";
import { HeroBanner } from "@/shared/types";

export const DEFAULT_HERO_BANNERS: HeroBanner[] = [
  {
    id: "banner-web-1",
    title: "Wedding Season Bridal Glow",
    subtitle:
      "Signature HD Muhurtham Bridal Makeup & Saree Draping with Complimentary Hair Poola Jada.",
    badge: "Grand Bridal Offer",
    discountText: "Save 30%",
    imageUrl:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80",
    linkUrl: "/#packages",
    buttonText: "Explore Packages",
    displayOrder: 1,
    isActive: true,
  },
  {
    id: "banner-web-2",
    title: "Flawless Saree Draping at Doorstep",
    subtitle:
      "Specialist Box Pleats, Mermaid & South Indian Bridal Silks styling by Anusha in Hyderabad.",
    badge: "Specialist Service",
    discountText: "Starts ₹399",
    imageUrl:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1400&q=80",
    linkUrl: "/#saree",
    buttonText: "Book Draping",
    displayOrder: 2,
    isActive: true,
  },
  {
    id: "banner-web-3",
    title: "Glow Facials & Party Ready Trio",
    subtitle:
      "Hygienic single-use kits with MAC, Kryolan & Lotus herbals brought right to your home.",
    badge: "Doorstep Salon",
    discountText: "4.94 ★ Rated",
    imageUrl:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1400&q=80",
    linkUrl: "/#facial",
    buttonText: "Book Home Service",
    displayOrder: 3,
    isActive: true,
  },
];

export const heroBannersService = {
  async getWebHeroBanners(): Promise<HeroBanner[]> {
    try {
      const res = await apiClient.get<HeroBanner[]>("/api/user/banners", {
        platform: "web",
        screen: "web_hero",
      });
      const list = Array.isArray(res.data) ? res.data : [];
      const active = list
        .filter((b) => b.isActive !== false && Boolean(b.imageUrl))
        .sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
      return active.length > 0 ? active : DEFAULT_HERO_BANNERS;
    } catch {
      return DEFAULT_HERO_BANNERS;
    }
  },
};
