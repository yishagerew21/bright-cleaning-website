/**
 * Footer.tsx — Site footer for Bright Cleaning Service
 *
 * Four-column layout on desktop: brand/description, quick links,
 * services, and contact info. Single-column on mobile.
 *
 * Update social links, address, and copyright year as needed.
 */

const QUICK_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Choose Us", href: "#why-us" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Industries", href: "#industries" },
  { label: "About Us", href: "#about" },
  { label: "Get a Quote", href: "#contact" },
];

const SERVICE_LINKS = [
  "Office Cleaning",
  "Commercial Cleaning",
  "Janitorial Services",
  "Post-Construction Cleaning",
  "Disinfection & Sanitization",
  "Medical Facility Cleaning",
  "Floor Care & Restoration",
  "Window Cleaning",
];

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer
      className="pt-16 pb-8"
      style={{ backgroundColor: "#0d2b1f" }}
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* Logo mark */}
            <div className="flex items-center gap-2 mb-4">
              <span
                className="flex items-center justify-center w-9 h-9 rounded-full"
                style={{ backgroundColor: "#1B4332" }}
                aria-hidden="true"
              >
                <svg
                  width="18"
                  height="18"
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
                className="font-bold text-white text-lg leading-tight"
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
            </div>

            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              Chicago&apos;s trusted commercial cleaning partner since 2008.
              Offices, medical facilities, retail, and beyond.
            </p>

            {/* Social icons — placeholder links */}
            <div className="flex gap-3">
              {[
                {
                  label: "Facebook",
                  path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
                },
                {
                  label: "LinkedIn",
                  path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:border-[#D4A843] hover:text-[#D4A843] transition-colors duration-200"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3" role="list">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/50 text-sm hover:text-[#D4A843] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Our Services
            </h3>
            <ul className="space-y-3" role="list">
              {SERVICE_LINKS.map((service) => (
                <li key={service}>
                  <a
                    href="#contact"
                    className="text-white/50 text-sm hover:text-[#D4A843] transition-colors duration-200"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4" role="list">
              <li className="flex items-start gap-3">
                <svg
                  className="flex-shrink-0 mt-0.5"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#D4A843"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 12 19.79 19.79 0 0 1 1.9 3.35 2 2 0 0 1 3.9 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <div>
                  <a
                    href="tel:7733862127"
                    className="text-white/70 text-sm hover:text-[#D4A843] transition-colors font-medium"
                  >
                    773-386-2127
                  </a>
                  <div className="text-white/30 text-xs">Call or Text</div>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <svg
                  className="flex-shrink-0 mt-0.5"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#D4A843"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <div>
                  <div className="text-white/70 text-sm">
                    Chicago, IL
                  </div>
                  <div className="text-white/30 text-xs">
                    Serving Chicagoland
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <svg
                  className="flex-shrink-0 mt-0.5"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#D4A843"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <div>
                  <div className="text-white/70 text-sm">Available 24/7</div>
                  <div className="text-white/30 text-xs">
                    Quotes within 1 business day
                  </div>
                </div>
              </li>
            </ul>

            {/* CTA */}
            <a
              href="#contact"
              className="mt-6 inline-block w-full text-center px-5 py-3 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105"
              style={{ backgroundColor: "#D4A843", color: "#1B4332" }}
            >
              Get a Free Quote
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            &copy; {CURRENT_YEAR} Bright Cleaning Service, Inc. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-white/30 text-xs hover:text-white/60 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-white/30 text-xs hover:text-white/60 transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
