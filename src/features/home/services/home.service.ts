import { apiClient } from "@/shared/api/apiClient";
import { HeroBanner, ServiceCategory, ServiceItem } from "@/shared/types";

export interface DynamicSectionItem {
  title: string;
  description?: string;
  icon?: string;
  imageUrl?: string;
  badge?: string;
}

export interface SectionServicesPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface DynamicSection {
  id: string;
  key: string;
  title: string;
  subtitle?: string;
  badge?: string;
  description?: string;
  sectionType: string;
  platform: "web" | "mobile" | "both";
  imageUrl?: string;
  ctaText?: string;
  ctaLink?: string;
  serviceIds: string[];
  services?: ServiceItem[];
  servicesPagination?: SectionServicesPagination;
  items?: DynamicSectionItem[];
  priority?: number;
  displayOrder?: number;
  isActive: boolean;
}

export interface WebsiteHomeData {
  banners: HeroBanner[];
  categories: (ServiceCategory & { imageUrl?: string })[];
  services: ServiceItem[];
  sections?: DynamicSection[];
}

export interface WebsiteHomeQuery {
  page?: number;
  limit?: number;
  sectionServicesPage?: number;
  sectionServicesLimit?: number;
}

export const homeApiService = {
  async getWebsiteHome(query: WebsiteHomeQuery = {}): Promise<WebsiteHomeData> {
    const res = await apiClient.get<WebsiteHomeData>("/api/home/website", {
      page: query.page,
      limit: query.limit,
      sectionServicesPage: query.sectionServicesPage ?? 1,
      sectionServicesLimit: query.sectionServicesLimit ?? 10,
    });
    return res.data;
  },

  async getSectionServices(
    sectionId: string,
    query: { page?: number; limit?: number; all?: boolean } = {}
  ): Promise<ServiceItem[]> {
    const res = await apiClient.get<ServiceItem[]>(
      `/api/home/sections/${sectionId}/services`,
      {
        page: query.page,
        limit: query.limit,
        all: query.all,
      }
    );
    return Array.isArray(res.data) ? res.data : [];
  },
};
