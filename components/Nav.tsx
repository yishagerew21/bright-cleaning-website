"use client";

/**
 * Nav.tsx — Sticky top navigation for Bright Cleaning Service
 *
 * Behavior:
 *   - Starts transparent over the hero image
 *   - Transitions to white with a drop shadow once the user scrolls past 60px
 *   - Hamburger menu collapses to a vertical drawer on mobile
 *
 * To update nav links: edit the `NAV_LINKS` array below.
 */

import { useState, useEffect } from "react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Industries", href: "#industries" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo / Brand */}
          <a
            href="#"
            className="flex items-center gap-2 no-underline"
            aria-label="Bright Cleaning Service home"
          >
            {/* Icon placeholder — replace with actual logo SVG/img */}
            <span
              className="flex items-center justify-center w-9 h-9 rounded-full"
              style={{ backgroundColor: "#1B4332" }}
              aria-hidden="true"
            >
              {/* Broom icon (inline SVG, no external deps) */}
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#D4A843"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 21l9-9" />
                <path d="M12.5 5.5l6 6" />
                <path d="M9 3l12 12-4 4-12-12z" />
              </svg>
            </span>
            <span
              className={`font-bold text-lg leading-tight transition-colors duration-300 ${
                scrolled ? "text-[#1B4332]" : "text-white"
              }`}
              style={{ fontFamily: "Georgia, serif" }}
            >
              Bright Cleaning
              <span
                className="block text-xs font-normal tracking-widest uppercase"
                style={{ color: "#D4A843" }}
              >
                Service, Inc.
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 hover:text-[#D4A843] ${
                  scrolled ? "text-gray-700" : "text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:7733862127"
              className="ml-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:scale-105 active:scale-95 shadow"
              style={{ backgroundColor: "#1B4332" }}
            >
              773-386-2127
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            className={`md:hidden p-2 rounded transition-colors ${
              scrolled ? "text-[#1B4332]" : "text-white"
            }`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span className="block w-6 h-0.5 bg-current mb-1.5 transition-transform" />
            <span
              className={`block w-6 h-0.5 bg-current mb-1.5 transition-opacity ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span className="block w-6 h-0.5 bg-current transition-transform" />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="flex flex-col px-6 py-4 gap-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-800 font-medium py-1 hover:text-[#D4A843] transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:7733862127"
              className="mt-2 text-center px-5 py-3 rounded-full font-semibold text-white"
              style={{ backgroundColor: "#1B4332" }}
              onClick={() => setMenuOpen(false)}
            >
              Call: 773-386-2127
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
