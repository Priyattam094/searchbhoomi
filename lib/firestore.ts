import { db } from "./firebase";
import {
  collection, doc, getDoc, setDoc, updateDoc, deleteDoc,
} from "firebase/firestore";

export const PROPERTIES_COLLECTION = "properties";

export interface PropertyListing {
  id: string;
  title?: string;
  type?: string;          // "Plot" | "Villa" | "Flat" | "Rental"
  status?: string;        // "active" | "pending" | "sold" | "rented"
  isVerified?: boolean;

  // Price
  price?: number | string;         // sale price (non-rental) or monthly rent (rental)
  monthlyRent?: number;
  securityDeposit?: number;

  // Location
  location?: {
    address?: string;
    locality?: string;
    city?: string;
    lat?: number;
    lng?: number;
  };
  city?: string;

  // Area
  area?: number | string;       // Built-up area sq.ft
  carpetArea?: number | string; // Carpet area sq.ft
  plotArea?: number | string;   // Plot area sq.yd (Plot/Villa)

  // Plot-specific
  plotWidth?: number | string;
  plotLength?: number | string;
  plotNumber?: string;
  isCornerPlot?: boolean;
  roadFacingWidth?: number | string;
  zoneType?: string;
  isApproved?: boolean;
  approvalType?: string;
  approvalNumber?: string;
  hasWaterConnection?: boolean;
  hasElectricityConnection?: boolean;
  hasBoundaryWall?: boolean;
  soilType?: string;
  roadAccessType?: string;

  // Villa/Flat/Rental
  beds?: number;
  baths?: number;
  facing?: string;
  floor?: number;
  totalFloors?: number;
  age?: string;
  furnishing?: "Furnished" | "Semi-Furnished" | "Unfurnished";
  parking?: "Covered" | "Open" | "Both" | "None";
  maintenanceCharge?: number;
  powerBackup?: "Full" | "Partial" | "None";
  waterSource?: "Municipal" | "Borewell" | "Both";
  hasGarden?: boolean;
  gardenArea?: number;
  hasLift?: boolean;

  // Sale-specific
  constructionStatus?: "Ready to Move" | "Under Construction" | "New Launch";
  transactionType?: "New Property" | "Resale";
  ownershipType?: "Freehold" | "Leasehold" | "Co-operative Society" | "Power of Attorney";
  reraNumber?: string;

  // Rental-specific
  availableFrom?: string;
  tenantPreference?: "Family" | "Bachelor" | "Any";
  isPetFriendly?: boolean;

  // Media & meta
  images?: string[];
  description?: string;
  amenities?: string[];
  sellerId?: string;
  sellerRole?: string;
  seller?: {
    name?: string;
    role?: string;
    memberSince?: string;
    phone?: string;
    whatsapp?: string;
    isVerified?: boolean;
  };
  stats?: object;
  details?: object;
  createdAt?: any;
  updatedAt?: any;
  [key: string]: any;
}

export async function getPropertyById(id: string) {
  const docRef = doc(db, PROPERTIES_COLLECTION, id);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
}

export async function createProperty(data: Record<string, unknown>) {
  const newRef = doc(collection(db, PROPERTIES_COLLECTION));
  await setDoc(newRef, { ...data, id: newRef.id, createdAt: new Date() });
  return newRef.id;
}

export async function updateProperty(id: string, data: Record<string, unknown>) {
  const docRef = doc(db, PROPERTIES_COLLECTION, id);
  await updateDoc(docRef, { ...data, updatedAt: new Date() });
}

export async function deleteProperty(id: string) {
  const docRef = doc(db, PROPERTIES_COLLECTION, id);
  await deleteDoc(docRef);
}
