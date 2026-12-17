import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { getWhatsAppUrl } from "@/lib/contact";

export function WhatsAppButton() {
  return (
    <Link
      href={getWhatsAppUrl(
        "Hello SR Builders Ambur! I'd like to discuss a construction project with the Founder & CEO."
      )}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 bg-[#25D366] hover:bg-[#1EBE5D] text-white p-3.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center"
      aria-label="Chat with Founder & CEO on WhatsApp"
    >
      <MessageCircle className="h-6 w-6 fill-white text-[#25D366]" />
    </Link>
  );
}
