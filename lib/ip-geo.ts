import geoip from "geoip-lite";

function normalizeCandidateIp(raw: string): string | null {
  let candidate = raw.trim().replace(/^"|"$/g, "");
  if (!candidate) return null;

  // Strip IPv6 brackets e.g. [::1]:3000 -> ::1
  if (candidate.startsWith("[")) {
    const closeIdx = candidate.indexOf("]");
    if (closeIdx !== -1) {
      candidate = candidate.slice(1, closeIdx);
    }
  } else if (candidate.includes(".") && candidate.includes(":")) {
    // Strip port from IPv4:port (e.g. 203.0.113.5:54321) when not ::ffff:
    if (!candidate.toLowerCase().startsWith("::ffff:")) {
      candidate = candidate.split(":")[0] || candidate;
    }
  }

  if (candidate.toLowerCase().startsWith("::ffff:")) {
    candidate = candidate.slice(7);
  }

  return candidate || null;
}

export function isPrivateOrLocalIp(ip: string): boolean {
  const lower = ip.toLowerCase();
  if (
    lower === "::1" ||
    lower === "::" ||
    lower === "0.0.0.0" ||
    lower === "localhost" ||
    lower.startsWith("fe80:") ||
    lower.startsWith("fc") ||
    lower.startsWith("fd")
  ) {
    return true;
  }

  const ipv4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(ip);
  if (!ipv4) return false;
  const a = Number(ipv4[1]);
  const b = Number(ipv4[2]);

  if (a === 127 || a === 10 || a === 0) return true;
  if (a === 192 && b === 168) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 169 && b === 254) return true;
  return false;
}

export function extractClientIp(hdrs: Headers): string | null {
  const singleHeaders = [
    "cf-connecting-ip",
    "true-client-ip",
    "x-real-ip",
    "x-client-ip",
  ];

  for (const name of singleHeaders) {
    const val = hdrs.get(name);
    if (!val) continue;
    const cleaned = normalizeCandidateIp(val);
    if (cleaned && !isPrivateOrLocalIp(cleaned)) {
      return cleaned;
    }
  }

  const xff = hdrs.get("x-forwarded-for");
  if (xff) {
    for (const part of xff.split(",")) {
      const cleaned = normalizeCandidateIp(part);
      if (cleaned && !isPrivateOrLocalIp(cleaned)) {
        return cleaned;
      }
    }
  }

  return null;
}

export interface IpGeoResult {
  country: string;
  city?: string;
  region?: string;
}

export function lookupGeoFromIp(ip: string | null): IpGeoResult | null {
  if (!ip || isPrivateOrLocalIp(ip)) return null;
  const hit = geoip.lookup(ip);
  if (!hit || !hit.country) return null;

  return {
    country: hit.country.toUpperCase(),
    city: hit.city || undefined,
    region: hit.region || undefined,
  };
}
