import { MessageCircle } from "lucide-react";
import Link from "next/link";

export function WhatsAppButton() {
  return (
    <Link
      href="https://wa.me/918122994071"
      target="_blank"
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 bg-orange text-white p-3 md:p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group min-h-[48px] min-w-[48px] md:min-h-[56px] md:min-w-[56px]"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-6 w-6 md:h-8 md:w-8" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 font-bold hidden md:inline">
        Chat with us
      </span>
    </Link>
  );
}
