import FeaturedProperties from "@/components/home/FeaturedProperties";
import HowItWorks from "@/components/home/HowItWorks";
import LocationSpotlight from "@/components/home/LocationSpotlight";
import RecentListings from "@/components/home/RecentListings";
import Testimonials from "@/components/home/Testimonials";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="bg-primary text-white py-24 px-4 relative overflow-hidden">
        {/* Subtle background pattern/gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark to-primary opacity-90 mix-blend-multiply"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight">Find Your Perfect Property <br className="hidden md:block" /> Without the Hassle</h1>
          <p className="text-xl md:text-2xl opacity-90 mb-10 max-w-3xl mx-auto leading-relaxed">Explore thousands of verified plots, villas, flats, and rentals with directly connected owners across India.</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <button className="bg-accent text-foreground font-bold px-8 py-4 rounded-xl hover:bg-accent-dark transition-all shadow-lg shadow-accent/20 hover:-translate-y-1">Browse Properties</button>
            <button className="bg-white/10 backdrop-blur border border-white/30 text-white font-bold px-8 py-4 rounded-xl hover:bg-white/20 transition-all hover:-translate-y-1">List For Free</button>
          </div>
        </div>
      </section>

      {/* Quick Search Section */}
      <section className="bg-background pb-16 px-4">
        <div className="max-w-5xl mx-auto bg-white p-4 md:p-6 rounded-2xl shadow-xl -mt-16 md:-mt-20 relative z-20 border border-border">
           <form className="flex flex-col md:flex-row gap-4 items-center">
             <select className="w-full md:w-auto bg-background border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:border-primary text-foreground font-medium">
                <option value="buy">I want to Buy</option>
                <option value="rent">I want to Rent</option>
             </select>
             <select className="w-full md:w-auto bg-background border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:border-primary text-foreground font-medium">
                <option value="all">Property Type</option>
                <option value="plot">Plots / Land</option>
                <option value="villa">Villas / Houses</option>
                <option value="flat">Flats / Apartments</option>
             </select>
             <input type="text" placeholder="Enter City, Locality, or Project" className="flex-1 w-full bg-background border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:border-primary text-foreground font-medium placeholder:font-normal" />
             <button type="submit" className="w-full md:w-auto bg-primary text-white font-bold px-8 py-3.5 rounded-xl hover:bg-primary-dark transition-colors shadow-sm">Search</button>
           </form>
        </div>
      </section>

      {/* Category Strip */}
      <section className="py-12 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {['Plots & Land', 'Villas & Houses', 'Flats & Apartments', 'Rentals'].map((cat) => (
              <div key={cat} className="bg-white rounded-2xl p-6 shadow-sm border border-border text-center hover:shadow-md transition-all cursor-pointer hover:border-primary group flex flex-col items-center justify-center min-h-[140px]">
                <h3 className="font-bold text-lg md:text-xl text-foreground group-hover:text-primary transition-colors">{cat}</h3>
                <p className="text-muted mt-2 text-sm opacity-0 group-hover:opacity-100 transition-opacity">Explore listings &rarr;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeaturedProperties />
      <HowItWorks />
      <LocationSpotlight />
      <RecentListings />
      <Testimonials />

    </div>
  );
}
