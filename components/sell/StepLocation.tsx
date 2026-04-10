"use client";

import { useSellForm } from "@/store/SellFormContext";
import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { STATE_NAMES, getCitiesForState, getLocalitiesForCity } from "@/lib/location";
import "leaflet/dist/leaflet.css";

const MapWithPin = dynamic(() => import("./MapWithPin"), { ssr: false });

export default function StepLocation() {
  const { data, updateData, nextStep, prevStep } = useSellForm();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [cityInput, setCityInput] = useState(data.location.city);
  const [showCitySuggestions, setShowCitySuggestions] = useState(false);

  const citiesForState  = useMemo(() => getCitiesForState(data.location.state), [data.location.state]);
  const localities      = useMemo(() => getLocalitiesForCity(data.location.city), [data.location.city]);

  // City suggestions: filter the state's city list by what the user has typed
  const citySuggestions = useMemo(() => {
    if (!cityInput.trim() || !citiesForState.length) return [];
    return citiesForState.filter((c) =>
      c.toLowerCase().startsWith(cityInput.toLowerCase())
    );
  }, [cityInput, citiesForState]);

  /* ── handlers ─────────────────────────────────────────── */
  const handleStateChange = (state: string) => {
    setCityInput("");
    updateData({
      location: { ...data.location, state, city: "", locality: "" },
    });
  };

  const selectCity = (city: string) => {
    setCityInput(city);
    setShowCitySuggestions(false);
    updateData({
      location: { ...data.location, city, locality: "" },
    });
  };

  const handleCityBlur = () => {
    // Commit whatever the user typed, even if it's not in the list
    setTimeout(() => {
      setShowCitySuggestions(false);
      if (cityInput.trim()) {
        updateData({ location: { ...data.location, city: cityInput.trim(), locality: "" } });
      }
    }, 150);
  };

  const handleSearch = async () => {
    const q = searchQuery.trim();
    if (!q) return;
    setIsSearching(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q + ", India")}&limit=1`
      );
      const results = await res.json();
      if (results?.length > 0) {
        updateData({
          location: { ...data.location, lat: parseFloat(results[0].lat), lng: parseFloat(results[0].lon) },
        });
      } else {
        alert("Location not found. Try a more specific address or drop the pin manually.");
      }
    } catch {
      alert("Could not reach geocoding service. Please drop the pin manually.");
    } finally {
      setIsSearching(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!data.location.state) { alert("Please select a state."); return; }
    if (!data.location.city)  { alert("Please enter or select a city."); return; }
    nextStep();
  };

  return (
    <div className="max-w-4xl mx-auto animate-in slide-in-from-right fade-in">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-foreground mb-3">Where is your property located?</h2>
        <p className="text-muted">Select your state and city, then pin the exact location on the map.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* ── Address fields ── */}
          <div className="space-y-5">

            {/* State */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">State / UT *</label>
              <select
                required
                value={data.location.state}
                onChange={(e) => handleStateChange(e.target.value)}
                className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              >
                <option value="">Select a state</option>
                {STATE_NAMES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* City — autocomplete from state list, free-text fallback */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">City *</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  autoComplete="off"
                  value={cityInput}
                  onChange={(e) => {
                    setCityInput(e.target.value);
                    setShowCitySuggestions(true);
                    // also update form data live so validation passes
                    updateData({ location: { ...data.location, city: e.target.value, locality: "" } });
                  }}
                  onFocus={() => setShowCitySuggestions(true)}
                  onBlur={handleCityBlur}
                  placeholder={data.location.state ? "Type to search or enter city name" : "Select a state first"}
                  disabled={!data.location.state}
                  className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all disabled:bg-background disabled:cursor-not-allowed"
                />

                {/* Dropdown suggestions */}
                {showCitySuggestions && citySuggestions.length > 0 && (
                  <ul className="absolute z-30 left-0 right-0 top-full mt-1 bg-white border border-border rounded-xl shadow-lg max-h-52 overflow-y-auto">
                    {citySuggestions.map((city) => (
                      <li key={city}>
                        <button
                          type="button"
                          onMouseDown={() => selectCity(city)}
                          className="w-full text-left px-4 py-2.5 text-sm hover:bg-primary/5 hover:text-primary transition-colors font-medium"
                        >
                          {city}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                {/* "Not in list" helper */}
                {showCitySuggestions && cityInput.length > 1 && citySuggestions.length === 0 && data.location.state && (
                  <div className="absolute z-30 left-0 right-0 top-full mt-1 bg-white border border-border rounded-xl shadow-md px-4 py-3 text-xs text-muted">
                    No matching city found — your entry will be used as-is.
                  </div>
                )}
              </div>
              <p className="text-xs text-muted mt-1">
                {citiesForState.length > 0
                  ? `${citiesForState.length} cities known for ${data.location.state}. Can't find yours? Just type it.`
                  : "Type your city name directly."}
              </p>
            </div>

            {/* Locality */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Locality / Area</label>
              {localities.length > 0 ? (
                <select
                  value={data.location.locality}
                  onChange={(e) => updateData({ location: { ...data.location, locality: e.target.value } })}
                  className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                >
                  <option value="">Select a locality</option>
                  {localities.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                  <option value="Other">Other / Not listed</option>
                </select>
              ) : (
                <input
                  type="text"
                  value={data.location.locality}
                  onChange={(e) => updateData({ location: { ...data.location, locality: e.target.value } })}
                  placeholder="e.g. Anna Nagar, Phase 2"
                  className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              )}
            </div>

            {/* Street address */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Street Address / Landmark *</label>
              <input
                type="text"
                required
                value={data.location.address}
                onChange={(e) => updateData({ location: { ...data.location, address: e.target.value } })}
                placeholder="e.g. 12, 2nd Cross St, near Apollo Hospital"
                className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>

            {/* Pincode */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Pincode *</label>
              <input
                type="text"
                required
                maxLength={6}
                pattern="[0-9]{6}"
                value={data.location.pincode}
                onChange={(e) => updateData({ location: { ...data.location, pincode: e.target.value } })}
                placeholder="6-digit pincode"
                className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* ── Map ── */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-foreground">Pin on Map</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleSearch(); } }}
                placeholder="Search address to jump to location…"
                className="flex-1 bg-white border border-border px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              />
              <button
                type="button"
                onClick={handleSearch}
                disabled={isSearching}
                className="bg-accent text-foreground font-bold px-4 py-3 rounded-xl hover:bg-accent-dark transition-colors disabled:opacity-50 text-sm"
              >
                {isSearching ? "…" : "Go"}
              </button>
            </div>

            <div className="h-[320px] w-full bg-muted rounded-2xl overflow-hidden border border-border relative z-0">
              <MapWithPin
                position={{ lat: data.location.lat, lng: data.location.lng }}
                setPosition={(pos) => updateData({ location: { ...data.location, lat: pos.lat, lng: pos.lng } })}
              />
            </div>
            <p className="text-xs text-muted">Click anywhere on the map to pin the exact location.</p>

            <div className="flex gap-4 text-xs text-muted">
              <span>Lat: <strong className="text-foreground">{data.location.lat.toFixed(5)}</strong></span>
              <span>Lng: <strong className="text-foreground">{data.location.lng.toFixed(5)}</strong></span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-border">
          <button type="button" onClick={prevStep}
            className="text-muted hover:text-foreground font-semibold px-6 py-3 transition-colors">
            Back
          </button>
          <button type="submit"
            className="bg-primary text-white font-bold py-3.5 px-8 rounded-xl hover:bg-primary-dark transition-all shadow-sm">
            Continue
          </button>
        </div>
      </form>
    </div>
  );
}
