"use client";

import { useSellForm } from "@/store/SellFormContext";

export default function StepBasicDetails() {
  const { data, updateData, nextStep, prevStep } = useSellForm();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    nextStep();
  };

  return (
    <div className="max-w-2xl mx-auto animate-in slide-in-from-right fade-in">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-foreground mb-3">Basic Details</h2>
        <p className="text-muted">Give your listing a catchy title and set the price.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Property Title *</label>
          <input 
            type="text" 
            required
            value={data.title}
            onChange={(e) => updateData({ title: e.target.value })}
            placeholder="e.g. Spacious 3BHK in DLF Phase 3"
            className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Price (₹) *</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted font-medium">₹</span>
              <input 
                type="number" 
                required
                min="0"
                value={data.price}
                onChange={(e) => updateData({ price: e.target.value })}
                placeholder={data.propertyType === 'Rental' ? "Rent per month" : "Total price"}
                className="w-full bg-white border border-border pl-10 pr-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Build Area (sq.ft) *</label>
            <input 
              type="number" 
              required
              min="0"
              value={data.area}
              onChange={(e) => updateData({ area: e.target.value })}
              placeholder="e.g. 1500"
              className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Describe your property *</label>
          <textarea 
            required
            rows={5}
            value={data.description}
            onChange={(e) => updateData({ description: e.target.value })}
            placeholder="Mention key features, nearby landmarks, society amenities, etc."
            className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
          />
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
