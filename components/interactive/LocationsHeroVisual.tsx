"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useGeo } from "@/components/providers/GeoProvider";
import { findTargetCity } from "@/lib/geo";

const LOCATION_IMAGES: Record<string, { src: string; alt: string }> = {
  BC: {
    src: "/assets/local-seo-3d.jpg",
    alt: "3D British Columbia location pin showcase",
  },
  ON: {
    src: "/assets/performance-marketing-3d.jpg",
    alt: "3D Ontario digital growth showcase",
  },
  AB: {
    src: "/assets/google-ads-3d.jpg",
    alt: "3D Alberta digital marketing showcase",
  },
  all: {
    src: "/assets/about-hero-3d.jpg",
    alt: "3D Canada-wide connected digital agency showcase",
  },
};

export function LocationsHeroVisual() {
  const searchParams = useSearchParams();
  const cityParam = searchParams.get("city");
  const { geo } = useGeo();

  const paramMatch = cityParam ? findTargetCity(cityParam) : null;
  const imageKey = paramMatch
    ? paramMatch.prov
    : geo.source === "default" && !cityParam
      ? "all"
      : geo.prov;

  const active = LOCATION_IMAGES[imageKey] || LOCATION_IMAGES.all;

  return (
    <Image
      src={active.src}
      alt={active.alt}
      width={960}
      height={720}
      priority
      sizes="(max-width: 760px) 100vw, 430px"
      style={{
        width: "100%",
        height: "auto",
        display: "block",
        mixBlendMode: "lighten",
        maskImage: "radial-gradient(ellipse at center, black 62%, transparent 96%)",
        WebkitMaskImage: "radial-gradient(ellipse at center, black 62%, transparent 96%)",
      }}
    />
  );
}
