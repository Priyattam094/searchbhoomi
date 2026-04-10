import { db } from "./firebase";
import { 
  collection, doc, getDoc, setDoc, updateDoc, deleteDoc
} from "firebase/firestore";

export const PROPERTIES_COLLECTION = "properties";

export interface PropertyListing {
  id: string;
  title?: string;
  price?: number | string;
  type?: string;
  status?: string;
  isVerified?: boolean;
  location?: {
    address?: string;
    city?: string;
    lat?: number;
    lng?: number;
  };
  city?: string;
  area?: number | string;
  sellerId?: string;
  sellerRole?: string;
  images?: string[];
  description?: string;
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
