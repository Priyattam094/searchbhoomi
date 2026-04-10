"use client";

import { useState } from "react";
import { useAuth } from "@/store/AuthContext";
import { User, Mail, Shield, CheckCircle2 } from "lucide-react";

export default function ProfilePage() {
  const { user, userData } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: userData?.name || user?.displayName || "",
    phone: userData?.phone || "+91 ",
    email: user?.email || ""
  });

  const handleSave = () => {
    // In a real app we would update the Firestore document here
    setIsEditing(false);
    alert("Profile updated successfully! (Mocked)");
  };

  return (
    <div className="max-w-2xl animate-in slide-in-from-right fade-in">
      
      <div className="bg-white rounded-3xl border border-border shadow-sm overflow-hidden">
        
        {/* Header */}
        <div className="h-32 bg-gradient-to-r from-primary/80 to-accent/80 relative">
          <div className="absolute -bottom-12 left-8 border-4 border-white rounded-full bg-white shadow-sm">
             {user?.photoURL ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.photoURL} alt="User" className="w-24 h-24 rounded-full object-cover" />
             ) : (
                <div className="w-24 h-24 rounded-full bg-primary/10 text-primary flex items-center justify-center text-3xl font-bold">
                  {(userData?.name || user?.displayName || "U")[0].toUpperCase()}
                </div>
             )}
          </div>
        </div>

        <div className="pt-16 px-8 pb-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                {userData?.name || user?.displayName}
                <CheckCircle2 className="w-5 h-5 text-emerald-500" aria-label="Verified User" />
              </h1>
              <span className="inline-block mt-2 px-3 py-1 bg-background rounded-full text-xs font-bold text-muted uppercase tracking-wider">
                {userData?.role || "Buyer"}
              </span>
            </div>
            <button 
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className="bg-background hover:bg-white border border-border text-foreground font-bold py-2 px-6 rounded-xl transition-colors shadow-sm"
            >
              {isEditing ? "Save Changes" : "Edit Profile"}
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-muted mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  disabled={!isEditing}
                  className="w-full bg-background border border-border pl-12 pr-4 py-3.5 rounded-xl text-foreground font-medium focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-70"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-muted mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                  <input 
                    type="email" 
                    value={formData.email}
                    disabled
                    className="w-full bg-background border border-border pl-12 pr-4 py-3.5 rounded-xl text-muted font-medium cursor-not-allowed opacity-70"
                  />
                </div>
                <p className="text-xs text-muted mt-2 ml-1">Email cannot be changed directly.</p>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-muted mb-2">Phone Number</label>
                <div className="relative">
                  <Shield className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    disabled={!isEditing}
                    placeholder="+91 "
                    className="w-full bg-background border border-border pl-12 pr-4 py-3.5 rounded-xl text-foreground font-medium focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-70"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
