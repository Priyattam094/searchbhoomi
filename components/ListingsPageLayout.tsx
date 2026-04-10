"use client";

import { useState, useEffect } from "react";
import PropertyCard from "@/components/PropertyCard";
import { FilterSidebar, SortDropdown } from "@/components/FilterSidebar";
import { FilterX, SlidersHorizontal, MapPin } from "lucide-react";
import Link from "next/link";
import { collection, query, where, getDocs, orderBy, limit } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { PROPERTIES_COLLECTION, PropertyListing } from "@/lib/firestore";

interface ListingsPageLayoutProps {
  title: string;
  defaultType?: string;
}

export default function ListingsPageLayout({ title, defaultType }: ListingsPageLayoutProps) {
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [properties, setProperties] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        const qConstraints = [where("status", "==", "active")];
        
        if (defaultType) {
          qConstraints.push(where("type", "==", defaultType));
        }

        const q = query(
          collection(db, PROPERTIES_COLLECTION),
          ...qConstraints,
          orderBy("createdAt", "desc"),
          limit(24) // Simple pagination limit for now
        );

        const snapshot = await getDocs(q);
        const fetchedProps = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PropertyListing));
        setProperties(fetchedProps);
      } catch (error) {
        console.error("Error fetching properties:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [defaultType]);

  return (
    <div className="bg-background min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Breadcrumb & Title */}
        <div className="mb-8">
          <div className="flex items-center text-sm text-muted mb-2">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-foreground font-medium">{title}</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-2">{title}</h1>
              <p className="text-muted">Showing {properties.length} verified properties for you.</p>
            </div>
            <div className="flex items-center gap-3">
              <button 
                className="md:hidden flex-1 flex items-center justify-center gap-2 bg-white border border-border px-4 py-2.5 rounded-xl font-medium shadow-sm hover:bg-background"
                onClick={() => setShowMobileFilters(true)}
              >
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </button>
              <Link href="/map" className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-accent text-foreground font-bold px-5 py-2.5 rounded-xl shadow-sm hover:bg-accent-dark transition-colors">
                <MapPin className="w-4 h-4" /> Map View
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-72 shrink-0">
             <FilterSidebar />
          </div>

          {/* Main Content Area */}
          <div className="flex-1">
             <div className="flex justify-between items-center mb-6 bg-white p-3 rounded-2xl border border-border shadow-sm">
               <p className="text-sm font-medium text-muted pl-2">Showing results</p>
               <SortDropdown />
             </div>

             {/* Grid */}
             {loading ? (
                <div className="flex justify-center py-20">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
             ) : properties.length === 0 ? (
                <div className="text-center py-20 bg-slate-50 rounded-2xl border border-border">
                  <h3 className="text-xl font-bold text-foreground">No properties found</h3>
                  <p className="text-muted mt-2">Try adjusting your filters or check back later.</p>
                </div>
             ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {properties.map((prop) => (
                    <PropertyCard key={prop.id} {...(prop as any)} />
                  ))}
                </div>
             )}

             {/* Pagination (Mock) */}
             <div className="mt-12 flex justify-center">
               <nav className="flex items-center gap-2">
                 <button className="w-10 h-10 flex items-center justify-center rounded-xl border border-border bg-white text-muted hover:text-primary transition-colors disabled:opacity-50" disabled>&lt;</button>
                 <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-primary text-white font-bold shadow-sm">1</button>
                 <button className="w-10 h-10 flex items-center justify-center rounded-xl border border-border bg-white hover:border-primary hover:text-primary transition-colors">2</button>
                 <button className="w-10 h-10 flex items-center justify-center rounded-xl border border-border bg-white hover:border-primary hover:text-primary transition-colors">3</button>
                 <button className="w-10 h-10 flex items-center justify-center rounded-xl border border-border bg-white text-muted hover:text-primary transition-colors">&gt;</button>
               </nav>
             </div>
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden flex justify-end">
          <div className="w-full max-w-sm bg-white h-full overflow-y-auto animate-in slide-in-from-right">
            <div className="p-4 flex items-center justify-between border-b border-border sticky top-0 bg-white z-10">
              <h2 className="font-bold text-lg text-foreground">Filters</h2>
              <button onClick={() => setShowMobileFilters(false)} className="p-2 text-muted hover:text-foreground">
                <FilterX className="w-6 h-6" />
              </button>
            </div>
            <div className="p-4">
              <FilterSidebar />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
