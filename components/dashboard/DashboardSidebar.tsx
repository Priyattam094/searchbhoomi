"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserCircle, LayoutDashboard, Building2, Heart, Settings, LogOut } from "lucide-react";
import { useAuth } from "@/store/AuthContext";
import { signOut } from "@/lib/auth";

export default function DashboardSidebar() {
  const pathname = usePathname();
  const { user, userData } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  const navItems = [
    { label: "Overview", href: "/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: "My Listings", href: "/dashboard/my-listings", icon: <Building2 className="w-5 h-5" /> },
    { label: "Saved Properties", href: "/dashboard/saved", icon: <Heart className="w-5 h-5" /> },
    { label: "Profile Settings", href: "/dashboard/profile", icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div className="w-full lg:w-64 shrink-0 bg-white rounded-3xl border border-border shadow-sm p-6 lg:h-[calc(100vh-120px)] lg:sticky top-24 flex flex-col">
      
      {/* User Info */}
      <div className="flex flex-col items-center text-center pb-6 mb-6 border-b border-border">
        {user?.photoURL ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.photoURL} alt="User avatar" className="w-20 h-20 rounded-full mb-3 object-cover shadow-sm" />
        ) : (
          <div className="w-20 h-20 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3 shadow-sm">
            <UserCircle className="w-10 h-10" />
          </div>
        )}
        <h3 className="font-bold text-foreground text-lg">{userData?.name || "User"}</h3>
        <p className="text-muted text-sm capitalize">{userData?.role || "Buyer"}</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                isActive 
                  ? "bg-primary text-white shadow-sm shadow-primary/20" 
                  : "text-muted hover:bg-background hover:text-foreground"
              }`}
            >
              {item.icon} {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="pt-6 mt-6 border-t border-border">
        <button 
          onClick={handleSignOut}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl font-medium text-red-500 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-5 h-5" /> Sign Out
        </button>
      </div>

    </div>
  );
}
