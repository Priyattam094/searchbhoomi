import { useState, useEffect } from "react";
import { collection, query, where, getDocs, limit, QueryConstraint } from "firebase/firestore";
import { db } from "@/lib/firebase";

export function useProperties(type?: string) {
  const [properties, setProperties] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProperties() {
      try {
        setLoading(true);
        const qConstraints: QueryConstraint[] = [];
        
        if (type) {
           qConstraints.push(where("type", "==", type));
        }
        
        qConstraints.push(limit(20));
        
        const q = query(collection(db, "properties"), ...qConstraints);
        const querySnapshot = await getDocs(q);
        const props = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setProperties(props);
      } catch (err) {
        console.error("Error fetching properties", err);
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    }
    
    fetchProperties();
  }, [type]);

  return { properties, loading, error };
}
