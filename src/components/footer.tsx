
import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-maroon text-white/70 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-24 mb-12 md:mb-16">
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
            <Link href="#home" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 lg:w-12 lg:h-12 overflow-hidden">
                <Image 
                  src="/logo%2022.png" 
                  alt="hive haven Logo" 
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-headline text-2xl lg:text-3xl font-bold text-white leading-none tracking-tight lowercase">
                  hive haven
                </span>
                <span className="text-[10px] font-bold text-orange uppercase tracking-[0.2em] mt-0.5">
                  interior and exterior tiling
                </span>
              </div>
            </Link>
            <p className="text-base md:text-lg leading-relaxed max-w-sm">
              Providing premium tiling and interior construction services across Chennai, Tirupathur and Vellore Districts. Quality you can stand on.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-start space-y-6">
            <h4 className="text-white font-bold text-sm tracking-widest uppercase">Quick Links</h4>
            <div className="flex flex-col items-center md:items-start gap-4">
              <Link href="#home" className="hover:text-orange transition-colors min-h-[44px] flex items-center">Home</Link>
              <Link href="#services" className="hover:text-orange transition-colors min-h-[44px] flex items-center">Services</Link>
              <Link href="#work" className="hover:text-orange transition-colors min-h-[44px] flex items-center">Our Work</Link>
              <Link href="#contact" className="hover:text-orange transition-colors min-h-[44px] flex items-center">Get a Quote</Link>
            </div>
          </div>
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6 md:col-span-2 lg:col-span-1">
            <h4 className="text-white font-bold text-sm tracking-widest uppercase">Contact Us</h4>
            <div className="space-y-4">
              <p>Serving All over Chennai, Tirupathur & Vellore Districts</p>
              <p className="text-xl md:text-2xl font-bold text-white">Ram: +91 81229 94071</p>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col items-center justify-between gap-6 text-[10px] md:text-xs uppercase tracking-[0.2em] text-center md:text-left">
          <p>© 2025 hive haven Interiors & Constructions. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-white transition-colors min-h-[44px] flex items-center">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors min-h-[44px] flex items-center">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
