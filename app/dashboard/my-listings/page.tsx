"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/store/AuthContext";
import { collection, query, where, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Building2, Edit, Trash2, ExternalLink, AlertCircle } from "lucide-react";
import Link from "next/link";
import { PROPERTIES_COLLECTION, PropertyListing } from "@/lib/firestore";

export default function MyListingsPage() {
  const { user } = useAuth();
  const [listings, setListings] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMyListings() {
      if (!user) return;
      try {
        const q = query(collection(db, PROPERTIES_COLLECTION), where("sellerId", "==", user.uid));
        const querySnapshot = await getDocs(q);
        const userListings = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PropertyListing));
        setListings(userListings);
      } catch (err) {
        console.error("Error fetching listings:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchMyListings();
  }, [user]);

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this listing? This cannot be undone.")) {
      try {
        await deleteDoc(doc(db, PROPERTIES_COLLECTION, id));
        setListings(listings.filter(listing => listing.id !== id));
      } catch (err) {
        console.error("Error deleting property:", err);
      }
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-3xl border border-border shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Listings</h1>
          <p className="text-muted">Manage your property advertisements</p>
        </div>
        <Link href="/sell" className="bg-primary text-white font-bold py-2.5 px-6 rounded-xl hover:bg-primary-dark transition-colors shadow-sm">
          Add New
        </Link>
      </div>

      {listings.length === 0 ? (
        <div className="bg-white rounded-3xl border border-border p-12 text-center flex flex-col items-center justify-center">
          <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
            <Building2 className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">No listings found</h3>
          <p className="text-muted mb-6 max-w-sm">You haven&apos;t posted any properties yet. Start your journey by creating your first listing.</p>
          <Link href="/sell" className="bg-primary text-white font-bold py-3 px-8 rounded-xl shadow-sm hover:bg-primary-dark transition-all">
            List a Property
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {listings.map((property) => (
             <div key={property.id} className="bg-white rounded-3xl border border-border p-4 flex flex-col md:flex-row gap-6 items-center shadow-sm hover:shadow-md transition-shadow">
               <div className="w-full md:w-48 h-32 rounded-2xl overflow-hidden shrink-0 bg-muted relative">
                 {/* eslint-disable-next-line @next/next/no-img-element */}
                 <img src={property.images?.[0] || 'https://images.unsplash.com/photo-1560518883-ce09059eeefa?auto=format&fit=crop&q=80&w=400'} alt={property.title} className="w-full h-full object-cover" />
                 <span className={`absolute top-2 left-2 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider backdrop-blur-sm shadow-sm ${
                   property.status === 'active' ? 'bg-emerald-500/90 text-white' : 
                   property.status === 'pending' ? 'bg-amber-500/90 text-white' : 'bg-red-500/90 text-white'
                 }`}>
                   {property.status}
                 </span>
               </div>
               
               <div className="flex-1 min-w-0">
                 <div className="flex justify-between items-start mb-1">
                   <h3 className="text-lg font-bold text-foreground truncate shrink pr-4">{property.title}</h3>
                   <span className="font-extrabold shrink-0 text-foreground">₹{Number(property.price).toLocaleString('en-IN')}</span>
                 </div>
                 <p className="text-muted text-sm mb-3 truncate">{property.location?.address}, {property.location?.city}</p>
                 
                 <div className="flex items-center gap-4 text-xs font-semibold text-muted bg-background/50 inline-flex p-2 rounded-xl group">
                   <span>{property.type}</span>
                   <span className="w-1 h-1 rounded-full bg-border"></span>
                   <span>{property.area} sq.ft</span>
                   {property.status === 'pending' && (
                     <>
                       <span className="w-1 h-1 rounded-full bg-border"></span>
                       <span className="text-amber-600 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Awaiting Approval</span>
                     </>
                   )}
                 </div>
               </div>

               <div className="flex md:flex-col gap-2 w-full md:w-auto shrink-0 border-t border-border pt-4 md:border-t-0 md:pt-0">
                 <Link href={`/property/${property.id}`} className="flex-1 md:flex-none bg-background hover:bg-white border border-border text-foreground font-semibold py-2 px-4 rounded-xl text-center text-sm transition-colors flex items-center justify-center gap-2">
                   <ExternalLink className="w-4 h-4" /> View
                 </Link>
                 <button className="flex-1 md:flex-none bg-background hover:bg-white border border-border text-foreground font-semibold py-2 px-4 rounded-xl text-center text-sm transition-colors flex items-center justify-center gap-2">
                    <Edit className="w-4 h-4" /> Edit
                 </button>
                 <button onClick={() => handleDelete(property.id)} className="flex-1 md:flex-none bg-red-50 text-red-600 hover:bg-red-100 font-semibold py-2 px-4 rounded-xl text-center text-sm transition-colors flex items-center justify-center gap-2">
                    <Trash2 className="w-4 h-4" /> Delete
                 </button>
               </div>
             </div>
          ))}
        </div>
      )}
    </div>
  );
}
