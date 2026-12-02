"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "@/components/common/BrandLogo";
import {
  NAV_INDUSTRIES,
  NAV_SERVICES_COLUMNS,
  SITE_CONFIG,
} from "@/lib/site-config";

export function Header() {
  const pathname = usePathname() || "/";
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const [closedDropdown, setClosedDropdown] = useState<string | null>(null);
  const menuOpen = menuOpenPath === pathname;
  const setMenuOpen = (
    next: boolean | ((prev: boolean) => boolean)
  ) => {
    const resolved = typeof next === "function" ? next(menuOpen) : next;
    setMenuOpenPath(resolved ? pathname : null);
  };

  const isHome = pathname === "/";
  const isServices = pathname.startsWith("/services");
  const isWork = pathname.startsWith("/work");
  const isIndustries = pathname.startsWith("/industries");
  const isBlog = pathname.startsWith("/blog");
  const isAbout = pathname.startsWith("/about");
  const isContact = pathname.startsWith("/contact");

  const accent = SITE_CONFIG.accent;

  return (
    <>
      {/* Mobile nav */}
      <div className="m-only">
        <header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 60,
            background: "rgba(21, 18, 15, 0.72)",
            backdropFilter: "blur(16px) saturate(160%)",
            WebkitBackdropFilter: "blur(16px) saturate(160%)",
            borderBottom: "1px solid rgba(44, 37, 32, 0.7)",
          }}
        >
          <nav
            aria-label="Main mobile"
            style={{
              padding: "16px 24px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <Link
              href="/"
              aria-label={`${SITE_CONFIG.brandName} — Home`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                textDecoration: "none",
              }}
            >
              <BrandLogo size="sm" priority />
            </Link>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <a
                href={SITE_CONFIG.phoneHref}
                aria-label="Call us"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "22px",
                  border: "1px solid #3A322B",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                </svg>
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label="Menu"
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "22px",
                  border: 0,
                  background: accent,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#15120F"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  {menuOpen ? (
                    <path d="M6 6l12 12M18 6L6 18" />
                  ) : (
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  )}
                </svg>
              </button>
            </div>
          </nav>

          {menuOpen && (
            <div
              style={{
                padding: "4px 16px 20px",
                fontFamily: "var(--font-sora), Sora, sans-serif",
                fontSize: "20px",
                fontWeight: 700,
                maxHeight: "75vh",
                overflowY: "auto",
              }}
            >
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                style={{
                  textDecoration: "none",
                  padding: "12px 0",
                  borderBottom: "1px solid #2C2520",
                  display: "block",
                }}
              >
                Home
              </Link>

              <details style={{ borderBottom: "1px solid #2C2520" }}>
                <summary
                  style={{
                    padding: "12px 0",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  Services
                  <span className="chev" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div
                  style={{
                    fontFamily: "var(--font-inter), Inter, sans-serif",
                    paddingBottom: "10px",
                  }}
                >
                  {NAV_SERVICES_COLUMNS.map((col) => (
                    <div key={col.href}>
                      <Link
                        href={col.href}
                        onClick={() => setMenuOpen(false)}
                        style={{
                          display: "block",
                          textDecoration: "none",
                          padding: "8px 0 8px 12px",
                          fontSize: "16px",
                          fontWeight: 700,
                          color: "#FFFFFF",
                        }}
                      >
                        {col.heading.replace(" →", "")}
                      </Link>
                      {col.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          style={{
                            display: "block",
                            textDecoration: "none",
                            padding: "6px 0 6px 24px",
                            fontSize: "15px",
                            fontWeight: 500,
                            color: "#D9D0C6",
                          }}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                  <Link
                    href="/services"
                    onClick={() => setMenuOpen(false)}
                    style={{
                      display: "block",
                      textDecoration: "none",
                      padding: "10px 0 6px 12px",
                      fontSize: "15px",
                      fontWeight: 700,
                      color: accent,
                    }}
                  >
                    All services &amp; pricing →
                  </Link>
                </div>
              </details>

              <Link
                href="/work"
                onClick={() => setMenuOpen(false)}
                style={{
                  textDecoration: "none",
                  padding: "12px 0",
                  borderBottom: "1px solid #2C2520",
                  display: "block",
                }}
              >
                Work
              </Link>

              <details style={{ borderBottom: "1px solid #2C2520" }}>
                <summary
                  style={{
                    padding: "12px 0",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  Industries
                  <span className="chev" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div
                  style={{
                    fontFamily: "var(--font-inter), Inter, sans-serif",
                    paddingBottom: "10px",
                  }}
                >
                  {NAV_INDUSTRIES.map((ind) => (
                    <Link
                      key={ind.href}
                      href={ind.href}
                      onClick={() => setMenuOpen(false)}
                      style={{
                        display: "block",
                        textDecoration: "none",
                        padding: "7px 0 7px 12px",
                        fontSize: "15px",
                        fontWeight: 500,
                        color: "#D9D0C6",
                      }}
                    >
                      {ind.label}
                    </Link>
                  ))}
                  <Link
                    href="/industries"
                    onClick={() => setMenuOpen(false)}
                    style={{
                      display: "block",
                      textDecoration: "none",
                      padding: "10px 0 6px 12px",
                      fontSize: "15px",
                      fontWeight: 700,
                      color: accent,
                    }}
                  >
                    All industries →
                  </Link>
                </div>
              </details>

              <Link
                href="/blog"
                onClick={() => setMenuOpen(false)}
                style={{
                  textDecoration: "none",
                  padding: "12px 0",
                  borderBottom: "1px solid #2C2520",
                  display: "block",
                }}
              >
                Blog
              </Link>
              <Link
                href="/about"
                onClick={() => setMenuOpen(false)}
                style={{
                  textDecoration: "none",
                  padding: "12px 0",
                  borderBottom: "1px solid #2C2520",
                  display: "block",
                }}
              >
                About
              </Link>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                style={{
                  textDecoration: "none",
                  padding: "12px 0",
                  borderBottom: "1px solid #2C2520",
                  display: "block",
                }}
              >
                Contact
              </Link>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                style={{
                  marginTop: "14px",
                  display: "block",
                  textAlign: "center",
                  background: accent,
                  color: "#15120F",
                  textDecoration: "none",
                  padding: "14px",
                  borderRadius: "10px",
                  fontFamily: "var(--font-poppins), Poppins, sans-serif",
                  fontSize: "17px",
                }}
              >
                Start a project
              </Link>
            </div>
          )}
        </header>
      </div>

      {/* Desktop nav */}
      <header
        className="d-only"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 60,
          background: "rgba(21, 18, 15, 0.72)",
          backdropFilter: "blur(16px) saturate(160%)",
          WebkitBackdropFilter: "blur(16px) saturate(160%)",
          borderBottom: isHome ? "none" : "1px solid rgba(44, 37, 32, 0.7)",
        }}
      >
        <nav
          aria-label="Main"
          className="xyz-container"
          style={{
            paddingTop: "20px",
            paddingBottom: "20px",
            display: "flex",
            flexWrap: "wrap",
            gap: "16px",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Link
            href="/"
            aria-label={`${SITE_CONFIG.brandName} — Home`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              textDecoration: "none",
            }}
          >
            <BrandLogo size="md" priority />
          </Link>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px 28px",
              fontSize: "15px",
              fontWeight: 500,
              color: "#D9D0C6",
              alignItems: "center",
            }}
          >
            <Link
              href="/"
              aria-current={isHome ? "page" : undefined}
              style={{
                textDecoration: "none",
                color: isHome ? "#FFFFFF" : undefined,
                fontWeight: isHome ? 700 : undefined,
              }}
            >
              Home
            </Link>

            <div
              className="dd"
              data-closed={closedDropdown === "services" ? "true" : undefined}
              onMouseLeave={() => setClosedDropdown(null)}
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a")) {
                  setClosedDropdown("services");
                  (document.activeElement as HTMLElement | null)?.blur();
                }
              }}
            >
              <Link
                href="/services"
                aria-haspopup="true"
                aria-current={isServices ? "page" : undefined}
                style={{
                  textDecoration: "none",
                  color: isServices ? "#FFFFFF" : undefined,
                  fontWeight: isServices ? 700 : undefined,
                }}
              >
                Services
                <svg
                  aria-hidden="true"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ marginLeft: "4px", verticalAlign: "middle" }}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </Link>
              <div className="ddm" role="menu">
                <div
                  className="ddm-services-panel"
                  style={{
                    width: "960px",
                    background: "#211C18",
                    border: "1px solid #3A322B",
                    borderRadius: "22px",
                    padding: "18px",
                    boxShadow: "0 24px 60px rgba(0,0,0,.45)",
                    display: "grid",
                    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                    gap: "12px",
                  }}
                >
                  {NAV_SERVICES_COLUMNS.map((col) => (
                    <div
                      key={col.href}
                      style={{
                        minWidth: 0,
                        background: "#1A1613",
                        border: "1px solid #2E2721",
                        borderRadius: "14px",
                        padding: "12px",
                      }}
                    >
                      <Link
                        href={col.href}
                        style={{
                          color: accent,
                          fontFamily: "var(--font-sora), Sora, sans-serif",
                          fontSize: "13.5px",
                          fontWeight: 800,
                          whiteSpace: "nowrap",
                          borderBottom: "1px solid #2E2721",
                          paddingBottom: "8px",
                          marginBottom: "6px",
                        }}
                      >
                        {col.heading}
                      </Link>
                      {col.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          style={{
                            color: "#D9D0C6",
                            fontSize: "13.5px",
                            fontWeight: 500,
                          }}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                  <div
                    style={{
                      gridColumn: "1 / -1",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                      paddingTop: "10px",
                      marginTop: "2px",
                      borderTop: "1px solid #2E2721",
                    }}
                  >
                    <span style={{ fontSize: "13px", color: "#A89B8E", fontWeight: 500 }}>
                      Explore packages, timelines &amp; transparent pricing
                    </span>
                    <Link
                      href="/services"
                      style={{
                        background: accent,
                        color: "#FFFFFF",
                        fontFamily: "var(--font-poppins)",
                        fontSize: "14px",
                        fontWeight: 700,
                        padding: "10px 20px",
                        borderRadius: "999px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      See all services &amp; pricing →
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/work"
              aria-current={isWork ? "page" : undefined}
              style={{
                textDecoration: "none",
                color: isWork ? "#FFFFFF" : undefined,
                fontWeight: isWork ? 700 : undefined,
              }}
            >
              Work
            </Link>

            <div
              className="dd"
              data-closed={closedDropdown === "industries" ? "true" : undefined}
              onMouseLeave={() => setClosedDropdown(null)}
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a")) {
                  setClosedDropdown("industries");
                  (document.activeElement as HTMLElement | null)?.blur();
                }
              }}
            >
              <Link
                href="/industries"
                aria-haspopup="true"
                aria-current={isIndustries ? "page" : undefined}
                style={{
                  textDecoration: "none",
                  color: isIndustries ? "#FFFFFF" : undefined,
                  fontWeight: isIndustries ? 700 : undefined,
                }}
              >
                Industries
                <svg
                  aria-hidden="true"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ marginLeft: "4px", verticalAlign: "middle" }}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </Link>
              <div className="ddm" role="menu">
                <div
                  style={{
                    width: "460px",
                    background: "#211C18",
                    border: "1px solid #3A322B",
                    borderRadius: "22px",
                    padding: "16px",
                    boxShadow: "0 24px 60px rgba(0,0,0,.45)",
                    display: "grid",
                    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                    gap: "4px 12px",
                  }}
                >
                  {NAV_INDUSTRIES.map((ind) => (
                    <Link
                      key={ind.href}
                      href={ind.href}
                      style={{
                        color: "#D9D0C6",
                        fontSize: "14px",
                        fontWeight: 600,
                      }}
                    >
                      {ind.label}
                    </Link>
                  ))}
                  <Link
                    href="/industries"
                    style={{
                      gridColumn: "1 / -1",
                      marginTop: "6px",
                      background: accent,
                      color: "#15120F",
                      fontWeight: 700,
                      textAlign: "center",
                      padding: "11px",
                    }}
                  >
                    All industries →
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/blog"
              aria-current={isBlog ? "page" : undefined}
              style={{
                textDecoration: "none",
                color: isBlog ? "#FFFFFF" : undefined,
                fontWeight: isBlog ? 700 : undefined,
              }}
            >
              Blog
            </Link>

            <Link
              href="/about"
              aria-current={isAbout ? "page" : undefined}
              style={{
                textDecoration: "none",
                color: isAbout ? "#FFFFFF" : undefined,
                fontWeight: isAbout ? 700 : undefined,
              }}
            >
              About
            </Link>

          </div>

          {isContact ? (
            <a
              href={SITE_CONFIG.phoneHref}
              style={{
                border: "1px solid #3A322B",
                color: "#FFFFFF",
                textDecoration: "none",
                fontWeight: 700,
                padding: "11px 19px",
                borderRadius: "999px",
                minHeight: "44px",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Call {SITE_CONFIG.phoneDisplay}
            </a>
          ) : isHome ? (
            <a
              href="#start"
              style={{
                background: accent,
                color: "white",
                textDecoration: "none",
                fontWeight: 700,
                padding: "12px 20px",
                borderRadius: "10px",
                minHeight: "44px",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Start a project
            </a>
          ) : (
            <Link
              href="/contact"
              style={{
                background: accent,
                color: "white",
                textDecoration: "none",
                fontWeight: 700,
                padding: "12px 20px",
                borderRadius: "10px",
                minHeight: "44px",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Start a project
            </Link>
          )}
        </nav>
      </header>
    </>
  );
}
