import Link from 'next/link';
import { MapPin, BedDouble, Bath, Square, Heart, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  id: string;
  title: string;
  price: number;
  location?: any;
  city?: string;
  type: string;
  area?: number;
  beds?: number;
  baths?: number;
  imageUrl?: string;
  images?: string[];
  isVerified?: boolean;
}

export default function PropertyCard({ id, title, price, location, city, type, area, beds, baths, imageUrl, images, isVerified }: PropertyCardProps) {
  const formatPrice = (amount: number) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} Lac`;
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const displayLocation = typeof location === 'string' ? location : (location?.city || location?.address || city || 'Location unavailable');
  const displayImage = imageUrl || (images && images.length > 0 ? images[0] : '/placeholder-home.jpg');

  return (
    <div className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all group flex flex-col h-full">
      <div className="relative aspect-[4/3] bg-muted overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={displayImage} alt={title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="bg-white/90 backdrop-blur text-foreground text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
            {type}
          </span>
          {isVerified && (
             <span className="bg-emerald-500/90 backdrop-blur text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-1">
               <CheckCircle2 className="w-3 h-3" /> Verified
             </span>
          )}
        </div>
        <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-muted hover:text-red-500 transition-colors shadow-sm">
          <Heart className="w-4 h-4" />
        </button>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2 gap-2">
          <h3 className="font-bold text-foreground text-lg line-clamp-1 group-hover:text-primary transition-colors">
            <Link href={`/property/${id}`}>{title}</Link>
          </h3>
        </div>
        
        <p className="font-extrabold text-2xl text-foreground mb-3">{formatPrice(price)}</p>
        
        <div className="flex items-center text-muted text-sm mb-4">
          <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
          <span className="truncate">{displayLocation}</span>
        </div>
        
        <div className="flex flex-wrap items-center gap-4 text-sm text-foreground mb-5 pb-5 border-b border-border mt-auto">
          {beds && (
            <div className="flex items-center gap-1.5" title="Bedrooms">
              <BedDouble className="w-4 h-4 text-muted" />
              <span className="font-medium">{beds}</span>
            </div>
          )}
          {baths && (
            <div className="flex items-center gap-1.5" title="Bathrooms">
              <Bath className="w-4 h-4 text-muted" />
              <span className="font-medium">{baths}</span>
            </div>
          )}
          {area && (
            <div className="flex items-center gap-1.5" title="Area">
              <Square className="w-4 h-4 text-muted" />
              <span className="font-medium">{area} sq.ft.</span>
            </div>
          )}
        </div>
        
        <Link href={`/property/${id}`} className="block w-full text-center bg-background hover:bg-primary hover:text-white text-foreground font-semibold py-2.5 rounded-xl transition-colors border border-border hover:border-primary">
          View Details
        </Link>
      </div>
    </div>
  );
}
