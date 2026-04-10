import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Rahul Sharma",
    role: "Home Buyer in Bangalore",
    text: "SearchBhoomi made finding our first home so easy. The layout is clean and the verified badge actually means something. We met directly with the owner without broker fees.",
    rating: 5
  },
  {
    name: "Anita Desai",
    role: "Property Seller in Mumbai",
    text: "I listed my apartment on SearchBhoomi and within 48 hours I had real, verified buyers contacting me. The map pin feature is brilliant for showing exact locations.",
    rating: 5
  },
  {
    name: "Vikram Reddy",
    role: "Real Estate Investor",
    text: "As an investor, the speed at which I can browse plots and see nearby amenities is a game-changer. The interface is miles better than the legacy portals we are used to.",
    rating: 4
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 px-4 bg-white border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Trusted by Thousands</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">Don&apos;t just take our word for it. Here is what buyers and sellers have to say about their experience.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="bg-background rounded-3xl p-8 border border-border shadow-sm">
               <div className="flex gap-1 mb-6">
                 {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < t.rating ? 'text-accent-dark fill-accent-dark' : 'text-border fill-border'}`} />
                 ))}
               </div>
               <p className="text-foreground text-lg italic mb-8">&quot;{t.text}&quot;</p>
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold text-xl">
                   {t.name.charAt(0)}
                 </div>
                 <div>
                   <h4 className="font-bold text-foreground">{t.name}</h4>
                   <p className="text-muted text-sm">{t.role}</p>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
