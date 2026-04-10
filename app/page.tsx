import FeaturedProperties from "@/components/home/FeaturedProperties";
import HowItWorks from "@/components/home/HowItWorks";
import LocationSpotlight from "@/components/home/LocationSpotlight";
import RecentListings from "@/components/home/RecentListings";
import Testimonials from "@/components/home/Testimonials";
import Link from "next/link";

const categories = [
  { label: "Plots & Land", href: "/plots", icon: "🏞️", desc: "Residential & commercial plots" },
  { label: "Villas & Houses", href: "/villas", icon: "🏡", desc: "Independent homes & row houses" },
  { label: "Flats & Apartments", href: "/flats", icon: "🏢", desc: "1–5 BHK apartments" },
  { label: "Rentals", href: "/rentals", icon: "🔑", desc: "Furnished & unfurnished rentals" },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">

      {/* Hero Section */}
      <section className="bg-primary text-white py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark to-primary opacity-90 mix-blend-multiply"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
            Find Your Perfect Property{" "}
            <br className="hidden md:block" />
            Without the Hassle
          </h1>
          <p className="text-xl md:text-2xl opacity-90 mb-10 max-w-3xl mx-auto leading-relaxed">
            Explore thousands of verified plots, villas, flats, and rentals with directly connected owners across India.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link href="/properties" className="bg-accent text-foreground font-bold px-8 py-4 rounded-xl hover:bg-accent-dark transition-all shadow-lg shadow-accent/20 hover:-translate-y-1 inline-block">
              Browse Properties
            </Link>
            <Link href="/sell" className="bg-white/10 backdrop-blur border border-white/30 text-white font-bold px-8 py-4 rounded-xl hover:bg-white/20 transition-all hover:-translate-y-1 inline-block">
              List For Free
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Search Section */}
      <section className="bg-background pb-16 px-4">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl -mt-16 md:-mt-20 relative z-20 border border-border overflow-hidden">
          {/* Buy / Rent / Plot tabs */}
          <div className="flex border-b border-border">
            {[
              { label: "Buy", href: "/properties" },
              { label: "Rent", href: "/rentals" },
              { label: "Plots / Land", href: "/plots" },
            ].map((tab, i) => (
              <Link
                key={tab.label}
                href={tab.href}
                className={`flex-1 text-center py-3.5 text-sm font-bold transition-colors hover:text-primary ${
                  i === 0 ? "text-primary border-b-2 border-primary -mb-px" : "text-muted"
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>

          <form className="flex flex-col md:flex-row gap-4 items-center p-4 md:p-5">
            <select className="w-full md:w-auto bg-background border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:border-primary text-foreground font-medium">
              <option value="all">All Types</option>
              <option value="plot">Plots / Land</option>
              <option value="villa">Villas / Houses</option>
              <option value="flat">Flats / Apartments</option>
            </select>
            <select className="w-full md:w-auto bg-background border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:border-primary text-foreground font-medium">
              <option value="">BHK Type</option>
              <option value="1">1 BHK</option>
              <option value="2">2 BHK</option>
              <option value="3">3 BHK</option>
              <option value="4">4 BHK</option>
              <option value="4+">4+ BHK</option>
            </select>
            <input
              type="text"
              placeholder="Enter City, Locality, or Project"
              className="flex-1 w-full bg-background border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:border-primary text-foreground font-medium placeholder:font-normal"
            />
            <button type="submit" className="w-full md:w-auto bg-primary text-white font-bold px-8 py-3.5 rounded-xl hover:bg-primary-dark transition-colors shadow-sm">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Category Strip */}
      <section className="py-12 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-extrabold text-foreground mb-6 text-center">Browse by Category</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.label}
                href={cat.href}
                className="bg-white rounded-2xl p-6 shadow-sm border border-border text-center hover:shadow-md transition-all hover:border-primary group flex flex-col items-center justify-center min-h-[140px]"
              >
                <span className="text-4xl mb-3">{cat.icon}</span>
                <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">{cat.label}</h3>
                <p className="text-muted mt-1 text-sm">{cat.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Rental CTA Banner */}
      <section className="py-10 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-primary to-primary-dark rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 text-white">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold mb-2">Looking for a rental home?</h2>
              <p className="opacity-90 text-lg">Furnished, semi-furnished & unfurnished — all with verified owners.</p>
            </div>
            <Link
              href="/rentals"
              className="shrink-0 bg-accent text-foreground font-bold px-8 py-4 rounded-xl hover:bg-accent-dark transition-all shadow-lg hover:-translate-y-1 inline-block"
            >
              Explore Rentals →
            </Link>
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
