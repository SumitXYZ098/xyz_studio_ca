import { headers } from "next/headers";
import { resolveGeoLocation, type ResolvedGeo } from "@/lib/geo";
import { extractClientIp, lookupGeoFromIp } from "@/lib/ip-geo";

export async function getServerGeo(): Promise<ResolvedGeo> {
  const hdrs = await headers();
  const xyzCity = hdrs.get("x-xyz-city");
  const xyzProv = hdrs.get("x-xyz-prov");
  if (xyzCity || xyzProv) {
    return resolveGeoLocation({
      rawCity: xyzCity,
      rawRegion: xyzProv,
    });
  }

  const cdnCity =
    hdrs.get("x-vercel-ip-city") ||
    hdrs.get("cf-ipcity") ||
    hdrs.get("x-geo-city");
  const cdnRegion =
    hdrs.get("x-vercel-ip-country-region") ||
    hdrs.get("cf-region-code") ||
    hdrs.get("x-geo-region");
  const cdnCountry =
    hdrs.get("x-vercel-ip-country") ||
    hdrs.get("cf-ipcountry") ||
    hdrs.get("x-geo-country");

  if (cdnCity || cdnRegion) {
    return resolveGeoLocation({
      rawCity: cdnCity,
      rawRegion: cdnRegion,
      rawCountry: cdnCountry,
    });
  }

  if (cdnCountry && cdnCountry.trim().toUpperCase() !== "CA") {
    return resolveGeoLocation({
      rawCountry: cdnCountry,
    });
  }

  const clientIp = extractClientIp(hdrs);
  const ipGeo = lookupGeoFromIp(clientIp);
  if (ipGeo) {
    return resolveGeoLocation({
      rawCity: ipGeo.city,
      rawRegion: ipGeo.region,
      rawCountry: cdnCountry ?? ipGeo.country,
    });
  }

  return resolveGeoLocation({});
}
