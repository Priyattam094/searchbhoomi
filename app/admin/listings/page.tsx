"use client";

import { useState, useEffect, useMemo } from "react";
import { collection, query, getDocs, doc, deleteDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Trash2, ExternalLink, ShieldCheck, ShieldAlert, Search, CheckCircle2, XCircle } from "lucide-react";
import Link from "next/link";
import { PROPERTIES_COLLECTION, PropertyListing } from "@/lib/firestore";

type Status = "all" | "active" | "pending" | "sold";

const STATUS_OPTS: { value: Status; label: string }[] = [
  { value: "all",     label: "All" },
  { value: "active",  label: "Active" },
  { value: "pending", label: "Pending" },
  { value: "sold",    label: "Sold / Rented" },
];

const TYPE_OPTS = ["All Types", "Plot", "Villa", "Flat", "Rental"];

export default function AdminListings() {
  const [listings, setListings]   = useState<PropertyListing[]>([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState("");
  const [statusFilter, setStatus] = useState<Status>("all");
  const [typeFilter, setType]     = useState("All Types");

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const snap = await getDocs(query(collection(db, PROPERTIES_COLLECTION)));
      setListings(snap.docs.map(d => ({ id: d.id, ...d.data() } as PropertyListing)));
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const filtered = useMemo(() => {
    return listings.filter(l => {
      const matchSearch = !search || (l.title ?? "").toLowerCase().includes(search.toLowerCase()) || (l.city ?? "").toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "all" || l.status === statusFilter || (statusFilter === "sold" && l.status === "rented");
      const matchType   = typeFilter === "All Types" || l.type === typeFilter;
      return matchSearch && matchStatus && matchType;
    });
  }, [listings, search, statusFilter, typeFilter]);

  const setListingStatus = async (id: string, status: string) => {
    try {
      await updateDoc(doc(db, PROPERTIES_COLLECTION, id), { status });
      setListings(prev => prev.map(l => l.id === id ? { ...l, status } : l));
    } catch (e) { console.error(e); alert("Failed to update status."); }
  };

  const toggleVerify = async (id: string, cur: boolean) => {
    try {
      await updateDoc(doc(db, PROPERTIES_COLLECTION, id), { isVerified: !cur });
      setListings(prev => prev.map(l => l.id === id ? { ...l, isVerified: !cur } : l));
    } catch (e) { console.error(e); alert("Failed to toggle verification."); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Permanently delete this listing?")) return;
    try {
      await deleteDoc(doc(db, PROPERTIES_COLLECTION, id));
      setListings(prev => prev.filter(l => l.id !== id));
    } catch (e) { console.error(e); alert("Failed to delete."); }
  };

  const fmt = (n: number) => {
    if (n >= 10_000_000) return `₹${(n / 10_000_000).toFixed(1)}Cr`;
    if (n >= 100_000)    return `₹${(n / 100_000).toFixed(1)}L`;
    return `₹${n.toLocaleString("en-IN")}`;
  };

  const statusBadge = (status: string) => {
    if (status === "active")  return "bg-emerald-100 text-emerald-700";
    if (status === "pending") return "bg-amber-100 text-amber-700";
    return "bg-slate-100 text-slate-600";
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right fade-in">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">All Properties</h1>
          <p className="text-slate-500 text-sm">{filtered.length} of {listings.length} listings</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-3 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by title or city…"
            className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-primary" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {STATUS_OPTS.map(o => (
            <button key={o.value} onClick={() => setStatus(o.value)}
              className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all border ${
                statusFilter === o.value ? "bg-primary text-white border-primary" : "bg-white text-slate-600 border-slate-200 hover:border-primary"
              }`}>
              {o.label}
            </button>
          ))}
        </div>
        <select value={typeFilter} onChange={e => setType(e.target.value)}
          className="border border-slate-200 px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-primary">
          {TYPE_OPTS.map(t => <option key={t}>{t}</option>)}
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" /></div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-5 py-3 text-left font-semibold">Property</th>
                  <th className="px-5 py-3 text-left font-semibold">City</th>
                  <th className="px-5 py-3 text-left font-semibold">Price</th>
                  <th className="px-5 py-3 text-left font-semibold">Status</th>
                  <th className="px-5 py-3 text-left font-semibold">Verified</th>
                  <th className="px-5 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.length > 0 ? filtered.map(l => (
                  <tr key={l.id} className="hover:bg-slate-50 transition-colors">
                    {/* Title */}
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-slate-100 overflow-hidden shrink-0">
                          {l.images?.[0] && <img src={l.images[0]} alt="" className="w-full h-full object-cover" />}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 line-clamp-1 max-w-[200px]">{l.title}</p>
                          <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">{l.type}</span>
                        </div>
                      </div>
                    </td>
                    {/* City */}
                    <td className="px-5 py-3 text-slate-500">{l.city ?? "—"}</td>
                    {/* Price */}
                    <td className="px-5 py-3 font-semibold text-slate-900">
                      {l.type === "Rental"
                        ? `${fmt(Number(l.monthlyRent ?? l.price ?? 0))}/mo`
                        : fmt(Number(l.price ?? 0))}
                    </td>
                    {/* Status with quick-change */}
                    <td className="px-5 py-3">
                      <select value={l.status ?? "pending"}
                        onChange={e => setListingStatus(l.id, e.target.value)}
                        className={`text-xs font-bold px-2 py-1 rounded-lg border-0 cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary ${statusBadge(l.status ?? "pending")}`}>
                        <option value="active">Active</option>
                        <option value="pending">Pending</option>
                        <option value="sold">Sold</option>
                        <option value="rented">Rented</option>
                      </select>
                    </td>
                    {/* Verify toggle */}
                    <td className="px-5 py-3">
                      <button onClick={() => toggleVerify(l.id, l.isVerified ?? false)}
                        title={l.isVerified ? "Remove verification" : "Mark as verified"}
                        className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                          l.isVerified ? "bg-emerald-50 text-emerald-600 hover:bg-emerald-100" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                        }`}>
                        {l.isVerified ? <ShieldCheck className="w-3.5 h-3.5" /> : <ShieldAlert className="w-3.5 h-3.5" />}
                        {l.isVerified ? "Verified" : "Unverified"}
                      </button>
                    </td>
                    {/* Actions */}
                    <td className="px-5 py-3 text-right">
                      <div className="flex justify-end gap-1">
                        {l.status === "pending" && (
                          <>
                            <button onClick={() => setListingStatus(l.id, "active")}
                              title="Approve" className="p-2 text-emerald-500 hover:bg-emerald-50 rounded-lg transition-colors">
                              <CheckCircle2 className="w-4 h-4" />
                            </button>
                            <button onClick={() => setListingStatus(l.id, "rejected")}
                              title="Reject" className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors">
                              <XCircle className="w-4 h-4" />
                            </button>
                          </>
                        )}
                        <Link href={`/property/${l.id}`} target="_blank"
                          className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <button onClick={() => handleDelete(l.id)}
                          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan={6} className="px-5 py-12 text-center text-slate-400">No listings match your filters.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
