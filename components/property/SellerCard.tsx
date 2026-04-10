import { User, Phone, MessageSquare, ShieldCheck } from "lucide-react";
import Link from "next/link";

interface SellerCardProps {
  name: string;
  role: string;
  memberSince: string;
  phone?: string;
  isVerified: boolean;
  onChatClick: () => void;
}

export default function SellerCard({ name, role, memberSince, phone, isVerified, onChatClick }: SellerCardProps) {
  return (
    <div className="bg-white rounded-3xl p-6 border border-border shadow-sm sticky top-24">
      <h3 className="font-bold text-lg text-foreground mb-6">Contact Seller</h3>
      
      <div className="flex items-start gap-4 mb-6">
        <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-2xl shrink-0">
          {name.charAt(0)}
        </div>
        <div>
          <h4 className="font-bold text-foreground text-lg flex items-center gap-2">
            {name}
            {isVerified && <ShieldCheck className="w-5 h-5 text-emerald-500" aria-label="Verified Seller" />}
          </h4>
          <p className="text-muted text-sm">{role}</p>
          <p className="text-muted text-xs mt-1">Member since {memberSince}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <button 
          onClick={onChatClick}
          className="w-full bg-primary text-white font-bold py-3.5 rounded-xl hover:bg-primary-dark transition-all flex items-center justify-center gap-2 shadow-sm shadow-primary/20"
        >
          <MessageSquare className="w-5 h-5" /> Chat with Seller
        </button>
        
        {phone ? (
          <a 
            href={`tel:${phone}`}
            className="w-full bg-white border-2 border-primary text-primary font-bold py-3 rounded-xl hover:bg-primary/5 transition-colors flex items-center justify-center gap-2"
          >
            <Phone className="w-5 h-5" /> {phone}
          </a>
        ) : (
          <button 
            className="w-full bg-white border-2 border-primary text-primary font-bold py-3 rounded-xl hover:bg-primary/5 transition-colors flex items-center justify-center gap-2"
            title="Log in to view phone number"
          >
            <Phone className="w-5 h-5" /> View Phone Number
          </button>
        )}
      </div>
      
      <p className="text-center text-xs text-muted mt-4">
        By contacting, you agree to our <Link href="/terms" className="underline hover:text-primary">Terms of Use</Link>
      </p>
    </div>
  );
}
