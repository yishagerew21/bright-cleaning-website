/**
 * Services.tsx — Service cards grid
 *
 * Cards lift on hover, icon stroke turns gold on hover.
 * Add or remove items in the SERVICES array to update the grid.
 * Each card links to #contact so users can request a quote for that service.
 */

type Service = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

const SERVICES: Service[] = [
  {
    title: "Office Cleaning",
    description:
      "Daily, weekly, or monthly office cleaning tailored to your schedule. Desks, floors, restrooms, break rooms — spotless and sanitized.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  {
    title: "Commercial Cleaning",
    description:
      "Large-scale cleaning for retail, warehouses, showrooms, and corporate campuses. Industrial equipment meets commercial precision.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: "Janitorial Services",
    description:
      "Consistent day-porter and overnight janitorial programs. Trash removal, restroom upkeep, floor care, and common-area maintenance.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21l9-9" />
        <path d="M12.5 5.5l6 6" />
        <path d="M9 3l12 12-4 4-12-12z" />
      </svg>
    ),
  },
  {
    title: "Post-Construction Cleaning",
    description:
      "Remove construction dust, debris, and residue. We prepare newly built or renovated spaces for occupancy — safe, clean, and move-in ready.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    title: "Disinfection & Sanitization",
    description:
      "EPA-approved disinfectants and electrostatic sprayers eliminate pathogens on high-touch surfaces. Ideal for flu season or outbreak response.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Medical Facility Cleaning",
    description:
      "HIPAA-aware, biohazard-compliant cleaning for clinics, dental offices, and labs. Cross-contamination prevention is our top priority.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
      </svg>
    ),
  },
  {
    title: "Floor Care & Restoration",
    description:
      "Strip, wax, and buff hard floors. Deep-clean and deodorize carpets. Marble polishing and grout restoration also available.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    title: "Window & Glass Cleaning",
    description:
      "Interior and exterior window cleaning for multi-story offices, storefronts, and glass facades. Streak-free, every time.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="12" y1="3" x2="12" y2="21" />
        <line x1="3" y1="12" x2="21" y2="12" />
      </svg>
    ),
  },
  {
    title: "Event Cleanup",
    description:
      "Pre-event setup cleaning and post-event deep cleaning for corporate events, conferences, and facility gatherings.",
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-white"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span
            className="text-xs font-bold tracking-widest uppercase"
            style={{ color: "#D4A843" }}
          >
            What We Do
          </span>
          <h2
            id="services-heading"
            className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Full-Service Commercial Cleaning
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-lg">
            From daily janitorial to specialized deep cleans, we cover every
            corner of your facility so you can focus on running your business.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="group relative bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              {/* Gold top accent line on hover */}
              <div
                className="absolute top-0 left-8 right-8 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ backgroundColor: "#D4A843" }}
                aria-hidden="true"
              />

              {/* Icon */}
              <div
                className="w-14 h-14 flex items-center justify-center rounded-xl mb-6 transition-colors duration-300"
                style={{ backgroundColor: "#f0f7f4" }}
              >
                <span
                  className="text-[#1B4332] group-hover:text-[#D4A843] transition-colors duration-300"
                  aria-hidden="true"
                >
                  {service.icon}
                </span>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200 hover:gap-2.5"
                style={{ color: "#1B4332" }}
                aria-label={`Request a quote for ${service.title}`}
              >
                Request a Quote
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
