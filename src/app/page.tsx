
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Projects } from "@/components/projects";
import { WhyUs } from "@/components/why-us";
import { Testimonials } from "@/components/testimonials";
import { ContactCTA } from "@/components/contact-cta";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";

export default function Home() {
  return (
    <main className="relative flex flex-col min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Projects />
      <WhyUs />
      <Testimonials />
      <ContactCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
