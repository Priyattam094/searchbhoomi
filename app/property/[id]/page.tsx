import {
  MapPin, ShieldCheck, CheckCircle2, Calendar, Users, PawPrint,
  Sofa, Car, Ruler, TreePine, Building2, IndianRupee,
} from "lucide-react";
import GallerySlider from "@/components/property/GallerySlider";
import SellerCard from "@/components/property/SellerCard";
import ShareButtons from "@/components/property/ShareButtons";
import PropertyMap from "@/components/property/PropertyMap";
import SimilarProperties from "@/components/property/SimilarProperties";
import EmiCalculator from "@/components/property/EmiCalculator";

import { Metadata } from "next";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { PROPERTIES_COLLECTION, PropertyListing } from "@/lib/firestore";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

/* ─── metadata ─────────────────────────────────────────────── */
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const snap = await getDoc(doc(db, PROPERTIES_COLLECTION, id));
  if (!snap.exists()) return { title: "Property Not Found | SearchBhoomi" };
  const p = snap.data() as PropertyListing;
  return {
    title: `${p.title ?? "Property"} | SearchBhoomi`,
    description: (p.description ?? "").substring(0, 160),
    openGraph: {
      title: p.title ?? "Property",
      description: (p.description ?? "").substring(0, 160),
      images: p.images?.length ? [p.images[0]] : [],
      url: `https://searchbhoomi.in/property/${id}`,
      type: "website",
    },
  };
}

/* ─── helpers ───────────────────────────────────────────────── */
function fmt(n: number) {
  if (n >= 10_000_000) return `₹${(n / 10_000_000).toFixed(2)} Cr`;
  if (n >= 100_000)    return `₹${(n / 100_000).toFixed(2)} Lac`;
  return `₹${n.toLocaleString("en-IN")}`;
}

function StatPill({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 p-4 bg-white rounded-2xl border border-border shadow-sm">
      <span className="flex items-center gap-1.5 text-xs text-muted font-medium">{icon}{label}</span>
      <span className="font-bold text-foreground text-base">{value}</span>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value?: string | number | boolean | null }) {
  if (value === undefined || value === null || value === "" || value === false) return null;
  const display = value === true ? "Yes" : String(value);
  return (
    <div className="flex justify-between py-3 px-5 border-b border-border last:border-0 odd:bg-white even:bg-background/40">
      <span className="text-muted text-sm font-medium">{label}</span>
      <span className="text-foreground text-sm font-semibold text-right max-w-[55%]">{display}</span>
    </div>
  );
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-3xl border border-border shadow-sm mb-8 overflow-hidden">
      <div className="px-6 py-4 border-b border-border bg-background/60">
        <h2 className="text-xl font-bold text-foreground">{title}</h2>
      </div>
      <div>{children}</div>
    </div>
  );
}

/* ─── page ──────────────────────────────────────────────────── */
export default async function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const snap = await getDoc(doc(db, PROPERTIES_COLLECTION, id));
  if (!snap.exists()) notFound();

  const p = { id: snap.id, ...snap.data() } as PropertyListing;
  const isPlot   = p.type === "Plot";
  const isVilla  = p.type === "Villa";
  const isFlat   = p.type === "Flat";
  const isRental = p.type === "Rental";

  const price       = Number(p.monthlyRent ?? p.price ?? 0);
  const salePrice   = Number(p.price ?? 0);
  const area        = Number(p.area ?? 0);
  const plotArea    = Number(p.plotArea ?? 0);
  const carpetArea  = Number(p.carpetArea ?? 0);
  const displayArea = isPlot ? plotArea : (carpetArea || area);
  const pricePerSqft = !isRental && !isPlot && displayArea > 0
    ? Math.round(salePrice / displayArea) : null;

  const displayPrice = isRental
    ? `₹${price.toLocaleString("en-IN")}/month`
    : fmt(salePrice);

  const bhkLabel = p.beds
    ? `${p.beds} BHK`
    : null;

  return (
    <div className="bg-background min-h-screen py-8 px-4">
      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Product",
        name: p.title, description: p.description, image: p.images ?? [],
        url: `https://searchbhoomi.in/property/${p.id}`,
        offers: { "@type": "Offer", priceCurrency: "INR", price: p.price ?? 0,
          availability: p.status === "active" ? "https://schema.org/InStock" : "https://schema.org/SoldOut" },
      })}} />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">

        {/* ── Main column ── */}
        <div className="flex-1 min-w-0">

          {/* Header */}
          <div className="mb-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-lg">{p.type}</span>
                {isRental
                  ? <span className="bg-blue-500/10 text-blue-600 text-xs font-bold px-3 py-1 rounded-lg">For Rent</span>
                  : <span className={`text-xs font-bold px-3 py-1 rounded-lg ${p.status === "active" ? "bg-emerald-500/10 text-emerald-600" : "bg-red-500/10 text-red-600"}`}>
                      {p.status === "active" ? "For Sale" : "Sold"}
                    </span>
                }
                {p.constructionStatus && !isRental && (
                  <span className="bg-amber-500/10 text-amber-700 text-xs font-bold px-3 py-1 rounded-lg">{p.constructionStatus}</span>
                )}
                {p.isVerified && (
                  <span className="bg-emerald-500/10 text-emerald-600 text-xs font-bold px-3 py-1 rounded-lg flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                  </span>
                )}
                {p.reraNumber && (
                  <span className="bg-blue-500/10 text-blue-600 text-xs font-bold px-3 py-1 rounded-lg flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> RERA
                  </span>
                )}
                {isPlot && p.isApproved && (
                  <span className="bg-emerald-500/10 text-emerald-600 text-xs font-bold px-3 py-1 rounded-lg flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> {p.approvalType ?? "Approved"}
                  </span>
                )}
                {isPlot && p.isCornerPlot && (
                  <span className="bg-orange-500/10 text-orange-600 text-xs font-bold px-3 py-1 rounded-lg">Corner Plot</span>
                )}
              </div>

              <h1 className="text-2xl md:text-4xl font-extrabold text-foreground mb-3 leading-tight">{p.title}</h1>
              <div className="flex items-center text-muted text-base gap-1.5">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <span>
                  {[p.location?.locality, p.location?.city ?? p.city].filter(Boolean).join(", ")}
                </span>
              </div>
            </div>

            <div className="flex flex-col md:items-end gap-1 shrink-0">
              <p className="font-extrabold text-3xl md:text-4xl text-foreground">{displayPrice}</p>
              {isRental && p.securityDeposit && (
                <p className="text-sm text-muted">Deposit: ₹{Number(p.securityDeposit).toLocaleString("en-IN")}</p>
              )}
              {pricePerSqft && (
                <p className="text-sm text-muted font-medium">₹{pricePerSqft.toLocaleString("en-IN")}/sq.ft</p>
              )}
              {isPlot && plotArea > 0 && salePrice > 0 && (
                <p className="text-sm text-muted font-medium">
                  ₹{Math.round(salePrice / plotArea).toLocaleString("en-IN")}/sq.yd
                </p>
              )}
              <ShareButtons title={p.title ?? "Property"} url={`https://searchbhoomi.in/property/${p.id}`} />
            </div>
          </div>

          {/* Rental availability bar */}
          {isRental && (
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 mb-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {p.availableFrom && (
                <span className="flex items-center gap-1.5 text-blue-700 font-medium">
                  <Calendar className="w-4 h-4" />
                  Available {new Date(p.availableFrom).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </span>
              )}
              {p.tenantPreference && (
                <span className="flex items-center gap-1.5 text-blue-700 font-medium">
                  <Users className="w-4 h-4" /> Preferred: {p.tenantPreference}
                </span>
              )}
              {p.isPetFriendly && (
                <span className="flex items-center gap-1.5 text-blue-700 font-medium">
                  <PawPrint className="w-4 h-4" /> Pet Friendly
                </span>
              )}
              {p.furnishing && (
                <span className="flex items-center gap-1.5 text-blue-700 font-medium">
                  <Sofa className="w-4 h-4" /> {p.furnishing}
                </span>
              )}
            </div>
          )}

          {/* Gallery */}
          <div className="mb-8">
            {p.images?.length
              ? <GallerySlider images={p.images} />
              : <div className="w-full h-[360px] bg-muted rounded-3xl flex items-center justify-center text-muted-foreground">No images available</div>
            }
          </div>

          {/* ── Key stats strip (type-specific) ── */}
          {isPlot && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {plotArea > 0 && <StatPill icon={<Ruler className="w-3.5 h-3.5" />} label="Plot Area" value={`${plotArea} sq.yd`} />}
              {(p.plotLength && p.plotWidth) && (
                <StatPill icon={<Ruler className="w-3.5 h-3.5" />} label="Dimensions" value={`${p.plotLength} × ${p.plotWidth} ft`} />
              )}
              {p.facing && <StatPill icon={<MapPin className="w-3.5 h-3.5" />} label="Facing" value={p.facing} />}
              {p.zoneType && <StatPill icon={<Building2 className="w-3.5 h-3.5" />} label="Zone" value={p.zoneType} />}
              {p.roadFacingWidth && <StatPill icon={<Ruler className="w-3.5 h-3.5" />} label="Road Width" value={`${p.roadFacingWidth} ft`} />}
              {p.roadAccessType && <StatPill icon={<Car className="w-3.5 h-3.5" />} label="Road Type" value={p.roadAccessType} />}
            </div>
          )}

          {(isVilla || isFlat || isRental) && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {bhkLabel && <StatPill icon={<Building2 className="w-3.5 h-3.5" />} label="Configuration" value={bhkLabel} />}
              {carpetArea > 0 && <StatPill icon={<Ruler className="w-3.5 h-3.5" />} label="Carpet Area" value={`${carpetArea} sq.ft`} />}
              {area > 0 && <StatPill icon={<Ruler className="w-3.5 h-3.5" />} label="Built-up Area" value={`${area} sq.ft`} />}
              {isVilla && plotArea > 0 && <StatPill icon={<TreePine className="w-3.5 h-3.5" />} label="Plot Area" value={`${plotArea} sq.yd`} />}
              {p.facing && <StatPill icon={<MapPin className="w-3.5 h-3.5" />} label="Facing" value={p.facing} />}
              {p.furnishing && <StatPill icon={<Sofa className="w-3.5 h-3.5" />} label="Furnishing" value={p.furnishing} />}
              {p.parking && <StatPill icon={<Car className="w-3.5 h-3.5" />} label="Parking" value={p.parking} />}
              {p.floor !== undefined && (
                <StatPill icon={<Building2 className="w-3.5 h-3.5" />} label="Floor"
                  value={p.floor === 0 ? "Ground" : `${p.floor}${p.totalFloors ? ` of ${p.totalFloors}` : ""}`} />
              )}
            </div>
          )}

          {/* Description */}
          <div className="bg-white rounded-3xl p-7 border border-border shadow-sm mb-8">
            <h2 className="text-xl font-bold text-foreground mb-4">About this property</h2>
            <p className="text-muted leading-relaxed whitespace-pre-line">{p.description ?? "No description provided."}</p>
          </div>

          {/* ── Type-specific details table ── */}
          {isPlot && (
            <SectionCard title="Plot Details">
              <DetailRow label="Plot Area" value={plotArea ? `${plotArea} sq.yd` : null} />
              <DetailRow label="Dimensions (L × W)" value={(p.plotLength && p.plotWidth) ? `${p.plotLength} ft × ${p.plotWidth} ft` : null} />
              <DetailRow label="Plot Number" value={p.plotNumber} />
              <DetailRow label="Zone Type" value={p.zoneType} />
              <DetailRow label="Facing" value={p.facing} />
              <DetailRow label="Road Facing Width" value={p.roadFacingWidth ? `${p.roadFacingWidth} ft` : null} />
              <DetailRow label="Road Access" value={p.roadAccessType} />
              <DetailRow label="Corner Plot" value={p.isCornerPlot} />
              <DetailRow label="Soil Type" value={p.soilType} />
              <DetailRow label="Approval Status" value={p.isApproved ? `Approved — ${p.approvalType}` : "Not Approved"} />
              <DetailRow label="Approval / RERA No." value={p.approvalNumber} />
              <DetailRow label="Water Connection" value={p.hasWaterConnection} />
              <DetailRow label="Electricity Connection" value={p.hasElectricityConnection} />
              <DetailRow label="Boundary Wall" value={p.hasBoundaryWall} />
              <DetailRow label="Listed By" value={p.sellerRole} />
            </SectionCard>
          )}

          {isVilla && (
            <SectionCard title="Villa Details">
              <DetailRow label="Built-up Area" value={area ? `${area} sq.ft` : null} />
              <DetailRow label="Carpet Area" value={carpetArea ? `${carpetArea} sq.ft` : null} />
              <DetailRow label="Plot Area" value={plotArea ? `${plotArea} sq.yd` : null} />
              <DetailRow label="Configuration" value={bhkLabel} />
              <DetailRow label="Bathrooms" value={p.baths} />
              <DetailRow label="Number of Floors" value={p.totalFloors} />
              <DetailRow label="Age of Property" value={p.age} />
              <DetailRow label="Facing" value={p.facing} />
              <DetailRow label="Furnishing" value={p.furnishing} />
              <DetailRow label="Parking" value={p.parking} />
              <DetailRow label="Power Backup" value={p.powerBackup} />
              <DetailRow label="Garden" value={p.hasGarden ? (p.gardenArea ? `Yes — ${p.gardenArea} sq.ft` : "Yes") : null} />
              <DetailRow label="Construction Status" value={p.constructionStatus} />
              <DetailRow label="Transaction Type" value={p.transactionType} />
              <DetailRow label="Ownership" value={p.ownershipType} />
              <DetailRow label="RERA No." value={p.reraNumber} />
              <DetailRow label="Maintenance" value={p.maintenanceCharge ? `₹${Number(p.maintenanceCharge).toLocaleString("en-IN")}/month` : null} />
              <DetailRow label="Listed By" value={p.sellerRole} />
            </SectionCard>
          )}

          {isFlat && (
            <SectionCard title="Flat Details">
              <DetailRow label="Carpet Area" value={carpetArea ? `${carpetArea} sq.ft` : null} />
              <DetailRow label="Built-up Area" value={area ? `${area} sq.ft` : null} />
              <DetailRow label="Configuration" value={bhkLabel} />
              <DetailRow label="Bathrooms" value={p.baths} />
              <DetailRow label="Floor" value={p.floor !== undefined ? (p.floor === 0 ? "Ground Floor" : `${p.floor}${p.totalFloors ? ` of ${p.totalFloors}` : ""}`) : null} />
              <DetailRow label="Age of Property" value={p.age} />
              <DetailRow label="Facing" value={p.facing} />
              <DetailRow label="Furnishing" value={p.furnishing} />
              <DetailRow label="Parking" value={p.parking} />
              <DetailRow label="Power Backup" value={p.powerBackup} />
              <DetailRow label="Water Source" value={p.waterSource} />
              <DetailRow label="Lift" value={p.hasLift} />
              <DetailRow label="Maintenance" value={p.maintenanceCharge ? `₹${Number(p.maintenanceCharge).toLocaleString("en-IN")}/month` : null} />
              <DetailRow label="Construction Status" value={p.constructionStatus} />
              <DetailRow label="Transaction Type" value={p.transactionType} />
              <DetailRow label="Ownership" value={p.ownershipType} />
              <DetailRow label="RERA No." value={p.reraNumber} />
              <DetailRow label="Listed By" value={p.sellerRole} />
            </SectionCard>
          )}

          {isRental && (
            <SectionCard title="Rental Details">
              <DetailRow label="Monthly Rent" value={`₹${Number(p.monthlyRent ?? p.price ?? 0).toLocaleString("en-IN")}`} />
              <DetailRow label="Security Deposit" value={p.securityDeposit ? `₹${Number(p.securityDeposit).toLocaleString("en-IN")}` : null} />
              <DetailRow label="Maintenance" value={p.maintenanceCharge ? `₹${Number(p.maintenanceCharge).toLocaleString("en-IN")}/month` : null} />
              <DetailRow label="Available From" value={p.availableFrom ? new Date(p.availableFrom).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : null} />
              <DetailRow label="Preferred Tenant" value={p.tenantPreference} />
              <DetailRow label="Pet Friendly" value={p.isPetFriendly} />
              <DetailRow label="Carpet Area" value={carpetArea ? `${carpetArea} sq.ft` : null} />
              <DetailRow label="Built-up Area" value={area ? `${area} sq.ft` : null} />
              <DetailRow label="Configuration" value={bhkLabel} />
              <DetailRow label="Bathrooms" value={p.baths} />
              <DetailRow label="Floor" value={p.floor !== undefined ? (p.floor === 0 ? "Ground Floor" : `${p.floor}${p.totalFloors ? ` of ${p.totalFloors}` : ""}`) : null} />
              <DetailRow label="Furnishing" value={p.furnishing} />
              <DetailRow label="Parking" value={p.parking} />
              <DetailRow label="Power Backup" value={p.powerBackup} />
              <DetailRow label="Water Source" value={p.waterSource} />
              <DetailRow label="Lift" value={p.hasLift} />
              <DetailRow label="Facing" value={p.facing} />
              <DetailRow label="Age of Property" value={p.age} />
              <DetailRow label="Listed By" value={p.sellerRole} />
            </SectionCard>
          )}

          {/* Amenities */}
          {p.amenities && p.amenities.length > 0 && (
            <div className="bg-white rounded-3xl p-7 border border-border shadow-sm mb-8">
              <h2 className="text-xl font-bold text-foreground mb-5">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {p.amenities.map((a: string, i: number) => (
                  <div key={i} className="flex items-center gap-2.5 text-foreground text-sm font-medium">
                    <span className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                    {a}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EMI calculator — sale properties only */}
          {!isRental && !isPlot && salePrice > 0 && (
            <EmiCalculator propertyPrice={salePrice} />
          )}

          {/* Map */}
          {p.location?.lat && p.location?.lng && (
            <div className="mb-8">
              <h2 className="text-xl font-bold text-foreground mb-4">Location</h2>
              <PropertyMap lat={Number(p.location.lat)} lng={Number(p.location.lng)} title={p.title ?? "Property"} />
            </div>
          )}

          <SimilarProperties type={p.type ?? ""} city={p.city ?? p.location?.city ?? ""} currentId={p.id} />
        </div>

        {/* ── Sidebar ── */}
        <div className="w-full lg:w-[340px] shrink-0 space-y-5">

          {/* Seller / Owner card */}
          {p.seller && (
            <SellerCard
              name={p.seller.name ?? "Owner"}
              role={p.seller.role ?? "Seller"}
              memberSince={p.seller.memberSince ?? "Recently joined"}
              phone={p.seller.phone}
              whatsapp={p.seller.whatsapp ?? p.seller.phone}
              isVerified={p.seller.isVerified ?? false}
              isRental={isRental}
              onChatClick={() => {}}
            />
          )}

          {/* Rental cost breakdown */}
          {isRental && (
            <div className="bg-white rounded-3xl p-6 border border-border shadow-sm">
              <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                <IndianRupee className="w-5 h-5 text-primary" /> Cost Breakdown
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Monthly Rent</span>
                  <span className="font-semibold">₹{Number(p.monthlyRent ?? p.price ?? 0).toLocaleString("en-IN")}</span>
                </div>
                {p.maintenanceCharge && (
                  <div className="flex justify-between">
                    <span className="text-muted">Maintenance</span>
                    <span className="font-semibold">₹{Number(p.maintenanceCharge).toLocaleString("en-IN")}</span>
                  </div>
                )}
                {p.securityDeposit && (
                  <div className="flex justify-between pt-3 border-t border-border">
                    <span className="text-muted">Security Deposit</span>
                    <span className="font-semibold">₹{Number(p.securityDeposit).toLocaleString("en-IN")}</span>
                  </div>
                )}
                <div className="flex justify-between pt-3 border-t border-border font-bold">
                  <span>Move-in Cost</span>
                  <span className="text-primary">
                    ₹{(Number(p.monthlyRent ?? p.price ?? 0) + Number(p.securityDeposit ?? 0)).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Plot quick facts */}
          {isPlot && (
            <div className="bg-white rounded-3xl p-6 border border-border shadow-sm">
              <h3 className="font-bold text-foreground mb-4">Quick Facts</h3>
              <div className="space-y-2 text-sm">
                {plotArea > 0 && <div className="flex justify-between"><span className="text-muted">Plot Area</span><span className="font-semibold">{plotArea} sq.yd</span></div>}
                {p.zoneType && <div className="flex justify-between"><span className="text-muted">Zone</span><span className="font-semibold">{p.zoneType}</span></div>}
                <div className="flex justify-between"><span className="text-muted">Approved</span><span className={`font-semibold ${p.isApproved ? "text-emerald-600" : "text-red-500"}`}>{p.isApproved ? `Yes — ${p.approvalType}` : "No"}</span></div>
                <div className="flex justify-between"><span className="text-muted">Corner Plot</span><span className="font-semibold">{p.isCornerPlot ? "Yes" : "No"}</span></div>
                {p.roadAccessType && <div className="flex justify-between"><span className="text-muted">Road</span><span className="font-semibold">{p.roadAccessType}</span></div>}
                {p.facing && <div className="flex justify-between"><span className="text-muted">Facing</span><span className="font-semibold">{p.facing}</span></div>}
              </div>
            </div>
          )}

          {/* Safe dealing tips */}
          <div className="bg-primary/5 rounded-3xl p-6 border border-primary/20 shadow-sm">
            <div className="flex items-center gap-3 mb-4 text-primary font-bold">
              <ShieldCheck className="w-5 h-5" /> Safe Dealing Tips
            </div>
            <ul className="space-y-2.5 text-sm text-foreground">
              <li className="flex gap-2"><span className="text-primary font-bold shrink-0">•</span>Never pay before visiting the property.</li>
              <li className="flex gap-2"><span className="text-primary font-bold shrink-0">•</span>Verify original documents before any advance payment.</li>
              {isPlot && <li className="flex gap-2"><span className="text-primary font-bold shrink-0">•</span>Confirm DTCP/CMDA approval from the local planning authority.</li>}
              {isRental && <li className="flex gap-2"><span className="text-primary font-bold shrink-0">•</span>Get a registered rent agreement before moving in.</li>}
              {(isVilla || isFlat) && <li className="flex gap-2"><span className="text-primary font-bold shrink-0">•</span>Check encumbrance certificate and title deed before purchase.</li>}
              <li className="flex gap-2"><span className="text-primary font-bold shrink-0">•</span>Use SearchBhoomi messaging for a safe communication trail.</li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
