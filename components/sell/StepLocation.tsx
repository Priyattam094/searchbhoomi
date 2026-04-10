"use client";

import { useSellForm } from "@/store/SellFormContext";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";

// Import MapWithPin dynamically with ssr deactivated
const MapWithPin = dynamic(() => import("./MapWithPin"), { ssr: false });

export default function StepLocation() {

  const { data, updateData, nextStep, prevStep } = useSellForm();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery) return;
    setIsSearching(true);
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}`);
      const results = await res.json();
      if (results && results.length > 0) {
        updateData({ 
          location: { 
            ...data.location, 
            lat: parseFloat(results[0].lat), 
            lng: parseFloat(results[0].lon) 
          } 
        });
      } else {
        alert("Location not found. Please try another search term or drop the pin manually.");
      }
    } catch (error) {
      console.error("Geocoding failed", error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    nextStep();
  };

  return (
    <div className="max-w-4xl mx-auto animate-in slide-in-from-right fade-in">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-foreground mb-3">Where is your property located?</h2>
        <p className="text-muted">Provide the address and drop a pin on the map.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Street Address / Landmark *</label>
              <input 
                type="text" 
                required
                value={data.location.address}
                onChange={(e) => updateData({ location: { ...data.location, address: e.target.value } })}
                placeholder="e.g. 1st Main Rd, near Apollo Hospital"
                className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">City *</label>
                <input 
                  type="text" 
                  required
                  value={data.location.city}
                  onChange={(e) => updateData({ location: { ...data.location, city: e.target.value } })}
                  placeholder="e.g. Bangalore"
                  className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">State *</label>
                <input 
                  type="text" 
                  required
                  value={data.location.state}
                  onChange={(e) => updateData({ location: { ...data.location, state: e.target.value } })}
                  placeholder="e.g. Karnataka"
                  className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Pincode *</label>
              <input 
                type="text" 
                required
                value={data.location.pincode}
                onChange={(e) => updateData({ location: { ...data.location, pincode: e.target.value } })}
                placeholder="e.g. 560001"
                className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-semibold text-foreground mb-2">Pinpoint on Map *</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search area to jump to..."
                className="flex-1 bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleSearch(); } }}
              />
              <button 
                type="button"
                onClick={handleSearch}
                disabled={isSearching}
                className="bg-accent text-foreground font-bold px-4 py-3 rounded-xl hover:bg-accent-dark transition-colors disabled:opacity-50"
              >
                Search
              </button>
            </div>
            
            <div className="h-[300px] w-full bg-muted rounded-2xl overflow-hidden border border-border relative z-0">
               <MapWithPin 
                 position={{lat: data.location.lat, lng: data.location.lng}} 
                 setPosition={(pos) => updateData({ location: { ...data.location, lat: pos.lat, lng: pos.lng } })} 
               />
            </div>
            <p className="text-xs text-muted">Click anywhere on the map to set the exact location of your property.</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-border mt-8">
          <button 
            type="button" 
            onClick={prevStep}
            className="text-muted hover:text-foreground font-semibold px-6 py-3 transition-colors"
          >
            Back
          </button>
          <button 
            type="submit"
            className="bg-primary text-white font-bold py-3.5 px-8 rounded-xl hover:bg-primary-dark transition-all shadow-sm"
          >
            Continue
          </button>
        </div>
      </form>
    </div>
  );
}
