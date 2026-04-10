"use client";

import { Search, Menu, X, Building2, MapPin, User, Heart, Settings, LogOut, FileText } from 'lucide-react';
import Link from "next/link";
import SearchBar from '@/components/SearchBar';
import { useState } from "react";
import { useAuth } from '@/store/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';


export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const { user, userData } = useAuth();
  
  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex-shrink-0 flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center overflow-hidden bg-primary rounded-lg text-white font-bold">
               S
            </div>
            <span className="text-xl font-bold text-foreground tracking-tight hover:text-primary transition-colors">
              SearchBhoomi
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex flex-1 items-center justify-between ml-8">
          <div className="flex items-center gap-6">
            <Link href="/properties" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Buy</Link>
            <Link href="/rentals" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Rent</Link>
            <Link href="/sell" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Sell</Link>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Dynamic Search Bar (Desktop) */}
            <div className="hidden lg:block w-72">
              <SearchBar />
            </div>

            {/* Nav Links */}
            {user ? (
              <div className="relative">
                <button 
                  className="flex items-center gap-2 p-1 rounded-full hover:bg-background transition-colors border border-transparent hover:border-border"
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-bold overflow-hidden shadow-sm">
                    {userData?.photoURL ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={userData.photoURL} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      (userData?.name || user.email || 'U').charAt(0).toUpperCase()
                    )}
                  </div>
                </button>
                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-border shadow-lg rounded-xl overflow-hidden py-1 z-50">
                    <div className="px-4 py-2 border-b border-border">
                      <p className="text-sm font-semibold truncate">{userData?.name || 'User'}</p>
                      <p className="text-xs text-muted truncate">{user.email}</p>
                    </div>
                    {userData?.role === 'admin' ? (
                      <Link href="/admin/dashboard" onClick={() => setShowProfileMenu(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-background transition-colors">
                        <Settings className="w-4 h-4" /> Admin Panel
                      </Link>
                    ) : (
                      <Link href="/dashboard" onClick={() => setShowProfileMenu(false)} className="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-background transition-colors">
                        <User className="w-4 h-4" /> Dashboard
                      </Link>
                    )}
                    <button 
                      onClick={() => {
                        setShowProfileMenu(false);
                        handleLogout();
                      }} 
                      className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link 
                href="/login" 
                className="flex items-center gap-2 text-sm font-semibold bg-primary text-white px-5 py-2.5 rounded-xl hover:bg-primary-dark transition-all shadow-sm hover:-translate-y-0.5"
              >
                <User className="w-4 h-4" />
                Login
              </Link>
            )}
          </div>
        </nav>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-3">
          <Link href="/search" className="p-2 text-muted hover:text-primary">
            <Search className="w-5 h-5" />
          </Link>
          <button 
            type="button" 
            className="p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
          >
            <span className="sr-only">Open main menu</span>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-border shadow-lg absolute w-full left-0 z-40 animate-in slide-in-from-top-2">
          <div className="px-4 py-3 space-y-1 sm:px-3 flex flex-col gap-2">
            <Link onClick={() => setIsMobileMenuOpen(false)} href="/properties" className="block px-3 py-2.5 rounded-lg text-base font-medium text-foreground hover:bg-background hover:text-primary transition-colors">Buy Property</Link>
            <Link onClick={() => setIsMobileMenuOpen(false)} href="/rentals" className="block px-3 py-2.5 rounded-lg text-base font-medium text-foreground hover:bg-background hover:text-primary transition-colors">Rent Property</Link>
            <Link onClick={() => setIsMobileMenuOpen(false)} href="/sell" className="block px-3 py-2.5 rounded-lg text-base font-medium text-foreground hover:bg-background hover:text-primary transition-colors">Sell Property</Link>
            <hr className="my-2 border-border" />
            {user ? (
               <>
                 {userData?.role === 'admin' ? (
                   <Link onClick={() => setIsMobileMenuOpen(false)} href="/admin/dashboard" className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-base font-medium text-foreground hover:bg-background hover:text-primary transition-colors">
                     <Settings className="w-5 h-5" /> Admin Panel
                   </Link>
                 ) : (
                   <Link onClick={() => setIsMobileMenuOpen(false)} href="/dashboard" className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-base font-medium text-foreground hover:bg-background hover:text-primary transition-colors">
                     <User className="w-5 h-5" /> Dashboard
                   </Link>
                 )}
                 <button onClick={() => { setIsMobileMenuOpen(false); handleLogout(); }} className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-base font-medium text-red-500 hover:bg-red-50 transition-colors">
                   <LogOut className="w-5 h-5" /> Logout
                 </button>
               </>
            ) : (
              <Link onClick={() => setIsMobileMenuOpen(false)} href="/login" className="flex justify-center items-center gap-2 px-3 py-3 rounded-xl text-base font-medium bg-primary text-white text-center mt-2 shadow-sm">
                 <User className="w-5 h-5" />
                 Log In or Sign Up
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
