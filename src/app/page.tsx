import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { TrustedBrands } from "@/components/trusted-brands";
import { Services } from "@/components/services";
import { Packages } from "@/components/packages";
import { CostCalculator } from "@/components/cost-calculator";
import { HowItWorks } from "@/components/how-it-works";
import { WhyUs } from "@/components/why-us";
import { Projects } from "@/components/projects";
import { FounderSection } from "@/components/founder-section";
import { Testimonials } from "@/components/testimonials";
import { FAQ } from "@/components/faq";
import { ContactCTA } from "@/components/contact-cta";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { EnquiryPopup } from "@/components/enquiry-popup";

export default function Home() {
  return (
    <main className="relative flex flex-col min-h-screen">
      <Navbar />
      <Hero />
      <TrustedBrands />
      <Services />
      <Packages />
      <CostCalculator />
      <HowItWorks />
      <WhyUs />
      <Projects />
      <FounderSection />
      <Testimonials />
      <FAQ />
      <ContactCTA />
      <Footer />
      <WhatsAppButton />
      <EnquiryPopup />
    </main>
  );
}
