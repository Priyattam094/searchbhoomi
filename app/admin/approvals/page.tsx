"use client";

import { useState, useEffect } from "react";
import { collection, query, where, getDocs, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Check, X, ExternalLink } from "lucide-react";
import Link from "next/link";
import { PROPERTIES_COLLECTION, PropertyListing } from "@/lib/firestore";

export default function AdminApprovals() {
  const [pendingListings, setPendingListings] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPendingListings();
  }, []);

  const fetchPendingListings = async () => {
    try {
      const q = query(collection(db, PROPERTIES_COLLECTION), where("status", "==", "pending"));
      const snapshot = await getDocs(q);
      setPendingListings(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PropertyListing)));
    } catch (error) {
      console.error("Error fetching pending listings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await updateDoc(doc(db, PROPERTIES_COLLECTION, id), { status: "active" });
      setPendingListings(prev => prev.filter(item => item.id !== id));
      alert("Listing approved successfully!");
    } catch (error) {
       console.error("Error approving:", error);
       alert("Failed to approve listing.");
    }
  };

  const handleReject = async (id: string) => {
    if (confirm("Are you sure you want to reject and delete this listing?")) {
      try {
        await deleteDoc(doc(db, PROPERTIES_COLLECTION, id));
        setPendingListings(prev => prev.filter(item => item.id !== id));
        alert("Listing rejected and deleted.");
      } catch (error) {
        console.error("Error rejecting:", error);
        alert("Failed to reject listing.");
      }
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right fade-in">
      <div className="flex justify-between items-center bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Pending Approvals</h1>
          <p className="text-slate-500">Review new property listings before they go live</p>
        </div>
        <div className="bg-amber-100 text-amber-600 font-bold px-4 py-2 rounded-xl">
          {pendingListings.length} Pending
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>
      ) : pendingListings.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-500 shadow-sm">
          No pending approvals at the moment.
        </div>
      ) : (
        <div className="grid gap-4">
          {pendingListings.map(listing => (
            <div key={listing.id} className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col md:flex-row gap-6 items-center shadow-sm">
              <div className="w-full md:w-32 h-24 rounded-2xl bg-slate-100 shrink-0 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {listing.images?.[0] ? <img src={listing.images[0]} alt="preview" className="w-full h-full object-cover" /> : null}
              </div>
              
              <div className="flex-1 w-full">
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">{listing.type}</span>
                  <span className="font-extrabold text-slate-900">₹{Number(listing.price).toLocaleString('en-IN')}</span>
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-1 truncate">{listing.title}</h3>
                <p className="text-sm text-slate-500 mb-2 truncate">{listing.location?.address}, {listing.city}</p>
                <div className="text-xs font-semibold text-slate-400">
                  Seller ID: {listing.sellerId} • Role: {listing.sellerRole}
                </div>
              </div>

              <div className="flex md:flex-col lg:flex-row gap-3 w-full md:w-auto shrink-0 border-t border-slate-200 pt-4 md:border-t-0 md:pt-0">
                <Link 
                  href={`/property/${listing.id}`} 
                  target="_blank"
                  className="flex-1 flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold py-2 px-4 rounded-xl transition-colors"
                >
                  <ExternalLink className="w-4 h-4" /> View
                </Link>
                <button 
                  onClick={() => handleReject(listing.id)}
                  className="flex-1 flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 font-semibold py-2 px-4 rounded-xl transition-colors"
                >
                  <X className="w-4 h-4" /> Reject
                </button>
                <button 
                  onClick={() => handleApprove(listing.id)}
                  className="flex-1 flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 px-6 rounded-xl transition-colors shadow-sm shadow-emerald-500/20"
                >
                  <Check className="w-4 h-4" /> Approve
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
