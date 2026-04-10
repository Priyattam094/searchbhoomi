"use client";

import PropertyCard from "../PropertyCard";

import { useState, useEffect } from "react";
import { collection, query, where, getDocs, limit } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { PROPERTIES_COLLECTION, PropertyListing } from "@/lib/firestore";

export default function SimilarProperties({ type, city, currentId }: { type: string, city: string, currentId?: string }) {
  const [properties, setProperties] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSimilar = async () => {
      try {
        if (!type && !city) return;
        
        let qConstraints = [where("status", "==", "active")];
        if (type) qConstraints.push(where("type", "==", type));
        if (city) qConstraints.push(where("city", "==", city));

        const q = query(
          collection(db, PROPERTIES_COLLECTION),
          ...qConstraints,
          limit(4) // Fetch 4, we will filter out the current one on client
        );

        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PropertyListing));
        
        // Filter out the current property being viewed
        const filteredData = currentId ? data.filter(p => p.id !== currentId) : data;
        setProperties(filteredData.slice(0, 3)); // Show top 3 max
      } catch (err) {
        console.error("Error fetching similar properties:", err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchSimilar();
  }, [type, city, currentId]);

  return (
    <div className="mt-16 pt-16 border-t border-border">
      <h2 className="text-3xl font-bold text-foreground mb-8">Similar Properties you might like</h2>
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(n => (
            <div key={n} className="h-[350px] bg-slate-100 animate-pulse rounded-2xl"></div>
          ))}
        </div>
      ) : properties.length === 0 ? (
        <div className="text-muted text-center py-8 bg-slate-50 rounded-2xl border border-border">
          No similar properties found in {city}.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {properties.map((prop) => (
            <PropertyCard key={prop.id} {...(prop as any)} />
          ))}
        </div>
      )}
    </div>
  );
}
