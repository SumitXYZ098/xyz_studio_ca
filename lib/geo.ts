export type ProvinceCode = "BC" | "AB" | "ON";

export interface TargetCity {
  city: string;
  slug: string;
  prov: ProvinceCode;
  provName: string;
}

export interface ResolvedGeo {
  city: string;
  slug: string;
  prov: ProvinceCode;
  provName: string;
  detectedCity: string | null;
  isFallback: boolean;
  source: "manual" | "detected" | "province-fallback" | "default";
}

export const GEO_COOKIE_NAME = "xyz_geo";
export const GEO_OVERRIDE_COOKIE = "xyz_geo_override";

export const PROVINCE_NAMES: Record<ProvinceCode, string> = {
  BC: "British Columbia",
  AB: "Alberta",
  ON: "Ontario",
};

export const PROVINCE_DEFAULTS: Record<ProvinceCode, string> = {
  BC: "Vancouver",
  AB: "Calgary",
  ON: "Toronto",
};

const CITY_LIST_BY_PROVINCE: Record<ProvinceCode, readonly string[]> = {
  BC: [
    "Vancouver",
    "Surrey",
    "Burnaby",
    "Richmond",
    "Abbotsford",
    "Langley",
    "Coquitlam",
    "Delta",
    "Kelowna",
    "Victoria",
    "Kamloops",
    "Nanaimo",
    "New Westminster",
    "North Vancouver",
    "Maple Ridge",
    "Chilliwack",
    "White Rock",
    "Port Coquitlam",
    "Port Moody",
    "West Vancouver",
  ],
  AB: [
    "Calgary",
    "Edmonton",
    "Red Deer",
    "Lethbridge",
    "Airdrie",
    "St. Albert",
    "Medicine Hat",
    "Grande Prairie",
    "Spruce Grove",
    "Leduc",
    "Fort McMurray",
    "Cochrane",
    "Okotoks",
    "Chestermere",
    "Lloydminster",
    "Sherwood Park",
    "Camrose",
    "Canmore",
    "Wetaskiwin",
    "Brooks",
  ],
  ON: [
    "Toronto",
    "Mississauga",
    "Brampton",
    "Ottawa",
    "Hamilton",
    "London",
    "Markham",
    "Vaughan",
    "Richmond Hill",
    "Kitchener",
    "Waterloo",
    "Windsor",
    "Burlington",
    "Oakville",
    "Oshawa",
    "Whitby",
    "Ajax",
    "Pickering",
    "Guelph",
    "Barrie",
    "Cambridge",
    "Kingston",
    "Peterborough",
    "Niagara Falls",
    "St. Catharines",
  ],
};

export function toCitySlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const TARGET_CITIES: TargetCity[] = (
  Object.entries(CITY_LIST_BY_PROVINCE) as [ProvinceCode, readonly string[]][]
).flatMap(([prov, cities]) =>
  cities.map((city) => ({
    city,
    slug: toCitySlug(city),
    prov,
    provName: PROVINCE_NAMES[prov],
  }))
);

const CITY_ALIASES: Record<string, string> = {
  "st catharine": "st-catharines",
  "st catharines": "st-catharines",
  "saint catharines": "st-catharines",
  "st albert": "st-albert",
  "saint albert": "st-albert",
};

export function normalizeProvince(raw?: string | null): ProvinceCode | null {
  if (!raw) return null;
  const cleaned = raw.trim().toUpperCase().replace(/^CA-/, "");
  if (cleaned === "BC" || cleaned === "BRITISH COLUMBIA") return "BC";
  if (cleaned === "AB" || cleaned === "ALBERTA") return "AB";
  if (cleaned === "ON" || cleaned === "ONTARIO") return "ON";
  return null;
}

function normalizeCityKey(raw: string): string {
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    decoded = raw;
  }
  const normalized = decoded
    .trim()
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  const slugified = normalized.replace(/\s+/g, "-");
  return CITY_ALIASES[normalized] || slugified;
}

export function findTargetCity(
  rawCity?: string | null,
  preferredProv?: ProvinceCode | null
): TargetCity | null {
  if (!rawCity) return null;
  const key = normalizeCityKey(rawCity);
  if (!key) return null;

  if (preferredProv) {
    const exactInProv = TARGET_CITIES.find(
      (c) => c.slug === key && c.prov === preferredProv
    );
    if (exactInProv) return exactInProv;
  }

  return TARGET_CITIES.find((c) => c.slug === key) || null;
}

export function getProvinceDefaultCity(prov: ProvinceCode): TargetCity {
  const defaultName = PROVINCE_DEFAULTS[prov];
  return (
    TARGET_CITIES.find((c) => c.prov === prov && c.city === defaultName) ||
    TARGET_CITIES[0]
  );
}

export function resolveGeoLocation({
  rawCity,
  rawRegion,
  rawCountry,
  overrideCity,
}: {
  rawCity?: string | null;
  rawRegion?: string | null;
  rawCountry?: string | null;
  overrideCity?: string | null;
} = {}): ResolvedGeo {
  const cleanDetected = rawCity ? decodeCityHeader(rawCity) : null;
  const country = rawCountry ? rawCountry.trim().toUpperCase() : null;

  if (country && country !== "CA") {
    const defaultCity = getProvinceDefaultCity("BC");
    return {
      city: defaultCity.city,
      slug: defaultCity.slug,
      prov: defaultCity.prov,
      provName: defaultCity.provName,
      detectedCity: cleanDetected,
      isFallback: true,
      source: "default",
    };
  }

  const prov = normalizeProvince(rawRegion);

  if (overrideCity) {
    const manualMatch = findTargetCity(overrideCity, prov);
    if (manualMatch) {
      return {
        city: manualMatch.city,
        slug: manualMatch.slug,
        prov: manualMatch.prov,
        provName: manualMatch.provName,
        detectedCity: cleanDetected,
        isFallback: false,
        source: "manual",
      };
    }
  }

  const detectedMatch = findTargetCity(cleanDetected, prov);
  if (detectedMatch) {
    return {
      city: detectedMatch.city,
      slug: detectedMatch.slug,
      prov: detectedMatch.prov,
      provName: detectedMatch.provName,
      detectedCity: cleanDetected,
      isFallback: false,
      source: "detected",
    };
  }

  if (prov) {
    const fallback = getProvinceDefaultCity(prov);
    return {
      city: fallback.city,
      slug: fallback.slug,
      prov: fallback.prov,
      provName: fallback.provName,
      detectedCity: cleanDetected,
      isFallback: true,
      source: "province-fallback",
    };
  }

  const defaultCity = getProvinceDefaultCity("BC");
  return {
    city: defaultCity.city,
    slug: defaultCity.slug,
    prov: defaultCity.prov,
    provName: defaultCity.provName,
    detectedCity: cleanDetected,
    isFallback: true,
    source: "default",
  };
}

function decodeCityHeader(raw: string): string {
  try {
    return decodeURIComponent(raw).trim();
  } catch {
    return raw.trim();
  }
}

export function serializeGeoCookie(geo: ResolvedGeo): string {
  return encodeURIComponent(
    JSON.stringify({
      city: geo.city,
      slug: geo.slug,
      prov: geo.prov,
      provName: geo.provName,
      detectedCity: geo.detectedCity,
      isFallback: geo.isFallback,
      source: geo.source,
    })
  );
}

export function parseGeoCookie(raw?: string | null): ResolvedGeo | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw));
    if (parsed && typeof parsed.city === "string" && typeof parsed.prov === "string") {
      const prov = normalizeProvince(parsed.prov) || "BC";
      return {
        city: parsed.city,
        slug: typeof parsed.slug === "string" ? parsed.slug : toCitySlug(parsed.city),
        prov,
        provName: PROVINCE_NAMES[prov],
        detectedCity:
          typeof parsed.detectedCity === "string" ? parsed.detectedCity : null,
        isFallback: Boolean(parsed.isFallback),
        source: parsed.source || "default",
      };
    }
  } catch {
    return null;
  }
  return null;
}
