"use client";

import { Share2, Link as LinkIcon, Facebook, Twitter } from "lucide-react";
import { useState } from "react";

export default function ShareButtons({ title, url }: { title: string, url: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  const shareWhatsApp = () => {
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(title + " " + url)}`, '_blank');
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-muted mr-2 flex items-center gap-1.5 hidden md:flex"><Share2 className="w-4 h-4" /> Share</span>
      
      <button 
        onClick={handleCopy}
        className="w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-colors relative group"
        title="Copy Link"
      >
        <LinkIcon className="w-4 h-4" />
        {copied && <span className="absolute -top-10 bg-black text-white text-xs px-2 py-1 rounded">Copied!</span>}
      </button>
      
      <button 
        onClick={shareWhatsApp}
        className="w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center text-muted hover:text-[#25D366] hover:border-[#25D366] transition-colors"
        title="Share on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
      </button>
    </div>
  );
}
