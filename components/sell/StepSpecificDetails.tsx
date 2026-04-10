"use client";

import { useSellForm } from "@/store/SellFormContext";

export default function StepSpecificDetails() {
  const { data, updateData, nextStep, prevStep } = useSellForm();

  const isPlot = data.propertyType === "Plot";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    nextStep();
  };

  return (
    <div className="max-w-2xl mx-auto animate-in slide-in-from-right fade-in">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-foreground mb-3">Property Particulars</h2>
        <p className="text-muted">Tell us more details about the property.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {!isPlot && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Bedrooms</label>
              <select 
                value={data.bedrooms}
                onChange={(e) => updateData({ bedrooms: e.target.value })}
                className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              >
                <option value="">Select</option>
                {[1, 2, 3, 4, 5, "6+"].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Bathrooms</label>
              <select 
                value={data.bathrooms}
                onChange={(e) => updateData({ bathrooms: e.target.value })}
                className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              >
                <option value="">Select</option>
                {[1, 2, 3, 4, 5, "6+"].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Facing Direction</label>
            <select 
              value={data.facing}
              onChange={(e) => updateData({ facing: e.target.value })}
              className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            >
              <option value="">Select Direction</option>
              {["East", "West", "North", "South", "North-East", "South-East", "North-West", "South-West"].map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Age of Property</label>
            <select 
              value={data.age}
              onChange={(e) => updateData({ age: e.target.value })}
              className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            >
              <option value="">Select Age</option>
              {["New Construction", "0-1 Years", "1-5 Years", "5-10 Years", "10+ Years"].map(a => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>
        </div>

        {!isPlot && data.propertyType === "Flat" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Floor Number</label>
              <input 
                type="number" 
                value={data.floor}
                onChange={(e) => updateData({ floor: e.target.value })}
                placeholder="e.g. 5"
                className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Total Floors in Building</label>
              <input 
                type="number" 
                value={data.totalFloors}
                onChange={(e) => updateData({ totalFloors: e.target.value })}
                placeholder="e.g. 12"
                className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>
          </div>
        )}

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
