import type { Metadata } from "next";
import { SITE_CONFIG } from "./site-config";

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  noindex?: boolean;
  type?: "website" | "article";
}

export function buildMetadata({
  title,
  description,
  path,
  ogImage,
  noindex = false,
  type = "website",
}: PageSeoInput): Metadata {
  const normalizedPath = path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`;
  const canonicalUrl = `${SITE_CONFIG.domain}${normalizedPath}`;
  const imageUrl = ogImage
    ? ogImage.startsWith("http")
      ? ogImage
      : `${SITE_CONFIG.domain}${ogImage}`
    : `${SITE_CONFIG.domain}/assets/og/HomeD.jpg`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-CA": canonicalUrl,
        "x-default": canonicalUrl,
      },
    },
    openGraph: {
      type,
      siteName: SITE_CONFIG.brandName,
      title,
      description,
      url: canonicalUrl,
      locale: "en_CA",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export function getOrganizationSchema() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_CONFIG.domain}/#org`,
    name: SITE_CONFIG.brandName,
    url: `${SITE_CONFIG.domain}/`,
    logo: `${SITE_CONFIG.domain}/assets/logo.png`,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.region,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.country,
    },
    areaServed: [{ "@type": "Country", name: "Canada" }],
    knowsAbout: [
      "Website development",
      "Mobile app development",
      "SEO",
      "Local SEO",
      "Answer engine optimization",
      "Generative engine optimization",
      "Social media marketing",
      "Google Ads",
      "Meta Ads",
      "LinkedIn Ads",
      "TikTok Ads",
    ],
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.domain}${item.path === "/" ? "/" : `${item.path.replace(/\/+$/, "")}/`}`,
    })),
  };
}

export function getFaqSchema(faqs: readonly { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}
