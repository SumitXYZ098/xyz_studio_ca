import {
  PROVINCE_NAMES,
  TARGET_CITIES,
  type ProvinceCode,
} from "@/lib/geo";

export interface ProvinceLocations {
  id: Lowercase<ProvinceCode>;
  code: ProvinceCode;
  label: string;
  cities: string[];
  mode: string;
}

const MODE_BY_PROVINCE: Record<ProvinceCode, string> = {
  BC: "In person or remote",
  ON: "Remote, over video calls",
  AB: "Remote, over video calls",
};

export const LOCATION_PROVINCES: ProvinceLocations[] = (
  ["BC", "ON", "AB"] as ProvinceCode[]
).map((code) => ({
  id: code.toLowerCase() as Lowercase<ProvinceCode>,
  code,
  label: PROVINCE_NAMES[code],
  cities: TARGET_CITIES.filter((c) => c.prov === code).map((c) => c.city),
  mode: MODE_BY_PROVINCE[code],
}));

export const LOCATION_SERVICE_LINKS = [
  {
    label: "Website development",
    href: "/services/website-development",
    areaPrefix: "website-development",
  },
  {
    label: "Mobile app development",
    href: "/services/mobile-app-development",
    areaPrefix: "mobile-app-development",
  },
  {
    label: "SEO",
    href: "/services/seo",
    areaPrefix: "seo",
  },
  {
    label: "Local SEO",
    href: "/services/seo/local-seo",
    areaPrefix: "local-seo",
  },
  {
    label: "Social media marketing",
    href: "/services/social-media-marketing",
    areaPrefix: "social-media",
  },
  {
    label: "Google Ads",
    href: "/services/performance-marketing/google-ads",
    areaPrefix: "google-ads",
  },
  {
    label: "Meta Ads",
    href: "/services/performance-marketing/meta-ads",
    areaPrefix: "meta-ads",
  },
  {
    label: "Performance marketing",
    href: "/services/performance-marketing",
    areaPrefix: "performance-marketing",
  },
] as const;
