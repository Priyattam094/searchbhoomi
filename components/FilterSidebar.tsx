"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface FilterSidebarProps {
  propertyType?: string; // "Rental" to show rental-specific filters
}

function FilterSection({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border pb-5">
      <button
        className="flex items-center justify-between w-full mb-3 group"
        onClick={() => setOpen(!open)}
      >
        <h3 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">{title}</h3>
        {open ? <ChevronUp className="w-4 h-4 text-muted" /> : <ChevronDown className="w-4 h-4 text-muted" />}
      </button>
      {open && children}
    </div>
  );
}

export function FilterSidebar({ propertyType }: FilterSidebarProps) {
  const isRental = propertyType === "Rental";
  const [selectedBHK, setSelectedBHK] = useState<string[]>([]);

  const toggleBHK = (val: string) => {
    setSelectedBHK(prev => prev.includes(val) ? prev.filter(b => b !== val) : [...prev, val]);
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-border shadow-sm sticky top-24">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-lg text-foreground">Filters</h2>
        <button className="text-sm text-primary hover:underline">Clear All</button>
      </div>

      <div className="space-y-5">
        {/* Budget / Rent Range */}
        <FilterSection title={isRental ? "Monthly Rent (₹)" : "Budget (₹)"}>
          <div className="flex items-center gap-2">
            <input type="number" placeholder="Min" className="w-full bg-background border border-border px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-primary" />
            <span className="text-muted text-xs">to</span>
            <input type="number" placeholder="Max" className="w-full bg-background border border-border px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-primary" />
          </div>
          {!isRental && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {["< 30L", "30L–60L", "60L–1Cr", "1Cr–2Cr", "2Cr+"].map(r => (
                <button key={r} className="text-xs px-2.5 py-1 border border-border rounded-lg hover:border-primary hover:text-primary transition-colors bg-background">
                  {r}
                </button>
              ))}
            </div>
          )}
          {isRental && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {["< 10K", "10K–20K", "20K–40K", "40K–80K", "80K+"].map(r => (
                <button key={r} className="text-xs px-2.5 py-1 border border-border rounded-lg hover:border-primary hover:text-primary transition-colors bg-background">
                  {r}
                </button>
              ))}
            </div>
          )}
        </FilterSection>

        {/* BHK Type */}
        {!["Plot"].includes(propertyType || "") && (
          <FilterSection title="BHK Type">
            <div className="flex flex-wrap gap-2">
              {["1 RK", "1 BHK", "2 BHK", "3 BHK", "4 BHK", "4+ BHK"].map((bhk) => (
                <button
                  key={bhk}
                  onClick={() => toggleBHK(bhk)}
                  className={`px-3 py-1.5 border rounded-lg text-sm font-medium transition-colors ${
                    selectedBHK.includes(bhk)
                      ? "bg-primary text-white border-primary"
                      : "border-border text-foreground hover:border-primary hover:text-primary bg-background"
                  }`}
                >
                  {bhk}
                </button>
              ))}
            </div>
          </FilterSection>
        )}

        {/* Property Type */}
        {!propertyType && (
          <FilterSection title="Property Type">
            <div className="space-y-2">
              {['Plots', 'Villas', 'Flats', 'Rentals'].map((type) => (
                <label key={type} className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="rounded border-border text-primary focus:ring-primary w-4 h-4 cursor-pointer" />
                  <span className="text-sm text-foreground group-hover:text-primary transition-colors">{type}</span>
                </label>
              ))}
            </div>
          </FilterSection>
        )}

        {/* Furnishing (for Flats & Rentals) */}
        {(isRental || propertyType === "Flat" || propertyType === "Villa") && (
          <FilterSection title="Furnishing">
            <div className="space-y-2">
              {["Furnished", "Semi-Furnished", "Unfurnished"].map((f) => (
                <label key={f} className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="rounded border-border text-primary focus:ring-primary w-4 h-4 cursor-pointer" />
                  <span className="text-sm text-foreground group-hover:text-primary transition-colors">{f}</span>
                </label>
              ))}
            </div>
          </FilterSection>
        )}

        {/* Construction Status (for non-rental) */}
        {!isRental && (
          <FilterSection title="Construction Status" defaultOpen={false}>
            <div className="space-y-2">
              {["Ready to Move", "Under Construction", "New Launch"].map((s) => (
                <label key={s} className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="rounded border-border text-primary focus:ring-primary w-4 h-4 cursor-pointer" />
                  <span className="text-sm text-foreground group-hover:text-primary transition-colors">{s}</span>
                </label>
              ))}
            </div>
          </FilterSection>
        )}

        {/* Availability (Rental only) */}
        {isRental && (
          <FilterSection title="Available From">
            <input
              type="date"
              className="w-full bg-background border border-border px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-primary"
            />
          </FilterSection>
        )}

        {/* Tenant Preference (Rental only) */}
        {isRental && (
          <FilterSection title="Preferred Tenant">
            <div className="space-y-2">
              {["Family", "Bachelor", "Any"].map((t) => (
                <label key={t} className="flex items-center gap-2 cursor-pointer group">
                  <input type="radio" name="tenantPref" className="border-border text-primary focus:ring-primary w-4 h-4 cursor-pointer" />
                  <span className="text-sm text-foreground group-hover:text-primary transition-colors">{t}</span>
                </label>
              ))}
            </div>
          </FilterSection>
        )}

        {/* Area */}
        <FilterSection title="Area (sq.ft)" defaultOpen={false}>
          <div className="flex items-center gap-2">
            <input type="number" placeholder="Min" className="w-full bg-background border border-border px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-primary" />
            <span className="text-muted text-xs">to</span>
            <input type="number" placeholder="Max" className="w-full bg-background border border-border px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-primary" />
          </div>
        </FilterSection>

        {/* Posted By */}
        <FilterSection title="Posted By" defaultOpen={false}>
          <div className="space-y-2">
            {["Owner", "Agent", "Builder"].map((role) => (
              <label key={role} className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="rounded border-border text-primary focus:ring-primary w-4 h-4 cursor-pointer" />
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">{role}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Parking */}
        {!isRental && propertyType !== "Plot" && (
          <FilterSection title="Parking" defaultOpen={false}>
            <div className="space-y-2">
              {["Covered", "Open", "Both", "None"].map((p) => (
                <label key={p} className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="rounded border-border text-primary focus:ring-primary w-4 h-4 cursor-pointer" />
                  <span className="text-sm text-foreground group-hover:text-primary transition-colors">{p}</span>
                </label>
              ))}
            </div>
          </FilterSection>
        )}

        {/* Amenities */}
        <FilterSection title="Amenities" defaultOpen={false}>
          <div className="space-y-2">
            {['Gated Community', 'Park', 'Gym', 'Swimming Pool', 'Power Backup', 'Lift', 'Security', 'Club House'].map((amenity) => (
              <label key={amenity} className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="rounded border-border text-primary focus:ring-primary w-4 h-4 cursor-pointer" />
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">{amenity}</span>
              </label>
            ))}
          </div>
        </FilterSection>
      </div>

      <button className="w-full bg-primary text-white font-bold py-3 rounded-xl mt-5 hover:bg-primary-dark transition-colors shadow-sm">
        Apply Filters
      </button>
    </div>
  );
}

export function SortDropdown() {
  return (
    <select className="bg-white border border-border px-4 py-2 rounded-xl focus:outline-none focus:border-primary text-sm font-medium text-foreground cursor-pointer shadow-sm">
      <option value="relevance">Sort by: Relevance</option>
      <option value="newest">Newest First</option>
      <option value="price_asc">Price: Low to High</option>
      <option value="price_desc">Price: High to Low</option>
      <option value="area_desc">Area: Largest First</option>
    </select>
  );
}
