export const SITE_CONFIG = {
  brandName: "XYZ Studio",
  logoPrefix: "xyz",
  logoSuffix: "studio",
  domain: "https://thexyzstudio.ca",
  accent: "#F17C04",
  ink: "#15120F",
  email: "email@xyz.studio",
  privacyEmail: "email@xyz.studio",
  phoneDisplay: "+1 (844) 999-7836",
  phoneHref: "tel:+18449997836",
  address: {
    street: "515 W Pender St Unit 229",
    city: "Vancouver",
    region: "BC",
    postalCode: "V6B 1V5",
    country: "CA",
  },
  hours: "Mon–Fri, 9 am–6 pm Pacific",
  externalLinks: {
    googleBusinessProfile: "https://maps.app.goo.gl/JkdRnh5QFhEci9qo8",
    googleReviews: "https://maps.app.goo.gl/JkdRnh5QFhEci9qo8",
    googleMaps: "https://maps.app.goo.gl/JkdRnh5QFhEci9qo8",
    linkedin: "https://www.linkedin.com/company/xyzdotstudio/",
    instagram: "https://www.instagram.com/xyzstudioindia/",
    indiaSite: "https://xyz.studio",
  },
  partnerBadges: [
    "[Google Partner badge]",
    "[Meta Business Partner badge]",
    "[Shopify Partner badge]",
  ],
  googleRating: "4.9",
} as const;

export const NAV_SERVICES_COLUMNS = [
  {
    heading: "Project development →",
    href: "/services/project-development",
    items: [
      { label: "Website development", href: "/services/website-development" },
      { label: "Mobile app development", href: "/services/mobile-app-development" },
      { label: "Custom software & web apps", href: "/services/custom-software" },
    ],
  },
  {
    heading: "SEO →",
    href: "/services/seo",
    items: [
      { label: "Local SEO", href: "/services/seo/local-seo" },
      { label: "AEO & GEO (AI search)", href: "/services/seo/aeo-geo" },
    ],
  },
  {
    heading: "Social media (SMO) →",
    href: "/services/social-media-marketing",
    items: [
      { label: "Social media management", href: "/services/social-media-marketing/management" },
      { label: "Content creation", href: "/services/social-media-marketing/content-creation" },
    ],
  },
  {
    heading: "Performance marketing →",
    href: "/services/performance-marketing",
    items: [
      { label: "Google Ads", href: "/services/performance-marketing/google-ads" },
      { label: "Meta Ads", href: "/services/performance-marketing/meta-ads" },
      { label: "LinkedIn Ads", href: "/services/performance-marketing/linkedin-ads" },
      { label: "TikTok Ads", href: "/services/performance-marketing/tiktok-ads" },
      { label: "Landing pages & CRO", href: "/services/performance-marketing/landing-pages" },
    ],
  },
] as const;

export const NAV_INDUSTRIES = [
  { label: "Trades & home services", href: "/industries/trades-home-services" },
  { label: "Real estate", href: "/industries/real-estate" },
  { label: "Clinics & wellness", href: "/industries/clinics-wellness" },
  { label: "Restaurants & cafés", href: "/industries/restaurants-cafes" },
  { label: "Gyms & fitness", href: "/industries/gyms-fitness" },
  { label: "Professional services", href: "/industries/professional-services" },
  { label: "E-commerce & retail", href: "/industries/ecommerce-retail" },
  { label: "Startups & tech", href: "/industries/startups-tech" },
] as const;

export function localizeText(
  text: string,
  city = "Vancouver",
  prov = "BC"
): string {
  return text
    .replace(/\{\{\s*v\.city\s*\}\}/g, city)
    .replace(/\{\{\s*v\.prov\s*\}\}/g, prov);
}
