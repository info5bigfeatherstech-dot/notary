import {
  AboutSection,
  ContactSection,
  Disclosures,
  FAQSection,
  FloatingActions,
  Hero,
  NotaryStructuredData,
  PricingSection,
  ProcessSection,
  ServicesSection,
  SiteFooter,
  SiteHeader,
  TestimonialsSection,
  TopBar,
  TrustStrip,
} from "@/components/sections/page-sections";

export default function HomePage() {
  return (
    <>
      <NotaryStructuredData />
      <TopBar />
      <SiteHeader />
      <main>
        <Hero />
        <TrustStrip />
        <ServicesSection />
        <ProcessSection />
        <AboutSection />
        <PricingSection />
        <TestimonialsSection />
        <FAQSection />
        <ContactSection />
        <Disclosures />
      </main>
      <SiteFooter />
      <FloatingActions />
    </>
  );
}
