"use client";

import { useState, useEffect } from "react";
import { collection, query, where, getDocs, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  Check, X, ExternalLink, MapPin, BedDouble, Square,
  ShieldCheck, Sofa,
} from "lucide-react";
import Link from "next/link";
import { PROPERTIES_COLLECTION, PropertyListing } from "@/lib/firestore";

function Badge({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded ${color}`}>
      {children}
    </span>
  );
}

function DetailChip({ label, value }: { label: string; value?: string | number | boolean | null }) {
  if (value === undefined || value === null || value === "" || value === false) return null;
  const display = value === true ? "Yes" : String(value);
  return (
    <div className="flex flex-col">
      <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wide">{label}</span>
      <span className="text-slate-700 text-sm font-semibold">{display}</span>
    </div>
  );
}

export default function AdminApprovals() {
  const [pending, setPending] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => { fetchPending(); }, []);

  const fetchPending = async () => {
    try {
      const q = query(collection(db, PROPERTIES_COLLECTION), where("status", "==", "pending"));
      const snap = await getDocs(q);
      setPending(snap.docs.map(d => ({ id: d.id, ...d.data() } as PropertyListing)));
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const approve = async (id: string) => {
    try {
      await updateDoc(doc(db, PROPERTIES_COLLECTION, id), { status: "active" });
      setPending(prev => prev.filter(l => l.id !== id));
    } catch (e) { console.error(e); alert("Failed to approve."); }
  };

  const reject = async (id: string) => {
    if (!confirm("Reject and delete this listing permanently?")) return;
    try {
      await deleteDoc(doc(db, PROPERTIES_COLLECTION, id));
      setPending(prev => prev.filter(l => l.id !== id));
    } catch (e) { console.error(e); alert("Failed to reject."); }
  };

  const fmt = (n: number) => {
    if (n >= 10_000_000) return `₹${(n / 10_000_000).toFixed(2)} Cr`;
    if (n >= 100_000)    return `₹${(n / 100_000).toFixed(2)} Lac`;
    return `₹${n.toLocaleString("en-IN")}`;
  };

  const typeColor: Record<string, string> = {
    Plot: "bg-amber-100 text-amber-700",
    Villa: "bg-emerald-100 text-emerald-700",
    Flat: "bg-blue-100 text-blue-700",
    Rental: "bg-purple-100 text-purple-700",
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right fade-in">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Pending Approvals</h1>
          <p className="text-slate-500 text-sm">Review listings before they go live on SearchBhoomi</p>
        </div>
        <span className={`font-bold px-4 py-2 rounded-xl text-sm ${pending.length > 0 ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-500"}`}>
          {pending.length} Pending
        </span>
      </div>

      {loading ? (
        <div className="flex justify-center p-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      ) : pending.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-14 text-center shadow-sm">
          <Check className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-700">All caught up!</h3>
          <p className="text-slate-400 mt-1">No pending approvals at the moment.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {pending.map(l => {
            const isRental = l.type === "Rental";
            const isPlot   = l.type === "Plot";
            const isOpen   = expanded === l.id;

            return (
              <div key={l.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                {/* ── Summary row ── */}
                <div className="flex flex-col md:flex-row gap-5 p-5 items-start">
                  {/* Thumbnail */}
                  <div className="w-full md:w-36 h-28 rounded-xl bg-slate-100 shrink-0 overflow-hidden">
                    {l.images?.[0]
                      ? <img src={l.images[0]} alt="" className="w-full h-full object-cover" />
                      : <div className="w-full h-full flex items-center justify-center text-slate-300 text-sm">No image</div>
                    }
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <Badge color={typeColor[l.type ?? ""] ?? "bg-slate-100 text-slate-600"}>{l.type}</Badge>
                      {isRental && <Badge color="bg-blue-100 text-blue-700">For Rent</Badge>}
                      {l.isVerified && <Badge color="bg-emerald-100 text-emerald-700"><ShieldCheck className="w-3 h-3" /> Verified</Badge>}
                      {isPlot && l.isApproved && <Badge color="bg-emerald-100 text-emerald-700">{l.approvalType ?? "Approved"}</Badge>}
                    </div>

                    <h3 className="font-bold text-lg text-slate-900 truncate mb-1">{l.title}</h3>

                    <div className="flex items-center gap-1 text-slate-500 text-sm mb-2">
                      <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span className="truncate">
                        {[l.location?.locality, l.location?.city ?? l.city].filter(Boolean).join(", ")}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm">
                      <span className="font-bold text-slate-900 text-lg">
                        {isRental
                          ? `₹${Number(l.monthlyRent ?? l.price ?? 0).toLocaleString("en-IN")}/mo`
                          : fmt(Number(l.price ?? 0))}
                      </span>
                      {l.beds && (
                        <span className="flex items-center gap-1 text-slate-500">
                          <BedDouble className="w-3.5 h-3.5" /> {l.beds} BHK
                        </span>
                      )}
                      {(l.carpetArea || l.area || l.plotArea) && (
                        <span className="flex items-center gap-1 text-slate-500">
                          <Square className="w-3.5 h-3.5" />
                          {isPlot ? `${l.plotArea} sq.yd` : `${l.carpetArea ?? l.area} sq.ft`}
                        </span>
                      )}
                      {l.furnishing && (
                        <span className="flex items-center gap-1 text-slate-500">
                          <Sofa className="w-3.5 h-3.5" /> {l.furnishing}
                        </span>
                      )}
                    </div>

                    <div className="text-xs text-slate-400 mt-2">
                      Seller ID: <span className="font-mono">{l.sellerId?.slice(0, 12)}…</span> · Role: {l.sellerRole}
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-row md:flex-col gap-2 w-full md:w-auto shrink-0 pt-2 md:pt-0">
                    <button onClick={() => approve(l.id)}
                      className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2.5 px-5 rounded-xl transition-colors shadow-sm">
                      <Check className="w-4 h-4" /> Approve
                    </button>
                    <Link href={`/property/${l.id}`} target="_blank"
                      className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold py-2.5 px-4 rounded-xl transition-colors border border-slate-200">
                      <ExternalLink className="w-4 h-4" /> Preview
                    </Link>
                    <button onClick={() => reject(l.id)}
                      className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 font-semibold py-2.5 px-4 rounded-xl transition-colors border border-red-100">
                      <X className="w-4 h-4" /> Reject
                    </button>
                  </div>
                </div>

                {/* ── Expand toggle ── */}
                <button
                  onClick={() => setExpanded(isOpen ? null : l.id)}
                  className="w-full py-2.5 text-center text-xs font-semibold text-slate-400 hover:text-primary border-t border-slate-100 transition-colors hover:bg-slate-50">
                  {isOpen ? "▲ Hide Details" : "▼ Show Full Details"}
                </button>

                {/* ── Expanded details ── */}
                {isOpen && (
                  <div className="border-t border-slate-100 p-5 bg-slate-50/60">
                    {/* All images */}
                    {l.images && l.images.length > 1 && (
                      <div className="flex gap-3 overflow-x-auto pb-3 mb-5">
                        {l.images.map((img, i) => (
                          <img key={i} src={img} alt={`img-${i}`}
                            className="h-24 w-32 rounded-xl object-cover shrink-0 border border-slate-200" />
                        ))}
                      </div>
                    )}

                    {/* Description */}
                    {l.description && (
                      <div className="mb-5">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">Description</p>
                        <p className="text-slate-600 text-sm leading-relaxed line-clamp-4">{l.description}</p>
                      </div>
                    )}

                    {/* Type-specific details grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {isPlot && <>
                        <DetailChip label="Plot Area" value={l.plotArea ? `${l.plotArea} sq.yd` : null} />
                        <DetailChip label="Dimensions" value={(l.plotLength && l.plotWidth) ? `${l.plotLength}×${l.plotWidth} ft` : null} />
                        <DetailChip label="Zone Type" value={l.zoneType} />
                        <DetailChip label="Road Access" value={l.roadAccessType} />
                        <DetailChip label="Road Width" value={l.roadFacingWidth ? `${l.roadFacingWidth} ft` : null} />
                        <DetailChip label="Corner Plot" value={l.isCornerPlot} />
                        <DetailChip label="Approval" value={l.isApproved ? `${l.approvalType} — ${l.approvalNumber}` : "Not Approved"} />
                        <DetailChip label="Water" value={l.hasWaterConnection} />
                        <DetailChip label="Electricity" value={l.hasElectricityConnection} />
                        <DetailChip label="Boundary Wall" value={l.hasBoundaryWall} />
                        <DetailChip label="Soil Type" value={l.soilType} />
                        <DetailChip label="Facing" value={l.facing} />
                      </>}

                      {!isPlot && <>
                        <DetailChip label="Configuration" value={l.beds ? `${l.beds} BHK` : null} />
                        <DetailChip label="Bathrooms" value={l.baths} />
                        <DetailChip label="Carpet Area" value={l.carpetArea ? `${l.carpetArea} sq.ft` : null} />
                        <DetailChip label="Built-up Area" value={l.area ? `${l.area} sq.ft` : null} />
                        <DetailChip label="Floor" value={l.floor !== undefined ? (l.floor === 0 ? "Ground" : `${l.floor}/${l.totalFloors ?? "?"}`) : null} />
                        <DetailChip label="Furnishing" value={l.furnishing} />
                        <DetailChip label="Parking" value={l.parking} />
                        <DetailChip label="Power Backup" value={l.powerBackup} />
                        <DetailChip label="Facing" value={l.facing} />
                        <DetailChip label="Age" value={l.age} />
                      </>}

                      {isRental && <>
                        <DetailChip label="Deposit" value={l.securityDeposit ? `₹${Number(l.securityDeposit).toLocaleString("en-IN")}` : null} />
                        <DetailChip label="Maintenance" value={l.maintenanceCharge ? `₹${Number(l.maintenanceCharge).toLocaleString("en-IN")}/mo` : null} />
                        <DetailChip label="Available From" value={l.availableFrom ? new Date(l.availableFrom).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : null} />
                        <DetailChip label="Tenant Pref." value={l.tenantPreference} />
                        <DetailChip label="Pet Friendly" value={l.isPetFriendly} />
                      </>}

                      {!isRental && !isPlot && <>
                        <DetailChip label="Construction" value={l.constructionStatus} />
                        <DetailChip label="Ownership" value={l.ownershipType} />
                        <DetailChip label="RERA No." value={l.reraNumber} />
                        <DetailChip label="Transaction" value={l.transactionType} />
                      </>}
                    </div>

                    {/* Amenities */}
                    {l.amenities && l.amenities.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {l.amenities.map((a: string, i: number) => (
                          <span key={i} className="text-xs bg-white border border-slate-200 text-slate-600 px-2.5 py-1 rounded-lg font-medium">{a}</span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
