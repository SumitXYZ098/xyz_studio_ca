import { Suspense, type ReactNode } from "react";
import { GeoProvider } from "@/components/providers/GeoProvider";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CookieBanner } from "./CookieBanner";
import { NovaChat } from "./NovaChat";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <GeoProvider>
    <div
      style={{
        fontFamily: "var(--font-inter), Inter, system-ui, sans-serif",
        color: "#FDF9F4",
        background: "#15120F",
        lineHeight: 1.55,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            style={{
              minHeight: "84px",
              background: "#15120F",
              borderBottom: "1px solid #2C2520",
            }}
          />
        }
      >
        <Header />
      </Suspense>
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
      <CookieBanner />
      <Suspense fallback={null}>
        <NovaChat />
      </Suspense>
    </div>
    </GeoProvider>
  );
}
