"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";

// Dynamically import react-leaflet components to avoid SSR window issues
const MapContainer = dynamic(() => import("react-leaflet").then((mod) => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import("react-leaflet").then((mod) => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import("react-leaflet").then((mod) => mod.Marker), { ssr: false });
const Popup = dynamic(() => import("react-leaflet").then((mod) => mod.Popup), { ssr: false });
const Circle = dynamic(() => import("react-leaflet").then((mod) => mod.Circle), { ssr: false });

interface PropertyMapProps {
  lat: number;
  lng: number;
  title: string;
  exact?: boolean;
}

export default function PropertyMap({ lat, lng, title, exact = true }: PropertyMapProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Fix leafet default icon issue in Next.js
    import("leaflet").then((L) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });
    });
  }, []);

  if (!mounted) return <div className="h-[400px] w-full bg-muted rounded-3xl animate-pulse"></div>;

  return (
    <div className="h-[400px] w-full rounded-3xl overflow-hidden shadow-sm border border-border z-0 mb-10">
      <MapContainer 
        center={[lat, lng]} 
        zoom={exact ? 15 : 13} 
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {exact ? (
          <Marker position={[lat, lng]}>
            <Popup>{title}</Popup>
          </Marker>
        ) : (
          <Circle 
            center={[lat, lng]} 
            radius={800} 
            pathOptions={{ color: '#673DE6', fillColor: '#673DE6', fillOpacity: 0.2 }}
          >
            <Popup>Approximate Location for {title}</Popup>
          </Circle>
        )}
      </MapContainer>
    </div>
  );
}
