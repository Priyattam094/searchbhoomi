"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState, useEffect } from "react";
import { collection, query, getDocs, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import PropertyCard from "@/components/PropertyCard";
import { Search } from "lucide-react";
import Link from "next/link";
import { PROPERTIES_COLLECTION, PropertyListing } from "@/lib/firestore";

function SearchResults() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";
  
  const [results, setResults] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      try {
        // In a real app with Algolia/Elasticsearch this would be a full-text search.
        // With basic Firestore, we do a simplistic client-side filter for Phase 1 demo
        // by fetching active properties and filtering by title/city/location.
        const activeQ = query(collection(db, PROPERTIES_COLLECTION), where("status", "==", "active"));
        const snapshot = await getDocs(activeQ);
        
        const allActive = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PropertyListing));
        
        const filtered = allActive.filter((item: PropertyListing) => 
          (item.title && item.title.toLowerCase().includes(q.toLowerCase())) || 
          (item.city && item.city.toLowerCase().includes(q.toLowerCase())) ||
          (item.location && item.location.address && item.location.address.toLowerCase().includes(q.toLowerCase()))
        );
        
        setResults(filtered);
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setLoading(false);
      }
    };

    if (q) {
      fetchResults();
    } else {
      setResults([]);
      setLoading(false);
    }
  }, [q]);

  return (
    <div className="bg-background min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-10 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Search Results for &quot;<span className="text-primary">{q}</span>&quot;
          </h1>
          <p className="text-muted">Found {results.length} properties matching your criteria</p>
        </div>

        {loading ? (
          <div className="flex justify-center p-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : results.length === 0 ? (
          <div className="bg-white rounded-3xl border border-border p-16 text-center shadow-sm max-w-2xl mx-auto flex flex-col items-center">
             <div className="w-24 h-24 bg-primary/5 text-primary rounded-full flex items-center justify-center mb-6">
                <Search className="w-10 h-10" />
             </div>
             <h2 className="text-2xl font-bold text-foreground mb-3">No results found</h2>
             <p className="text-muted mb-8">We couldn&apos;t find anything matching &quot;{q}&quot;. Try adjusting your search term or browsing all properties.</p>
             <Link href="/properties" className="bg-primary text-white font-bold px-8 py-3.5 rounded-xl hover:bg-primary-dark transition-all shadow-sm">
                Browse All Properties
             </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {results.map(property => (
              <PropertyCard key={property.id} {...(property as any)} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default function SearchResultsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>}>
      <SearchResults />
    </Suspense>
  );
}
