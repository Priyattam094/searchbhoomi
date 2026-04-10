"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type PropertyType = "Plot" | "Villa" | "Flat" | "Rental" | "";

interface SellFormData {
  propertyType: PropertyType;

  // --- Common ---
  title: string;
  description: string;
  sellerRole: "Owner" | "Agent" | "Builder";
  facing: string;
  age: string;

  // --- Price ---
  price: string;           // sale price for Buy types; monthly rent for Rental
  securityDeposit: string; // Rental only

  // --- Area ---
  area: string;            // Built-up area sq.ft (Villa/Flat/Rental) OR plot area sq.yd (Plot)
  carpetArea: string;      // Flat/Rental only
  plotArea: string;        // Villa (separate plot area) + Plot

  // --- Plot-specific ---
  plotWidth: string;
  plotLength: string;
  plotNumber: string;
  isCornerPlot: boolean;
  roadFacingWidth: string; // feet
  zoneType: "Residential" | "Commercial" | "Industrial" | "Agricultural" | "";
  isApproved: boolean;     // DTCP/CMDA/RERA approved
  approvalType: string;    // "DTCP" | "CMDA" | "RERA" | "Panchayat"
  approvalNumber: string;
  hasWaterConnection: boolean;
  hasElectricityConnection: boolean;
  hasBoundaryWall: boolean;
  soilType: string;        // "Black" | "Red" | "Sandy" | "Loamy"
  roadAccessType: string;  // "Tar Road" | "Concrete" | "Gravel" | "Kachha"

  // --- Villa/Flat/Rental ---
  bedrooms: string;
  bathrooms: string;
  floor: string;
  totalFloors: string;
  furnishing: "Furnished" | "Semi-Furnished" | "Unfurnished" | "";
  parking: "Covered" | "Open" | "Both" | "None" | "";
  maintenanceCharge: string;
  powerBackup: "Full" | "Partial" | "None" | "";
  waterSource: "Municipal" | "Borewell" | "Both" | "";
  hasGarden: boolean;      // Villa only
  gardenArea: string;      // Villa only (sq.ft)
  hasLift: boolean;        // Flat only

  // --- Non-rental sale ---
  constructionStatus: "Ready to Move" | "Under Construction" | "New Launch" | "";
  transactionType: "New Property" | "Resale" | "";
  ownershipType: "Freehold" | "Leasehold" | "Co-operative Society" | "Power of Attorney" | "";
  reraNumber: string;

  // --- Rental-specific ---
  availableFrom: string;
  tenantPreference: "Family" | "Bachelor" | "Any";
  isPetFriendly: boolean;

  // --- Location ---
  location: {
    address: string;
    locality: string;
    city: string;
    state: string;
    pincode: string;
    lat: number;
    lng: number;
  };

  amenities: string[];
  images: File[];
}

const defaultData: SellFormData = {
  propertyType: "",
  title: "",
  description: "",
  sellerRole: "Owner",
  facing: "",
  age: "",
  price: "",
  securityDeposit: "",
  area: "",
  carpetArea: "",
  plotArea: "",
  plotWidth: "",
  plotLength: "",
  plotNumber: "",
  isCornerPlot: false,
  roadFacingWidth: "",
  zoneType: "",
  isApproved: false,
  approvalType: "",
  approvalNumber: "",
  hasWaterConnection: false,
  hasElectricityConnection: false,
  hasBoundaryWall: false,
  soilType: "",
  roadAccessType: "",
  bedrooms: "",
  bathrooms: "",
  floor: "",
  totalFloors: "",
  furnishing: "",
  parking: "",
  maintenanceCharge: "",
  powerBackup: "",
  waterSource: "",
  hasGarden: false,
  gardenArea: "",
  hasLift: false,
  constructionStatus: "",
  transactionType: "",
  ownershipType: "",
  reraNumber: "",
  availableFrom: "",
  tenantPreference: "Any",
  isPetFriendly: false,
  location: { address: "", locality: "", city: "", state: "", pincode: "", lat: 11.1271, lng: 78.6569 }, // Tamil Nadu center
  amenities: [],
  images: [],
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
    setData((prev) => ({ ...prev, ...fields }));
  };

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  return (
    <SellFormContext.Provider value={{ data, updateData, currentStep, nextStep, prevStep, setStep: setCurrentStep, totalSteps }}>
      {children}
    </SellFormContext.Provider>
  );
}

export function useSellForm() {
  const ctx = useContext(SellFormContext);
  if (!ctx) throw new Error("useSellForm must be used within SellFormProvider");
  return ctx;
}
