"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface GallerySliderProps {
  images: string[];
}

export default function GallerySlider({ images }: GallerySliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (!images || images.length === 0) return <div className="aspect-video bg-muted rounded-2xl flex items-center justify-center">No image available</div>;

  const nextSlide = () => setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  return (
    <>
      <div className="relative group rounded-3xl overflow-hidden aspect-video md:aspect-[21/9] bg-muted shadow-sm border border-border">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={images[currentIndex]} 
          alt={`Property view ${currentIndex + 1}`} 
          className="w-full h-full object-cover cursor-pointer hover:scale-[1.02] transition-transform duration-500"
          onClick={() => setIsFullscreen(true)}
        />
        
        {images.length > 1 && (
          <>
            <button 
              onClick={(e) => { e.stopPropagation(); prevSlide(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-foreground hover:bg-white hover:text-primary transition-colors opacity-0 group-hover:opacity-100 shadow-sm"
            >
              <ChevronLeft className="w-6 h-6 pr-0.5" />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); nextSlide(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-foreground hover:bg-white hover:text-primary transition-colors opacity-0 group-hover:opacity-100 shadow-sm"
            >
              <ChevronRight className="w-6 h-6 pl-0.5" />
            </button>
            <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur text-foreground px-3 py-1.5 rounded-lg text-sm font-medium shadow-sm border border-border">
              {currentIndex + 1} / {images.length}
            </div>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-4 mt-4 overflow-x-auto pb-4 scrollbar-hide">
          {images.map((img, idx) => (
            <button 
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`relative shrink-0 w-24 h-24 rounded-xl overflow-hidden border-2 transition-all ${currentIndex === idx ? 'border-primary shadow-sm' : 'border-transparent hover:border-border'}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen view */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center animate-in fade-in">
          <button 
            onClick={() => setIsFullscreen(false)}
            className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 p-2 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          
          <button onClick={prevSlide} className="absolute left-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-4">
            <ChevronLeft className="w-10 h-10" />
          </button>
          
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images[currentIndex]} alt="Fullscreen view" className="max-w-[90vw] max-h-[90vh] object-contain select-none" />
          
          <button onClick={nextSlide} className="absolute right-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white p-4">
            <ChevronRight className="w-10 h-10" />
          </button>
          
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 font-medium">
            {currentIndex + 1} of {images.length}
          </div>
        </div>
      )}
    </>
  );
}
