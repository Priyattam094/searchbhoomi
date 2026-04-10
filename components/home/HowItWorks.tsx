import { Search, Home, KeyRound, MapPin, Camera, BadgeCheck, User } from "lucide-react";

export default function HowItWorks() {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">How SearchBhoomi Works</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">Whether you are buying or selling, we have designed the simplest and most transparent process for you.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          
          {/* For Buyers */}
          <div className="bg-white rounded-3xl p-8 border border-border shadow-sm">
            <h3 className="text-2xl font-bold text-foreground mb-8 text-center flex items-center justify-center gap-3">
               <span className="bg-primary/10 text-primary p-2 rounded-xl"><Home className="w-6 h-6" /></span> For Buyers
            </h3>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center font-bold text-foreground shrink-0 shadow-sm border border-border">1</div>
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-2 flex items-center gap-2"><Search className="w-4 h-4 text-primary" /> Search & Filter</h4>
                  <p className="text-muted leading-relaxed">Use our advanced filters to narrow down your search by budget, location, and property type.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center font-bold text-foreground shrink-0 shadow-sm border border-border">2</div>
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-2 flex items-center gap-2"><BadgeCheck className="w-4 h-4 text-primary" /> Verify Details</h4>
                  <p className="text-muted leading-relaxed">Check verified photos, pricing, and exact locations on the interactive map.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center font-bold text-foreground shrink-0 shadow-sm border border-border">3</div>
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-2 flex items-center gap-2"><KeyRound className="w-4 h-4 text-primary" /> Connect & Close</h4>
                  <p className="text-muted leading-relaxed">Chat directly with the seller or agent through our platform and finalize the deal without any hidden fees.</p>
                </div>
              </div>
            </div>
          </div>

          {/* For Sellers */}
          <div className="bg-white rounded-3xl p-8 border border-border shadow-sm">
            <h3 className="text-2xl font-bold text-foreground mb-8 text-center flex items-center justify-center gap-3">
               <span className="bg-primary/10 text-primary p-2 rounded-xl"><MapPin className="w-6 h-6" /></span> For Sellers
            </h3>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold shrink-0 shadow-sm">1</div>
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-2 flex items-center gap-2"><Camera className="w-4 h-4 text-primary" /> Create Listing</h4>
                  <p className="text-muted leading-relaxed">Upload high-quality photos, add basic details, and set your asking price in minutes.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold shrink-0 shadow-sm">2</div>
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-2 flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> Pin Location</h4>
                  <p className="text-muted leading-relaxed">Drop a pin on our map so buyers can see exactly where your property is located.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold shrink-0 shadow-sm">3</div>
                <div>
                  <h4 className="text-lg font-bold text-foreground mb-2 flex items-center gap-2"><User className="w-4 h-4 text-primary" /> Receive Offers</h4>
                  <p className="text-muted leading-relaxed">Get instantly notified when interested buyers try to chat or contact you.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
