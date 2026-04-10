import { MapPin, ShieldCheck, CheckCircle2 } from "lucide-react";
import GallerySlider from "@/components/property/GallerySlider";
import KeyStats from "@/components/property/KeyStats";
import DetailsTable from "@/components/property/DetailsTable";
import SellerCard from "@/components/property/SellerCard";
import ShareButtons from "@/components/property/ShareButtons";
import PropertyMap from "@/components/property/PropertyMap";
import SimilarProperties from "@/components/property/SimilarProperties";

import { Metadata } from 'next';
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { PROPERTIES_COLLECTION, PropertyListing } from "@/lib/firestore";
import { notFound } from "next/navigation";

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const docRef = doc(db, PROPERTIES_COLLECTION, resolvedParams.id);
  const docSnap = await getDoc(docRef);
  
  if (!docSnap.exists()) {
    return { title: 'Property Not Found | SearchBhoomi' };
  }
  
  const property = docSnap.data() as PropertyListing;
  
  return {
    title: `${property.title || 'Property'} | SearchBhoomi`,
    description: (property.description || '').substring(0, 160) + "...",
    openGraph: {
      title: property.title || 'Property',
      description: (property.description || '').substring(0, 160) + "...",
      images: property.images?.length ? [property.images[0]] : [],
      url: `https://searchbhoomi.in/property/${property.id}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: property.title || 'Property',
      description: (property.description || '').substring(0, 160) + "...",
      images: property.images?.length ? [property.images[0]] : [],
    }
  };
}

export default async function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const docRef = doc(db, PROPERTIES_COLLECTION, resolvedParams.id);
  const docSnap = await getDoc(docRef);
  
  if (!docSnap.exists()) {
    notFound();
  }
  
  const property = { id: docSnap.id, ...docSnap.data() } as PropertyListing;

  const formatPrice = (amount: number) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} Lac`;
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  return (
    <div className="bg-background min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* Main Content Area */}
        <div className="flex-1 w-full lg:w-2/3">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Product",
                "name": property.title || 'Property',
                "description": property.description || '',
                "image": property.images || [],
                "url": `https://searchbhoomi.in/property/${property.id}`,
                "offers": {
                  "@type": "Offer",
                  "priceCurrency": "INR",
                  "price": property.price || 0,
                  "itemCondition": "https://schema.org/UsedCondition",
                  "availability": property.status === "active" ? "https://schema.org/InStock" : "https://schema.org/SoldOut"
                }
              })
            }}
          />
          
          <div className="mb-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-primary/10 text-primary text-sm font-bold px-3 py-1 rounded-lg">
                  {property.type}
                </span>
                <span className={`text-sm font-bold px-3 py-1 rounded-lg ${property.status === 'active' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-red-500/10 text-red-600'}`}>
                  {property.status === 'active' ? 'For Sale' : 'Sold'}
                </span>
                {property.isVerified && (
                  <span className="bg-emerald-500/10 text-emerald-600 text-sm font-bold px-3 py-1 rounded-lg flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Verified
                  </span>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">{property.title}</h1>
              <div className="flex items-center text-muted text-lg">
                <MapPin className="w-5 h-5 mr-1.5 flex-shrink-0 text-primary" />
                <span>{property.location?.city || property.city || 'Location unavailable'}</span>
              </div>
            </div>
            
            <div className="flex flex-col md:items-end gap-3">
               <p className="font-extrabold text-4xl text-foreground">{formatPrice(Number(property.price) || 0)}</p>
               <ShareButtons title={property.title || 'Property'} url={`https://searchbhoomi.in/property/${property.id}`} />
            </div>
          </div>

          <div className="mb-10">
            {property.images && property.images.length > 0 ? (
              <GallerySlider images={property.images} />
            ) : (
              <div className="w-full h-[400px] bg-muted rounded-3xl flex items-center justify-center">
                 <p className="font-medium text-muted-foreground">No images available</p>
              </div>
            )}
          </div>

          {property.stats && <KeyStats {...property.stats as any} />}

          <div className="bg-white rounded-3xl p-8 border border-border shadow-sm mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-4">Description</h2>
            <p className="text-muted leading-relaxed whitespace-pre-line">{property.description || 'No description provided.'}</p>
          </div>

          {property.details && Object.keys(property.details).length > 0 && (
            <DetailsTable details={property.details} />
          )}

          {property.amenities && property.amenities.length > 0 && (
            <div className="bg-white rounded-3xl p-8 border border-border shadow-sm mb-10">
              <h2 className="text-2xl font-bold text-foreground mb-6">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {property.amenities.map((amenity: string, idx: number) => (
                  <div key={idx} className="flex items-center gap-3 text-foreground font-medium">
                    <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </span>
                    {amenity}
                  </div>
                ))}
              </div>
            </div>
          )}

          {property.location?.lat && property.location?.lng && (
            <div>
               <h2 className="text-2xl font-bold text-foreground mb-6">Location Map</h2>
               <PropertyMap lat={Number(property.location.lat)} lng={Number(property.location.lng)} title={property.title || 'Property'} />
            </div>
          )}

          <SimilarProperties type={property.type || ''} city={property.city || property.location?.city || ''} currentId={property.id} />

        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-[350px] shrink-0">
          {property.seller && (
            <SellerCard 
              name={property.seller.name || 'Owner'}
              role={property.seller.role || 'Seller'}
              memberSince={property.seller.memberSince || 'Recently joined'}
              phone={property.seller.phone}
              isVerified={property.seller.isVerified || false}
              onChatClick={() => alert("Chat feature coming soon via Firestore real-time! ")} 
            />
          )}
          
          <div className="bg-primary/5 rounded-3xl p-6 border border-primary/20 mt-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4 text-primary font-bold">
              <ShieldCheck className="w-6 h-6" /> Safe Dealing Tips
            </div>
            <ul className="space-y-3 text-sm text-foreground">
              <li className="flex gap-2"><span className="text-primary font-bold">•</span> Never pay money before visiting the property.</li>
              <li className="flex gap-2"><span className="text-primary font-bold">•</span> Verify original documents before giving advance.</li>
              <li className="flex gap-2"><span className="text-primary font-bold">•</span> Keep all chats on the SearchBhoomi platform for safety.</li>
            </ul>
          </div>
        </div>
        
      </div>
    </div>
  );
}
