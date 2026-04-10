import { Metadata } from "next";
import { Building2, Users2, ShieldCheck, Target } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | SearchBhoomi.in",
  description: "Learn about SearchBhoomi, India's most trusted real estate platform. We make finding your dream property fast, seamless, and transparent.",
};

export default function AboutPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary text-white py-20 px-4 mt-[-1px]">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight">Revolutionizing Real Estate in India</h1>
          <p className="text-xl text-white/80 leading-relaxed max-w-2xl mx-auto">
            Our mission is to bring transparency, trust, and technology to the Indian property market, making finding your dream home a joyful experience.
          </p>
        </div>
      </section>

      {/* Stats / Value Prop */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 -mt-28 relative z-10">
            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-black/5 border border-border text-center">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Building2 className="w-8 h-8" />
              </div>
              <h3 className="text-4xl font-black text-foreground mb-2">10k+</h3>
              <p className="text-muted font-medium">Properties Listed</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-black/5 border border-border text-center">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users2 className="w-8 h-8" />
              </div>
              <h3 className="text-4xl font-black text-foreground mb-2">50k+</h3>
              <p className="text-muted font-medium">Happy Families</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-black/5 border border-border text-center">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-4xl font-black text-foreground mb-2">100%</h3>
              <p className="text-muted font-medium">Verified Listings</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent text-foreground font-bold text-sm">
                <Target className="w-4 h-4" /> Our Vision
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">A home for every dream, verified and secure.</h2>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  Founded with the vision to organize the highly fragmented Indian real estate sector, SearchBhoomi bridges the gap between buyers, sellers, and tenants through verified information and seamless digital experiences.
                </p>
                <p>
                  We understand that buying a property is one of the biggest life decisions for an Indian family. That's why we personally verify listings and provide rich map data, ensuring you know exactly what you're buying before you even visit.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-tr from-primary/20 to-accent rounded-[3rem] overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800" 
                  alt="Modern Home" 
                  className="w-full h-full object-cover mix-blend-overlay"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-lg border border-border max-w-[240px]">
                <p className="font-bold text-foreground mb-1">"SearchBhoomi made finding our new flat so easy!"</p>
                <p className="text-sm text-primary font-medium">— The Sharma Family</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
