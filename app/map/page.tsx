"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";
import { FilterSidebar } from "@/components/FilterSidebar";
import { FilterX, SlidersHorizontal, MapPin } from "lucide-react";

// Dynamically import react-leaflet components
const MapContainer = dynamic(() => import("react-leaflet").then((mod) => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import("react-leaflet").then((mod) => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import("react-leaflet").then((mod) => mod.Marker), { ssr: false });
const Popup = dynamic(() => import("react-leaflet").then((mod) => mod.Popup), { ssr: false });

import { collection, query, where, getDocs, limit } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { PROPERTIES_COLLECTION, PropertyListing } from "@/lib/firestore";

export default function MapViewPage() {
  const [mounted, setMounted] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [properties, setProperties] = useState<PropertyListing[]>([]);

  useEffect(() => {
    const fetchProps = async () => {
      try {
        const q = query(
          collection(db, PROPERTIES_COLLECTION),
          where("status", "==", "active"),
          limit(100) // limit pins for performance
        );
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PropertyListing));
        // Filter out properties without coordinates
        setProperties(data.filter(p => p.location?.lat && p.location?.lng));
      } catch (err) {
        console.error("Error fetching map properties:", err);
      }
    };
    
    fetchProps();
  }, []);

  useEffect(() => {
    setMounted(true);
    import("leaflet").then((L) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });
    });
  }, []);

  const formatPrice = (amount: number) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  return (
    <div className="flex h-[calc(100vh-80px)] overflow-hidden bg-background">
      
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-80 shrink-0 border-r border-border bg-white overflow-y-auto p-4 z-10 custom-scrollbar">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2 mb-6 pt-2">
          <MapPin className="w-5 h-5 text-primary" /> Map View
        </h2>
        <FilterSidebar />
      </div>

      {/* Main Map Area */}
      <div className="flex-1 relative z-0">
        
        {/* Mobile Header Overlay */}
        <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-center lg:hidden">
          <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl border border-border/50 shadow-sm font-bold text-foreground flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" /> India
          </div>
          <button 
            onClick={() => setShowMobileFilters(true)}
            className="bg-primary text-white p-2.5 rounded-xl shadow-sm flex items-center justify-center"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>

        {mounted ? (
          <MapContainer 
            center={[20.5937, 78.9629]} // Center of India
            zoom={5} 
            scrollWheelZoom={true}
            className="h-full w-full custom-map"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" // Cleaner, lighter map style for real estate
            />
            
            {properties.map(prop => prop.location?.lat && prop.location?.lng ? (
              <Marker key={prop.id} position={[prop.location.lat, prop.location.lng]}>
                <Popup className="property-popup">
                  <div className="w-48 p-0 -m-3">
                    <a href={`/property/${prop.id}`} className="block relative h-24 mb-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={prop.images?.[0] || '/placeholder-home.jpg'} alt={prop.title} className="w-full h-full object-cover rounded-t-lg" />
                      <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded backdrop-blur-sm font-bold">
                        {prop.type}
                      </span>
                    </a>
                    <div className="px-2 pb-2">
                      <p className="font-extrabold text-primary mb-0.5 mt-2 text-sm">{formatPrice(Number(prop.price) || 0)}</p>
                      <h3 className="font-semibold text-foreground text-xs leading-tight mb-1 truncate">{prop.title}</h3>
                      <a href={`/property/${prop.id}`} className="text-[10px] font-bold text-primary hover:underline block mt-2 pb-1 text-center bg-primary/5 rounded py-1 border border-primary/20">
                        View Details
                      </a>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ) : null)}
          </MapContainer>
        ) : (
          <div className="h-full w-full bg-muted animate-pulse flex items-center justify-center">Loading map...</div>
        )}
      </div>

      {/* Mobile Filters Modal */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden flex justify-start">
          <div className="w-full max-w-[300px] bg-white h-full overflow-y-auto animate-in slide-in-from-left">
            <div className="p-4 flex items-center justify-between border-b border-border sticky top-0 bg-white z-10">
              <h2 className="font-bold text-lg text-foreground flex items-center gap-2"><MapPin className="w-5 h-5" /> Map Filters</h2>
              <button onClick={() => setShowMobileFilters(false)} className="p-2 text-muted hover:text-foreground bg-background rounded-full">
                <FilterX className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4">
              <FilterSidebar />
            </div>
          </div>
        </div>
      )}

      {/* Custom styles for Leaflet elements */}
      <style dangerouslySetInnerHTML={{__html: `
        .leaflet-popup-content-wrapper { padding: 0; overflow: hidden; border-radius: 0.75rem; border: 1px solidhsl(var(--border)); box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1); }
        .leaflet-popup-content { margin: 0; line-height: 1.4; }
        .leaflet-container a.leaflet-popup-close-button { color: white; text-shadow: 0 1px 2px black; top: 4px; right: 4px; z-index: 10; font-weight: bold; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.3); border-radius: 50%; opacity: 0.8; }
        .leaflet-container a.leaflet-popup-close-button:hover { opacity: 1; color: white; background: rgba(0,0,0,0.6); }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background-color:hsl(var(--border)); border-radius: 20px; }
      `}} />

    </div>
  );
}
