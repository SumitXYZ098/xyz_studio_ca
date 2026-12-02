"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  GEO_COOKIE_NAME,
  getProvinceDefaultCity,
  parseGeoCookie,
  type ResolvedGeo,
} from "@/lib/geo";

const DEFAULT_CITY = getProvinceDefaultCity("BC");

const SERVER_GEO_SNAPSHOT: ResolvedGeo = {
  city: DEFAULT_CITY.city,
  slug: DEFAULT_CITY.slug,
  prov: DEFAULT_CITY.prov,
  provName: DEFAULT_CITY.provName,
  detectedCity: null,
  isFallback: true,
  source: "default",
};

const listeners = new Set<() => void>();
let cachedCookieRaw: string | null = null;
let cachedSnapshot: ResolvedGeo = SERVER_GEO_SNAPSHOT;

function readCookieValue(name: string): string | null {
  if (typeof document === "undefined") return null;
  const prefix = `${name}=`;
  const parts = document.cookie.split("; ");
  for (const part of parts) {
    if (part.startsWith(prefix)) {
      return part.slice(prefix.length);
    }
  }
  return null;
}

function getClientSnapshot(): ResolvedGeo {
  const raw = readCookieValue(GEO_COOKIE_NAME);
  if (raw === cachedCookieRaw) {
    return cachedSnapshot;
  }
  cachedCookieRaw = raw;
  const parsed = parseGeoCookie(raw);
  cachedSnapshot = parsed || SERVER_GEO_SNAPSHOT;
  return cachedSnapshot;
}

function getServerSnapshot(): ResolvedGeo {
  return SERVER_GEO_SNAPSHOT;
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

interface GeoContextValue {
  geo: ResolvedGeo;
}

const GeoContext = createContext<GeoContextValue>({
  geo: SERVER_GEO_SNAPSHOT,
});

export function GeoProvider({ children }: { children: ReactNode }) {
  const geo = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  return (
    <GeoContext.Provider value={{ geo }}>
      {children}
    </GeoContext.Provider>
  );
}

export function useGeo() {
  return useContext(GeoContext);
}
