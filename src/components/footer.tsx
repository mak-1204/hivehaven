import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-maroon text-white/70 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24 mb-16">
          <div className="space-y-6">
            <Link href="#home" className="flex items-center gap-3 group">
              <Image 
                src="/logo 22.png" 
                alt="Hive Haven Logo" 
                height={48} 
                width={48}
                style={{ height: '48px', width: 'auto' }}
                className="object-contain"
              />
              <div className="flex flex-col">
                <span className="font-headline text-2xl font-bold text-white leading-none uppercase tracking-tight">
                  Hive Haven
                </span>
                <span className="text-[10px] font-bold text-orange uppercase tracking-[0.2em] mt-0.5">
                  Interiors & Construction
                </span>
              </div>
            </Link>
            <p className="text-lg leading-relaxed max-w-sm">
              Providing premium tiling and interior construction services across Ambur and Tirupathur. Quality you can stand on.
            </p>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-white font-bold text-sm tracking-widest uppercase">Quick Links</h4>
            <div className="flex flex-col gap-4">
              <Link href="#home" className="hover:text-orange transition-colors">Home</Link>
              <Link href="#services" className="hover:text-orange transition-colors">Services</Link>
              <Link href="#work" className="hover:text-orange transition-colors">Our Work</Link>
              <Link href="#contact" className="hover:text-orange transition-colors">Get a Quote</Link>
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-white font-bold text-sm tracking-widest uppercase">Contact Us</h4>
            <div className="space-y-4">
              <p>Serving Ambur & Tirupathur, Tamil Nadu</p>
              <p className="text-xl font-bold text-white">+91 81229 94071</p>
              <p>Email: contact@hivehaven.com</p>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-sm uppercase tracking-widest">
          <p>© 2025 Hive Haven Interiors & Constructions. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
