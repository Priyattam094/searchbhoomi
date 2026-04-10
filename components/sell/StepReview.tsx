"use client";

import { useSellForm } from "@/store/SellFormContext";
import { CheckCircle2, ChevronRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { createProperty } from "@/lib/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "@/lib/firebase";
import { useAuth } from "@/store/AuthContext";
import { useRouter } from "next/navigation";

export default function StepReview() {
  const { data, prevStep } = useSellForm();
  const { user } = useAuth();
  const router = useRouter();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    if (!user) {
      setError("You must be logged in to submit a property.");
      return;
    }
    
    setIsSubmitting(true);
    setError("");
    
    try {
      // 1. Upload Images
      const imageUrls: string[] = [];
      for (const file of data.images) {
        const storageRef = ref(storage, `properties/${user.uid}/${Date.now()}_${file.name}`);
        await uploadBytes(storageRef, file);
        const url = await getDownloadURL(storageRef);
        imageUrls.push(url);
      }

      // 2. Prepare payload
      const propertyData = {
        title: data.title,
        propertyType: data.propertyType,
        price: Number(data.price),
        area: Number(data.area),
        description: data.description,
        location: data.location,
        type: data.propertyType,
        city: data.location.city, // For simpler querying
        status: "pending", // Requires admin approval
        
        // Optional fields based on type
        ...(data.bedrooms && { beds: Number(data.bedrooms) }),
        ...(data.bathrooms && { baths: Number(data.bathrooms) }),
        ...(data.facing && { facing: data.facing }),
        ...(data.floor && { floor: Number(data.floor) }),
        ...(data.totalFloors && { totalFloors: Number(data.totalFloors) }),
        ...(data.age && { age: data.age }),
        
        images: imageUrls,
        amenities: data.amenities,
        sellerId: user.uid,
        sellerRole: data.sellerRole,
        isVerified: false
      };

      // 3. Save to Firestore
      await createProperty(propertyData);
      
      setSuccess(true);
      setTimeout(() => {
        router.push("/dashboard/my-listings");
      }, 3000);
      
    } catch (err) {
      console.error("Failed to submit property:", err);
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-md mx-auto text-center py-20 animate-in zoom-in slide-in-from-bottom-8">
        <div className="w-24 h-24 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-extrabold text-foreground mb-4">Property Submitted!</h2>
        <p className="text-muted mb-8 text-lg">Your listing has been sent for review. It will be live once approved by our team.</p>
        <p className="text-sm text-primary font-medium flex items-center justify-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin" /> Redirecting to your dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto animate-in slide-in-from-right fade-in">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-foreground mb-3">Review Details</h2>
        <p className="text-muted">Double check your information before publishing.</p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-8 flex items-start gap-3 text-sm">
          <p>{error}</p>
        </div>
      )}

      <div className="bg-white rounded-3xl border border-border overflow-hidden shadow-sm mb-8 relative">
        {/* Cover Image Preview */}
        <div className="h-48 w-full relative bg-muted">
          {data.images.length > 0 && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={URL.createObjectURL(data.images[0])} alt="Cover" className="w-full h-full object-cover" />
          )}
          <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur px-3 py-1 rounded-lg text-xs font-bold shadow-sm">
            {data.images.length} Photos
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="text-primary text-xs font-bold bg-primary/10 px-2 py-1 rounded-md uppercase tracking-wider mb-2 inline-block">
                {data.propertyType}
              </span>
              <h3 className="text-2xl font-bold text-foreground mb-1">{data.title}</h3>
              <p className="text-muted text-sm">{data.location.address}, {data.location.city}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-extrabold text-foreground">₹{Number(data.price).toLocaleString('en-IN')}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-y border-border mb-6">
            <div><p className="text-xs text-muted mb-1">Area</p><p className="font-semibold">{data.area} sq.ft</p></div>
            {data.bedrooms && <div><p className="text-xs text-muted mb-1">Beds</p><p className="font-semibold">{data.bedrooms}</p></div>}
            {data.bathrooms && <div><p className="text-xs text-muted mb-1">Baths</p><p className="font-semibold">{data.bathrooms}</p></div>}
            {data.facing && <div><p className="text-xs text-muted mb-1">Facing</p><p className="font-semibold">{data.facing}</p></div>}
          </div>
          
          <div>
            <p className="text-xs text-muted mb-2">Description</p>
            <p className="text-sm text-foreground line-clamp-3">{data.description}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-border">
        <button 
          type="button" 
          onClick={prevStep}
          disabled={isSubmitting}
          className="text-muted hover:text-foreground font-semibold px-6 py-3 transition-colors disabled:opacity-50"
        >
          Back
        </button>
        <button 
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="bg-primary text-white font-bold py-3.5 px-8 rounded-xl hover:bg-primary-dark transition-all shadow-sm flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</>
          ) : (
            <>Post Listing <ChevronRight className="w-5 h-5 -mr-1" /></>
          )}
        </button>
      </div>
    </div>
  );
}
