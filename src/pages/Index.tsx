import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import ClientsSection from "@/components/ClientsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import InsightsSection from "@/components/InsightsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "name": "Acutus Law",
  "description": "Commercial law practice engineered for high-growth companies. Advising founders, funds, and enterprises from Lagos to global markets.",
  "url": "https://acutus-legal-spark.lovable.app",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "20, Raufu Odebiyi Street",
    "addressLocality": "Lagos",
    "addressCountry": "NG"
  },
  "telephone": "08163781720",
  "email": "hello@acutuslaw.com",
  "areaServed": ["Nigeria", "Africa", "Global"],
  "priceRange": "$$",
  "openingHours": "Mo-Fr 09:00-18:00"
};

const Index = () => (
  <>
    <SEO path="/" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <Navbar />
    <HeroSection />
    <AboutSection />
    <ServicesSection />
    <ProcessSection />
    <ClientsSection />
    <TestimonialsSection />
    <FAQSection />
    <InsightsSection />
    <ContactSection />
    <Footer />
  </>
);

export default Index;
