"use client";

import PropertyCard from "../PropertyCard";

import { useState, useEffect } from "react";
import { collection, query, where, getDocs, orderBy, limit } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { PROPERTIES_COLLECTION, PropertyListing } from "@/lib/firestore";

export default function RecentListings() {
  const [properties, setProperties] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecent = async () => {
      try {
        const q = query(
          collection(db, PROPERTIES_COLLECTION),
          where("status", "==", "active"),
          orderBy("createdAt", "desc"),
          limit(4)
        );
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PropertyListing));
        setProperties(data);
      } catch (err) {
        console.error("Error fetching recent properties:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecent();
  }, []);
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">Freshly Added Properties</h2>
        <p className="text-muted text-lg max-w-2xl mx-auto text-center mb-12">Discover the newest properties listed by owners and agents in your area.</p>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(n => (
              <div key={n} className="h-[400px] bg-slate-100 animate-pulse rounded-2xl"></div>
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-border shadow-sm">
             <p className="text-muted">No recent properties found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {properties.map((property) => (
              <PropertyCard key={property.id} {...(property as any)} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
