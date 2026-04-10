"use client";

import { useAuth } from "@/store/AuthContext";
import { Building2, Heart, Eye } from "lucide-react";
import Link from "next/link";

export default function DashboardOverview() {
  const { userData } = useAuth();
  
  const stats = [
    { label: "Active Listings", value: "0", icon: <Building2 className="w-6 h-6 text-primary" />, bg: "bg-primary/10" },
    { label: "Saved Properties", value: "3", icon: <Heart className="w-6 h-6 text-rose-500" />, bg: "bg-rose-500/10" },
    { label: "Profile Views", value: "12", icon: <Eye className="w-6 h-6 text-blue-500" />, bg: "bg-blue-500/10" },
  ];

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 fade-in">
      
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, {userData?.name?.split(' ')[0] || 'User'}!</h1>
        <p className="text-muted">Here&apos;s a quick overview of your activity on SearchBhoomi.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl border border-border shadow-sm flex flex-col gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.bg}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-3xl font-extrabold text-foreground">{stat.value}</p>
              <p className="text-muted text-sm font-medium">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-3xl border border-border shadow-sm p-6 md:p-8">
        <h2 className="text-xl font-bold text-foreground mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/sell" className="flex items-center gap-4 p-4 rounded-2xl border border-border hover:border-primary hover:bg-primary/5 transition-all group">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Building2 className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">List a Property</h3>
              <p className="text-sm text-muted">Sell or rent out your property</p>
            </div>
          </Link>
          <Link href="/properties" className="flex items-center gap-4 p-4 rounded-2xl border border-border hover:border-primary hover:bg-primary/5 transition-all group">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Eye className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">Browse Listings</h3>
              <p className="text-sm text-muted">Find your dream home</p>
            </div>
          </Link>
        </div>
      </div>

    </div>
  );
}
