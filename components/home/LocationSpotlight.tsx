import Link from "next/link";
import { ArrowRight } from "lucide-react";

const LOCATIONS = [
  { name: "Hyderabad", count: 1250, image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&q=80&w=600" },
  { name: "Bangalore", count: 980, image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&q=80&w=600" },
  { name: "Pune", count: 845, image: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&q=80&w=600" },
  { name: "Mumbai", count: 1120, image: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&q=80&w=600" },
  { name: "Delhi NCR", count: 1560, image: "https://images.unsplash.com/photo-1587463272361-5642bf181a3d?auto=format&fit=crop&q=80&w=600" },
  { name: "Chennai", count: 720, image: "https://images.unsplash.com/photo-1582510003544-4800f14434b2?auto=format&fit=crop&q=80&w=600" },
];

export default function LocationSpotlight() {
  return (
    <section className="py-20 px-4 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Location Spotlight</h2>
            <p className="text-muted text-lg max-w-2xl">Find properties in top cities across India. Discover where your next investment is hiding.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {LOCATIONS.map((loc) => (
            <Link key={loc.name} href={`/properties?city=${loc.name}`} className="group relative rounded-2xl overflow-hidden aspect-[4/5] shadow-sm hover:shadow-md transition-shadow">
               {/* eslint-disable-next-line @next/next/no-img-element */}
               <img src={loc.image} alt={loc.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
               <div className="absolute bottom-4 left-4 right-4">
                 <h3 className="text-white font-bold text-lg">{loc.name}</h3>
                 <p className="text-white/80 text-sm">{loc.count} Properties</p>
               </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
