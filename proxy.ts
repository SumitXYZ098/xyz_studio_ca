import { NextResponse, type NextRequest } from "next/server";
import {
  GEO_COOKIE_NAME,
  GEO_OVERRIDE_COOKIE,
  resolveGeoLocation,
  serializeGeoCookie,
} from "@/lib/geo";
import { extractClientIp, lookupGeoFromIp } from "@/lib/ip-geo";

export function proxy(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const queryCity = searchParams.get("city");
  const queryRegion = searchParams.get("region");

  let rawCity = queryCity;
  let rawRegion = queryRegion;
  let rawCountry: string | null = null;

  if (!queryCity && !queryRegion) {
    const headerCity =
      request.headers.get("x-vercel-ip-city") ||
      request.headers.get("cf-ipcity") ||
      request.headers.get("x-geo-city");

    const headerRegion =
      request.headers.get("x-vercel-ip-country-region") ||
      request.headers.get("cf-region-code") ||
      request.headers.get("x-geo-region");

    const headerCountry =
      request.headers.get("x-vercel-ip-country") ||
      request.headers.get("cf-ipcountry") ||
      request.headers.get("x-geo-country");

    if (headerCity || headerRegion) {
      rawCity = headerCity;
      rawRegion = headerRegion;
      rawCountry = headerCountry;
    } else if (headerCountry && headerCountry.trim().toUpperCase() !== "CA") {
      rawCountry = headerCountry;
    } else {
      const clientIp = extractClientIp(request.headers);
      const ipGeo = lookupGeoFromIp(clientIp);
      if (ipGeo) {
        rawCity = ipGeo.city ?? null;
        rawRegion = ipGeo.region ?? null;
        rawCountry = headerCountry ?? ipGeo.country;
      } else {
        rawCountry = headerCountry;
      }
    }
  }

  const resolved = resolveGeoLocation({
    rawCity,
    rawRegion,
    rawCountry,
  });

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-xyz-city", resolved.city);
  requestHeaders.set("x-xyz-prov", resolved.prov);
  requestHeaders.set("x-xyz-slug", resolved.slug);
  if (resolved.detectedCity) {
    requestHeaders.set("x-xyz-detected-city", resolved.detectedCity);
  }

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  response.cookies.set(GEO_COOKIE_NAME, serializeGeoCookie(resolved), {
    path: "/",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
  });

  if (request.cookies.has(GEO_OVERRIDE_COOKIE)) {
    response.cookies.delete(GEO_OVERRIDE_COOKIE);
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|assets|favicon.ico|icon.png|apple-icon.png|robots.txt|sitemap.xml).*)",
  ],
};
