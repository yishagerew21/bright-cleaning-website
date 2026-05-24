/**
 * page.tsx — Bright Cleaning Service home page
 *
 * Route: / (root)
 *
 * Section order (scroll):
 *   Nav → Hero → TrustBar → Services → WhyUs →
 *   HowItWorks → Industries → Testimonials → About → ContactForm → Footer
 *
 * All sections are individual components in ./components/
 * for easy reordering, removal, or isolated editing.
 *
 * To add a new section: create the component, import it here, and
 * drop it into the JSX at the desired position.
 */

import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import HowItWorks from "@/components/HowItWorks";
import Industries from "@/components/Industries";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      {/* Sticky scroll-aware navigation */}
      <Nav />

      {/* Full-viewport hero with headline and CTAs */}
      <Hero />

      {/* Trust signals strip: certifications, insurance, experience */}
      <TrustBar />

      {/* 9-service card grid with hover animations */}
      <Services />

      {/* Why choose Bright Cleaning: benefits list + quote block */}
      <WhyUs />

      {/* 3-step onboarding process */}
      <HowItWorks />

      {/* Industries served icon grid */}
      <Industries />

      {/* Client testimonials carousel */}
      <Testimonials />

      {/* Company story + stats */}
      <About />

      {/* Quote request form + contact info */}
      <ContactForm />

      {/* Footer with links, services, and contact */}
      <Footer />
    </main>
  );
}
