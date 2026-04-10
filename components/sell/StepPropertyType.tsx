"use client";

import { useSellForm } from "@/store/SellFormContext";
import { Home, Building2, Map, Key } from "lucide-react";

export default function StepPropertyType() {
  const { data, updateData, nextStep } = useSellForm();

  const options = [
    { id: "Plot", icon: <Map className="w-8 h-8" />, label: "Plot / Land", desc: "Residential or Commercial plots" },
    { id: "Villa", icon: <Home className="w-8 h-8" />, label: "Villa / House", desc: "Independent houses and villas" },
    { id: "Flat", icon: <Building2 className="w-8 h-8" />, label: "Flat / Apartment", desc: "Apartments in buildings or societies" },
    { id: "Rental", icon: <Key className="w-8 h-8" />, label: "Rental", desc: "Properties for rent or lease" },
  ] as const;

  return (
    <div className="max-w-3xl mx-auto animate-in slide-in-from-right fade-in">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-foreground mb-3">What kind of property are you listing?</h2>
        <p className="text-muted">Select the type that best describes your property.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => updateData({ propertyType: opt.id })}
            className={`flex flex-col items-center text-center p-8 rounded-3xl border-2 transition-all duration-200 ${
              data.propertyType === opt.id 
                ? "border-primary bg-primary/5 text-primary shadow-sm" 
                : "border-border bg-white text-muted hover:border-primary hover:bg-primary/5 hover:text-primary"
            }`}
          >
            <div className="mb-4">{opt.icon}</div>
            <h3 className="font-bold text-xl mb-2 text-foreground">{opt.label}</h3>
            <p className="text-sm">{opt.desc}</p>
          </button>
        ))}
      </div>

      <div className="flex justify-end">
        <button
          onClick={nextStep}
          disabled={!data.propertyType}
          className="bg-primary text-white font-bold py-3.5 px-8 rounded-xl hover:bg-primary-dark transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
