"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, CheckSquare, List, LogOut } from "lucide-react";
import { useAuth } from "@/store/AuthContext";

export default function AdminSidebar() {
  const pathname = usePathname();
  const { userData } = useAuth();

  const handleSignOut = async () => {
    try {
      const { auth } = await import("@/lib/firebase");
      await auth.signOut();
    } catch (e) {
      console.error(e);
    }
  };

  const navItems = [
    { label: "Overview", href: "/admin", icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: "Pending Approvals", href: "/admin/approvals", icon: <CheckSquare className="w-5 h-5" /> },
    { label: "All Properties", href: "/admin/listings", icon: <List className="w-5 h-5" /> },
  ];

  return (
    <div className="w-full lg:w-64 shrink-0 bg-slate-900 rounded-3xl shadow-sm p-6 lg:h-[calc(100vh-120px)] lg:sticky top-24 flex flex-col text-slate-300">
      
      {/* Header */}
      <div className="flex flex-col items-center text-center pb-6 mb-6 border-b border-slate-700">
        <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center mb-3 shadow-sm font-bold text-lg overflow-hidden">
           {userData?.photoURL ? (
             // eslint-disable-next-line @next/next/no-img-element
             <img src={userData.photoURL} alt="" className="w-full h-full object-cover" />
           ) : (
             (userData?.name || 'A').charAt(0).toUpperCase()
           )}
        </div>
        <h3 className="font-bold text-white text-lg">{userData?.name || 'Admin Panel'}</h3>
        <p className="text-slate-400 text-xs">SearchBhoomi Dashboard</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`flex items-center justify-between px-4 py-3 rounded-xl font-medium transition-all ${
                isActive 
                  ? "bg-primary text-white shadow-sm" 
                  : "hover:bg-slate-800 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                {item.icon} {item.label}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="pt-6 mt-6 border-t border-slate-700">
        <button 
          onClick={handleSignOut}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl font-medium text-red-400 hover:bg-slate-800 transition-colors"
        >
          <LogOut className="w-5 h-5" /> Sign Out
        </button>
      </div>

    </div>
  );
}
