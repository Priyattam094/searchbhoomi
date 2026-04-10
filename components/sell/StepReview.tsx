"use client";

import { useSellForm } from "@/store/SellFormContext";
import { CheckCircle2, ChevronRight, Loader2, MapPin, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { createProperty } from "@/lib/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "@/lib/firebase";
import { useAuth } from "@/store/AuthContext";
import { useRouter } from "next/navigation";

function Row({ label, value }: { label: string; value?: string | number | boolean | null }) {
  if (value === undefined || value === null || value === "" || value === false) return null;
  const display = value === true ? "Yes" : String(value);
  return (
    <div className="flex justify-between py-2.5 border-b border-border last:border-0">
      <span className="text-muted text-sm">{label}</span>
      <span className="text-foreground text-sm font-semibold text-right max-w-[55%]">{display}</span>
    </div>
  );
}

export default function StepReview() {
  const { data, prevStep } = useSellForm();
  const { user } = useAuth();
  const router = useRouter();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const isPlot = data.propertyType === "Plot";
  const isVilla = data.propertyType === "Villa";
  const isFlat = data.propertyType === "Flat";
  const isRental = data.propertyType === "Rental";

  const fmtPrice = (v: string) => {
    const n = Number(v);
    if (!n) return "—";
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
    if (n >= 100000) return `₹${(n / 100000).toFixed(2)} Lac`;
    return `₹${n.toLocaleString("en-IN")}`;
  };

  const handleSubmit = async () => {
    if (!user) { setError("You must be logged in to submit a property."); return; }
    setIsSubmitting(true);
    setError("");

    try {
      // Upload images
      const imageUrls: string[] = [];
      for (const file of data.images) {
        const storageRef = ref(storage, `properties/${user.uid}/${Date.now()}_${file.name}`);
        await uploadBytes(storageRef, file);
        imageUrls.push(await getDownloadURL(storageRef));
      }

      // Build common payload
      const payload: Record<string, unknown> = {
        title: data.title,
        type: data.propertyType,
        propertyType: data.propertyType,
        description: data.description,
        location: data.location,
        city: data.location.city,
        status: "pending",
        images: imageUrls,
        amenities: data.amenities,
        sellerId: user.uid,
        sellerRole: data.sellerRole,
        isVerified: false,
        ...(data.facing && { facing: data.facing }),
        ...(data.age && { age: data.age }),
      };

      if (isPlot) {
        payload.price = Number(data.price);
        payload.plotArea = Number(data.plotArea);
        if (data.plotWidth)  payload.plotWidth = Number(data.plotWidth);
        if (data.plotLength) payload.plotLength = Number(data.plotLength);
        if (data.plotNumber) payload.plotNumber = data.plotNumber;
        payload.isCornerPlot = data.isCornerPlot;
        if (data.roadFacingWidth) payload.roadFacingWidth = Number(data.roadFacingWidth);
        if (data.zoneType) payload.zoneType = data.zoneType;
        payload.isApproved = data.isApproved;
        if (data.isApproved && data.approvalType) payload.approvalType = data.approvalType;
        if (data.isApproved && data.approvalNumber) payload.approvalNumber = data.approvalNumber;
        payload.hasWaterConnection = data.hasWaterConnection;
        payload.hasElectricityConnection = data.hasElectricityConnection;
        payload.hasBoundaryWall = data.hasBoundaryWall;
        if (data.soilType) payload.soilType = data.soilType;
        if (data.roadAccessType) payload.roadAccessType = data.roadAccessType;
      }

      if (isVilla) {
        payload.price = Number(data.price);
        if (data.area) payload.area = Number(data.area);
        if (data.plotArea) payload.plotArea = Number(data.plotArea);
        if (data.carpetArea) payload.carpetArea = Number(data.carpetArea);
        if (data.bedrooms) payload.beds = Number(data.bedrooms);
        if (data.bathrooms) payload.baths = Number(data.bathrooms);
        if (data.totalFloors) payload.totalFloors = Number(data.totalFloors);
        if (data.furnishing) payload.furnishing = data.furnishing;
        if (data.parking) payload.parking = data.parking;
        if (data.powerBackup) payload.powerBackup = data.powerBackup;
        payload.hasGarden = data.hasGarden;
        if (data.hasGarden && data.gardenArea) payload.gardenArea = Number(data.gardenArea);
        if (data.constructionStatus) payload.constructionStatus = data.constructionStatus;
        if (data.transactionType) payload.transactionType = data.transactionType;
        if (data.ownershipType) payload.ownershipType = data.ownershipType;
        if (data.reraNumber) payload.reraNumber = data.reraNumber;
        if (data.maintenanceCharge) payload.maintenanceCharge = Number(data.maintenanceCharge);
      }

      if (isFlat) {
        payload.price = Number(data.price);
        if (data.carpetArea) payload.carpetArea = Number(data.carpetArea);
        if (data.area) payload.area = Number(data.area);
        if (data.bedrooms) payload.beds = Number(data.bedrooms);
        if (data.bathrooms) payload.baths = Number(data.bathrooms);
        if (data.floor) payload.floor = Number(data.floor);
        if (data.totalFloors) payload.totalFloors = Number(data.totalFloors);
        if (data.furnishing) payload.furnishing = data.furnishing;
        if (data.parking) payload.parking = data.parking;
        if (data.powerBackup) payload.powerBackup = data.powerBackup;
        if (data.waterSource) payload.waterSource = data.waterSource;
        payload.hasLift = data.hasLift;
        if (data.constructionStatus) payload.constructionStatus = data.constructionStatus;
        if (data.transactionType) payload.transactionType = data.transactionType;
        if (data.ownershipType) payload.ownershipType = data.ownershipType;
        if (data.reraNumber) payload.reraNumber = data.reraNumber;
        if (data.maintenanceCharge) payload.maintenanceCharge = Number(data.maintenanceCharge);
      }

      if (isRental) {
        payload.price = Number(data.price);
        payload.monthlyRent = Number(data.price);
        if (data.securityDeposit) payload.securityDeposit = Number(data.securityDeposit);
        if (data.availableFrom) payload.availableFrom = data.availableFrom;
        payload.tenantPreference = data.tenantPreference;
        payload.isPetFriendly = data.isPetFriendly;
        if (data.carpetArea) payload.carpetArea = Number(data.carpetArea);
        if (data.area) payload.area = Number(data.area);
        if (data.bedrooms) payload.beds = Number(data.bedrooms);
        if (data.bathrooms) payload.baths = Number(data.bathrooms);
        if (data.floor) payload.floor = Number(data.floor);
        if (data.totalFloors) payload.totalFloors = Number(data.totalFloors);
        if (data.furnishing) payload.furnishing = data.furnishing;
        if (data.parking) payload.parking = data.parking;
        if (data.powerBackup) payload.powerBackup = data.powerBackup;
        if (data.waterSource) payload.waterSource = data.waterSource;
        payload.hasLift = data.hasLift;
        if (data.maintenanceCharge) payload.maintenanceCharge = Number(data.maintenanceCharge);
      }

      await createProperty(payload);
      setSuccess(true);
      setTimeout(() => router.push("/dashboard/my-listings"), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-md mx-auto text-center py-20 animate-in zoom-in">
        <div className="w-24 h-24 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-extrabold text-foreground mb-4">Property Submitted!</h2>
        <p className="text-muted mb-8 text-lg">Your listing is under review and will go live once approved by our team.</p>
        <p className="text-sm text-primary font-medium flex items-center justify-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin" /> Redirecting to your dashboard…
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto animate-in slide-in-from-right fade-in">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-foreground mb-3">Review &amp; Submit</h2>
        <p className="text-muted">Double-check before publishing your listing.</p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm">{error}</div>
      )}

      {/* Cover image preview */}
      <div className="bg-white rounded-3xl border border-border overflow-hidden shadow-sm mb-6">
        <div className="h-52 w-full relative bg-muted">
          {data.images.length > 0 && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={URL.createObjectURL(data.images[0])} alt="Cover" className="w-full h-full object-cover" />
          )}
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-lg">
              {data.propertyType}
            </span>
            {isRental && (
              <span className="bg-blue-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg">For Rent</span>
            )}
          </div>
          <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold shadow-sm">
            {data.images.length} Photo{data.images.length !== 1 ? "s" : ""}
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-bold text-foreground mb-1">{data.title}</h3>
          <div className="flex items-center text-muted text-sm mb-4 gap-1">
            <MapPin className="w-4 h-4 text-primary" />
            <span>
              {[data.location.locality, data.location.city, data.location.state]
                .filter(Boolean).join(", ")}
            </span>
          </div>

          {/* Price */}
          <p className="text-3xl font-extrabold text-foreground mb-1">
            {isRental
              ? `₹${Number(data.price).toLocaleString("en-IN")}/month`
              : fmtPrice(data.price)}
          </p>
          {isRental && data.securityDeposit && (
            <p className="text-sm text-muted mb-4">
              Deposit: ₹{Number(data.securityDeposit).toLocaleString("en-IN")}
            </p>
          )}

          <div className="border-t border-border pt-4 mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-8">
            {/* ── Plot rows ── */}
            {isPlot && <>
              <Row label="Plot Area" value={data.plotArea ? `${data.plotArea} sq.yd` : null} />
              <Row label="Dimensions" value={data.plotLength && data.plotWidth ? `${data.plotLength} × ${data.plotWidth} ft` : null} />
              <Row label="Zone Type" value={data.zoneType} />
              <Row label="Facing" value={data.facing} />
              <Row label="Road Access" value={data.roadAccessType} />
              <Row label="Road Width" value={data.roadFacingWidth ? `${data.roadFacingWidth} ft` : null} />
              <Row label="Corner Plot" value={data.isCornerPlot} />
              <Row label="Approved" value={data.isApproved ? `${data.approvalType} — ${data.approvalNumber}` : "Not approved"} />
              <Row label="Water Connection" value={data.hasWaterConnection} />
              <Row label="Electricity" value={data.hasElectricityConnection} />
              <Row label="Boundary Wall" value={data.hasBoundaryWall} />
              <Row label="Soil Type" value={data.soilType} />
            </>}

            {/* ── Villa rows ── */}
            {isVilla && <>
              <Row label="Built-up Area" value={data.area ? `${data.area} sq.ft` : null} />
              <Row label="Plot Area" value={data.plotArea ? `${data.plotArea} sq.yd` : null} />
              <Row label="Carpet Area" value={data.carpetArea ? `${data.carpetArea} sq.ft` : null} />
              <Row label="Bedrooms" value={data.bedrooms ? `${data.bedrooms} BHK` : null} />
              <Row label="Bathrooms" value={data.bathrooms} />
              <Row label="Floors" value={data.totalFloors} />
              <Row label="Facing" value={data.facing} />
              <Row label="Age" value={data.age} />
              <Row label="Furnishing" value={data.furnishing} />
              <Row label="Parking" value={data.parking} />
              <Row label="Power Backup" value={data.powerBackup} />
              <Row label="Garden" value={data.hasGarden ? (data.gardenArea ? `Yes — ${data.gardenArea} sq.ft` : "Yes") : null} />
              <Row label="Construction Status" value={data.constructionStatus} />
              <Row label="Ownership" value={data.ownershipType} />
              {data.reraNumber && <Row label="RERA No." value={data.reraNumber} />}
            </>}

            {/* ── Flat rows ── */}
            {isFlat && <>
              <Row label="Carpet Area" value={data.carpetArea ? `${data.carpetArea} sq.ft` : null} />
              <Row label="Built-up Area" value={data.area ? `${data.area} sq.ft` : null} />
              <Row label="Bedrooms" value={data.bedrooms ? `${data.bedrooms} BHK` : null} />
              <Row label="Bathrooms" value={data.bathrooms} />
              <Row label="Floor" value={data.floor !== "" ? (Number(data.floor) === 0 ? "Ground" : data.floor) : null} />
              <Row label="Total Floors" value={data.totalFloors} />
              <Row label="Facing" value={data.facing} />
              <Row label="Age" value={data.age} />
              <Row label="Furnishing" value={data.furnishing} />
              <Row label="Parking" value={data.parking} />
              <Row label="Power Backup" value={data.powerBackup} />
              <Row label="Water Source" value={data.waterSource} />
              <Row label="Lift" value={data.hasLift} />
              <Row label="Construction Status" value={data.constructionStatus} />
              <Row label="Ownership" value={data.ownershipType} />
              <Row label="Maintenance" value={data.maintenanceCharge ? `₹${data.maintenanceCharge}/mo` : null} />
              {data.reraNumber && <Row label="RERA No." value={data.reraNumber} />}
            </>}

            {/* ── Rental rows ── */}
            {isRental && <>
              <Row label="Carpet Area" value={data.carpetArea ? `${data.carpetArea} sq.ft` : null} />
              <Row label="Built-up Area" value={data.area ? `${data.area} sq.ft` : null} />
              <Row label="Bedrooms" value={data.bedrooms ? `${data.bedrooms} BHK` : null} />
              <Row label="Bathrooms" value={data.bathrooms} />
              <Row label="Floor" value={data.floor !== "" ? (Number(data.floor) === 0 ? "Ground" : data.floor) : null} />
              <Row label="Available From" value={data.availableFrom ? new Date(data.availableFrom).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : null} />
              <Row label="Tenant Preference" value={data.tenantPreference} />
              <Row label="Pet Friendly" value={data.isPetFriendly} />
              <Row label="Furnishing" value={data.furnishing} />
              <Row label="Parking" value={data.parking} />
              <Row label="Power Backup" value={data.powerBackup} />
              <Row label="Water Source" value={data.waterSource} />
              <Row label="Lift" value={data.hasLift} />
              <Row label="Maintenance" value={data.maintenanceCharge ? `₹${data.maintenanceCharge}/mo` : null} />
            </>}
          </div>

          {/* RERA badge */}
          {data.reraNumber && (
            <div className="mt-4 flex items-center gap-2 text-sm text-emerald-600 font-medium">
              <ShieldCheck className="w-4 h-4" />
              RERA Registered: {data.reraNumber}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <button type="button" onClick={prevStep} disabled={isSubmitting}
          className="text-muted hover:text-foreground font-semibold px-6 py-3 transition-colors disabled:opacity-50">
          Back
        </button>
        <button onClick={handleSubmit} disabled={isSubmitting}
          className="bg-primary text-white font-bold py-3.5 px-8 rounded-xl hover:bg-primary-dark transition-all shadow-sm flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
          {isSubmitting
            ? <><Loader2 className="w-5 h-5 animate-spin" /> Submitting…</>
            : <>Post Listing <ChevronRight className="w-5 h-5 -mr-1" /></>}
        </button>
      </div>
    </div>
  );
}
