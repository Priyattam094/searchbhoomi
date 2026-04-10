"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type PropertyType = "Plot" | "Villa" | "Flat" | "Rental" | "";

interface SellFormData {
  propertyType: PropertyType;
  title: string;
  description: string;
  price: string;
  area: string;
  bedrooms: string;
  bathrooms: string;
  facing: string;
  floor: string;
  totalFloors: string;
  age: string;
  location: {
    address: string;
    city: string;
    state: string;
    pincode: string;
    lat: number;
    lng: number;
  };
  amenities: string[];
  images: File[];
  sellerRole: "Owner" | "Agent" | "Builder";
}

const defaultData: SellFormData = {
  propertyType: "",
  title: "",
  description: "",
  price: "",
  area: "",
  bedrooms: "",
  bathrooms: "",
  facing: "",
  floor: "",
  totalFloors: "",
  age: "",
  location: { address: "", city: "", state: "", pincode: "", lat: 20.5937, lng: 78.9629 }, // Default India center
  amenities: [],
  images: [],
  sellerRole: "Owner"
};

interface SellFormContextType {
  data: SellFormData;
  updateData: (fields: Partial<SellFormData>) => void;
  currentStep: number;
  nextStep: () => void;
  prevStep: () => void;
  setStep: (step: number) => void;
  totalSteps: number;
}

const SellFormContext = createContext<SellFormContextType | undefined>(undefined);

export function SellFormProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SellFormData>(defaultData);
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;

  const updateData = (fields: Partial<SellFormData>) => {
    setData(prev => ({ ...prev, ...fields }));
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, totalSteps));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  return (
    <SellFormContext.Provider value={{ data, updateData, currentStep, nextStep, prevStep, setStep: setCurrentStep, totalSteps }}>
      {children}
    </SellFormContext.Provider>
  );
}

export function useSellForm() {
  const context = useContext(SellFormContext);
  if (context === undefined) {
    throw new Error("useSellForm must be used within a SellFormProvider");
  }
  return context;
}
