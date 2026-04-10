"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import PropertyCard from "../PropertyCard";

import { useState, useEffect } from "react";
import { collection, query, where, getDocs, orderBy, limit } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { PROPERTIES_COLLECTION, PropertyListing } from "@/lib/firestore";

export default function FeaturedProperties() {
  const [properties, setProperties] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const q = query(
          collection(db, PROPERTIES_COLLECTION),
          where("status", "==", "active"),
          where("isVerified", "==", true),
          orderBy("createdAt", "desc"),
          limit(4)
        );
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PropertyListing));
        setProperties(data);
      } catch (err) {
        console.error("Error fetching featured properties:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);
  return (
    <section className="py-20 px-4 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Properties</h2>
            <p className="text-muted text-lg max-w-2xl">Handpicked premium properties verified by our team. Explore the best of what SearchBhoomi has to offer.</p>
          </div>
          <Link href="/properties" className="hidden md:flex items-center gap-2 text-primary font-bold hover:text-primary-dark transition-colors">
            View All <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(n => (
              <div key={n} className="h-[400px] bg-slate-100 animate-pulse rounded-2xl"></div>
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 rounded-2xl border border-border">
             <p className="text-muted">No featured properties available at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {properties.map((property) => (
              <PropertyCard key={property.id} {...(property as any)} />
            ))}
          </div>
        )}
        
        <div className="mt-10 text-center md:hidden">
          <Link href="/properties" className="inline-flex items-center gap-2 text-primary font-bold bg-primary/10 px-6 py-3 rounded-xl hover:bg-primary/20 transition-colors">
            View All Properties <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
