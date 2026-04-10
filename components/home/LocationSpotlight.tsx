import Link from "next/link";

// Only cities we actually target — no fake counts, just the city names
const LOCATIONS = [
  {
    name: "Chennai",
    state: "Tamil Nadu",
    image: "https://images.unsplash.com/photo-1582510003544-4800f14434b2?auto=format&fit=crop&q=80&w=600",
    desc: "IT Corridor, OMR, ECR",
  },
  {
    name: "Coimbatore",
    state: "Tamil Nadu",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=600",
    desc: "RS Puram, Peelamedu, Saibaba Colony",
  },
  {
    name: "Madurai",
    state: "Tamil Nadu",
    image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&q=80&w=600",
    desc: "KK Nagar, Anna Nagar, Goripalayam",
  },
  {
    name: "Pune",
    state: "Maharashtra",
    image: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&q=80&w=600",
    desc: "Hinjewadi, Baner, Wakad, Kothrud",
  },
  {
    name: "Tiruchirappalli",
    state: "Tamil Nadu",
    image: "https://images.unsplash.com/photo-1616430997729-6d8f6c9be4c6?auto=format&fit=crop&q=80&w=600",
    desc: "Thillai Nagar, Srirangam, Woraiyur",
  },
  {
    name: "Salem",
    state: "Tamil Nadu",
    image: "https://images.unsplash.com/photo-1580041065738-e72023775cdc?auto=format&fit=crop&q=80&w=600",
    desc: "Fairlands, Suramangalam, Hasthampatti",
  },
];

export default function LocationSpotlight() {
  return (
    <section className="py-20 px-4 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Cities We Serve</h2>
            <p className="text-muted text-lg max-w-2xl">
              SearchBhoomi is currently active in Tamil Nadu and Pune. More cities coming soon.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {LOCATIONS.map((loc) => (
            <Link
              key={loc.name}
              href={`/properties?city=${encodeURIComponent(loc.name)}`}
              className="group relative rounded-2xl overflow-hidden aspect-[4/5] shadow-sm hover:shadow-md transition-shadow"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={loc.image}
                alt={loc.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white font-bold text-base leading-tight">{loc.name}</h3>
                <p className="text-white/70 text-xs mt-0.5">{loc.state}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
