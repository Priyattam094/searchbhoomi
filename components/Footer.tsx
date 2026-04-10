import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 flex items-center justify-center overflow-hidden">
                 <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-primary">
                   <rect width="32" height="32" rx="8" fill="currentColor"/>
                   <path d="M11 21V11L16 16L21 11V21" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                 </svg>
              </div>
              <span className="text-xl font-bold text-foreground">
                SearchBhoomi
              </span>
            </Link>
            <p className="text-muted text-sm leading-relaxed">
              India&apos;s most trusted real estate platform. We make finding your dream property fast, easy, and transparent.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-foreground tracking-wider uppercase mb-4">Properties</h3>
            <ul className="space-y-3">
              <li><Link href="/properties" className="text-muted hover:text-primary text-sm transition-colors">All Properties</Link></li>
              <li><Link href="/plots" className="text-muted hover:text-primary text-sm transition-colors">Plots & Land</Link></li>
              <li><Link href="/villas" className="text-muted hover:text-primary text-sm transition-colors">Villas & Houses</Link></li>
              <li><Link href="/flats" className="text-muted hover:text-primary text-sm transition-colors">Flats & Apartments</Link></li>
              <li><Link href="/rentals" className="text-muted hover:text-primary text-sm transition-colors">Rentals</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-foreground tracking-wider uppercase mb-4">Company</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-muted hover:text-primary text-sm transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-muted hover:text-primary text-sm transition-colors">Contact</Link></li>
              <li><Link href="/privacy-policy" className="text-muted hover:text-primary text-sm transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-muted hover:text-primary text-sm transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-foreground tracking-wider uppercase mb-4">Sell Property</h3>
            <p className="text-muted text-sm mb-4">List your property for free and connect with thousands of buyers directly.</p>
            <Link href="/sell" className="inline-block bg-background border border-border text-foreground text-sm font-medium px-4 py-2 rounded-xl hover:border-primary hover:text-primary transition-colors">
              List For Free
            </Link>
          </div>

        </div>
        
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted text-sm">
            &copy; {new Date().getFullYear()} SearchBhoomi.in. All rights reserved.
          </p>
          <div className="flex gap-4">
             {/* Social mock links */}
             <a href="#" className="w-8 h-8 rounded-full bg-background flex items-center justify-center text-muted hover:text-primary hover:bg-white border border-border transition-all">
                <span className="sr-only">Facebook</span>
                f
             </a>
             <a href="#" className="w-8 h-8 rounded-full bg-background flex items-center justify-center text-muted hover:text-primary hover:bg-white border border-border transition-all">
                <span className="sr-only">Twitter</span>
                t
             </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
