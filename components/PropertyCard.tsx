import Link from 'next/link';
import { MapPin, BedDouble, Bath, Square, Heart, CheckCircle2, Calendar, Sofa } from 'lucide-react';

interface PropertyCardProps {
  id: string;
  title: string;
  price?: number;
  monthlyRent?: number;
  location?: any;
  city?: string;
  type: string;
  area?: number;
  carpetArea?: number;
  beds?: number;
  baths?: number;
  imageUrl?: string;
  images?: string[];
  isVerified?: boolean;
  furnishing?: string;
  constructionStatus?: string;
  parking?: string;
  availableFrom?: string;
  transactionType?: string;
}

export default function PropertyCard({
  id, title, price, monthlyRent, location, city, type,
  area, carpetArea, beds, baths, imageUrl, images, isVerified,
  furnishing, constructionStatus, availableFrom, transactionType
}: PropertyCardProps) {
  const isRental = type === "Rental";

  const formatPrice = (amount: number) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} Lac`;
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const formatRent = (amount: number) => {
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} Lac/mo`;
    return `₹${amount.toLocaleString('en-IN')}/mo`;
  };

  const displayLocation = typeof location === 'string'
    ? location
    : (location?.locality ? `${location.locality}, ${location.city || city}` : location?.city || location?.address || city || 'Location unavailable');
  const displayImage = imageUrl || (images && images.length > 0 ? images[0] : '/placeholder-home.jpg');

  const displayArea = carpetArea || area;
  const areaLabel = carpetArea ? 'Carpet' : 'Built-up';

  const getBHKLabel = (beds: number) => {
    if (beds >= 4) return `${beds} BHK`;
    return `${beds} BHK`;
  };

  const getFurnishingColor = (f: string) => {
    if (f === 'Furnished') return 'bg-emerald-50 text-emerald-700';
    if (f === 'Semi-Furnished') return 'bg-amber-50 text-amber-700';
    return 'bg-slate-50 text-slate-600';
  };

  const priceDisplay = isRental
    ? (monthlyRent ? formatRent(monthlyRent) : (price ? formatRent(price) : 'Price on request'))
    : (price ? formatPrice(price) : 'Price on request');

  return (
    <div className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all group flex flex-col h-full">
      <div className="relative aspect-[4/3] bg-muted overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={displayImage} alt={title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
          <span className="bg-white/90 backdrop-blur text-foreground text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
            {type}
          </span>
          {isVerified && (
            <span className="bg-emerald-500/90 backdrop-blur text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Verified
            </span>
          )}
          {constructionStatus && !isRental && (
            <span className="bg-primary/90 backdrop-blur text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
              {constructionStatus}
            </span>
          )}
        </div>
        <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-muted hover:text-red-500 transition-colors shadow-sm">
          <Heart className="w-4 h-4" />
        </button>
        {transactionType && !isRental && (
          <div className="absolute bottom-3 left-3 bg-black/60 text-white text-xs font-semibold px-2 py-1 rounded-md">
            {transactionType}
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-1 gap-2">
          <h3 className="font-bold text-foreground text-base line-clamp-1 group-hover:text-primary transition-colors flex-1">
            <Link href={`/property/${id}`}>{title}</Link>
          </h3>
        </div>

        {/* BHK + Furnishing badges */}
        <div className="flex flex-wrap gap-1.5 mb-2">
          {beds && (
            <span className="text-xs font-semibold bg-primary/10 text-primary px-2 py-0.5 rounded-md">
              {getBHKLabel(beds)}
            </span>
          )}
          {furnishing && (
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-md flex items-center gap-1 ${getFurnishingColor(furnishing)}`}>
              <Sofa className="w-3 h-3" /> {furnishing}
            </span>
          )}
        </div>

        <p className="font-extrabold text-2xl text-foreground mb-1">{priceDisplay}</p>
        {isRental && price && monthlyRent && price !== monthlyRent && (
          <p className="text-xs text-muted mb-2">Deposit: ₹{Number(price).toLocaleString('en-IN')}</p>
        )}

        <div className="flex items-center text-muted text-sm mb-4">
          <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
          <span className="truncate">{displayLocation}</span>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm text-foreground mb-4 pb-4 border-b border-border mt-auto">
          {beds && (
            <div className="flex items-center gap-1.5" title="Bedrooms">
              <BedDouble className="w-4 h-4 text-muted" />
              <span className="font-medium">{beds} Bed</span>
            </div>
          )}
          {baths && (
            <div className="flex items-center gap-1.5" title="Bathrooms">
              <Bath className="w-4 h-4 text-muted" />
              <span className="font-medium">{baths} Bath</span>
            </div>
          )}
          {displayArea && (
            <div className="flex items-center gap-1.5" title="Area">
              <Square className="w-4 h-4 text-muted" />
              <span className="font-medium">{displayArea} sq.ft <span className="text-muted font-normal">({areaLabel})</span></span>
            </div>
          )}
        </div>

        {isRental && availableFrom && (
          <div className="flex items-center gap-1.5 text-xs text-muted mb-3">
            <Calendar className="w-3.5 h-3.5" />
            <span>Available from {new Date(availableFrom).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
        )}

        <Link href={`/property/${id}`} className="block w-full text-center bg-background hover:bg-primary hover:text-white text-foreground font-semibold py-2.5 rounded-xl transition-colors border border-border hover:border-primary">
          View Details
        </Link>
      </div>
    </div>
  );
}
