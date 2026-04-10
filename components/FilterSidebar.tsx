export function FilterSidebar() {
  return (
    <div className="bg-white p-6 rounded-2xl border border-border shadow-sm sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-bold text-lg text-foreground">Filters</h2>
        <button className="text-sm text-primary hover:underline">Clear All</button>
      </div>

      <div className="space-y-6">
        {/* Budget */}
        <div>
          <h3 className="font-semibold text-foreground mb-3 text-sm">Budget</h3>
          <div className="flex items-center gap-2">
            <input type="number" placeholder="Min" className="w-full bg-background border border-border px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-primary" />
            <span className="text-muted">-</span>
            <input type="number" placeholder="Max" className="w-full bg-background border border-border px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-primary" />
          </div>
        </div>

        {/* Property Type */}
        <div>
          <h3 className="font-semibold text-foreground mb-3 text-sm">Property Type</h3>
          <div className="space-y-2">
            {['Plots', 'Villas', 'Flats', 'Rentals'].map((type) => (
              <label key={type} className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="rounded border-border text-primary focus:ring-primary w-4 h-4 cursor-pointer" />
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">{type}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Bedrooms */}
        <div>
          <h3 className="font-semibold text-foreground mb-3 text-sm">Bedrooms</h3>
          <div className="flex flex-wrap gap-2">
            {['1', '2', '3', '4', '5+'].map((bed) => (
              <button key={bed} className="px-3 py-1.5 border border-border rounded-lg text-sm text-foreground hover:border-primary hover:text-primary transition-colors bg-background">
                {bed}
              </button>
            ))}
          </div>
        </div>

        {/* Build Area */}
        <div>
          <h3 className="font-semibold text-foreground mb-3 text-sm">Area (sq.ft)</h3>
          <div className="flex items-center gap-2">
            <input type="number" placeholder="Min Area" className="w-full bg-background border border-border px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-primary" />
          </div>
        </div>
        
        {/* Amenities (mock) */}
        <div>
          <h3 className="font-semibold text-foreground mb-3 text-sm">Amenities</h3>
          <div className="space-y-2">
            {['Gated Community', 'Park', 'Gym', 'Swimming Pool'].map((amenity) => (
              <label key={amenity} className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="rounded border-border text-primary focus:ring-primary w-4 h-4 cursor-pointer" />
                <span className="text-sm text-foreground group-hover:text-primary transition-colors">{amenity}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
      
      <button className="w-full bg-primary text-white font-bold py-3 rounded-xl mt-6 hover:bg-primary-dark transition-colors shadow-sm">
        Apply Filters
      </button>
    </div>
  );
}

export function SortDropdown() {
  return (
    <select className="bg-white border border-border px-4 py-2 rounded-xl focus:outline-none focus:border-primary text-sm font-medium text-foreground cursor-pointer shadow-sm">
      <option value="relevance">Sort by: Relevance</option>
      <option value="newest">Sort by: Newest First</option>
      <option value="price_asc">Sort by: Price (Low to High)</option>
      <option value="price_desc">Sort by: Price (High to Low)</option>
      <option value="area_desc">Sort by: Area (Largest)</option>
    </select>
  );
}
