import { Button } from "@/components/ui/button";
import { MessageSquare, PhoneCall } from "lucide-react";
import Link from "next/link";

export function ContactCTA() {
  return (
    <section id="contact" className="py-20 lg:py-32 bg-orange">
      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center space-y-6 lg:space-y-8">
        <h2 className="text-3xl md:text-4xl lg:text-7xl font-headline font-bold text-maroon tracking-tight">
          Ready to Transform Your Space?
        </h2>
        <p className="text-maroon/80 text-base md:text-lg lg:text-2xl font-medium max-w-2xl mx-auto">
          Get a free site visit and quote — no commitment needed. Our experts are just a call away.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 lg:gap-6 pt-4 w-full sm:w-auto">
          <Button
            asChild
            size="lg"
            className="bg-maroon hover:bg-maroon/90 text-white rounded-full px-8 lg:px-10 h-14 md:h-16 text-lg md:text-xl w-full sm:w-auto shadow-2xl"
          >
            <Link href="https://wa.me/918122994071" target="_blank">
              <MessageSquare className="mr-3 h-6 w-6" />
              Chat on WhatsApp
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-maroon/30 bg-transparent hover:bg-maroon/10 text-maroon rounded-full px-8 lg:px-10 h-14 md:h-16 text-lg md:text-xl w-full sm:w-auto"
          >
            <Link href="tel:+918122994071">
              <PhoneCall className="mr-3 h-6 w-6" />
              Call Ram Now
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
