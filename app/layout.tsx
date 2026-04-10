import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AuthProvider } from "@/store/AuthContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL('https://searchbhoomi.in'),
  title: "SearchBhoomi - Your Trusted Real Estate Partner",
  description: "Find your dream property in India. SearchBhoomi offers verified listings for flats, villas, plots, and rentals across the country.",
  openGraph: {
    title: "SearchBhoomi.in | India's Trusted Real Estate Platform",
    description: "Buy, sell, or rent properties seamlessly. Access 10,000+ verified property listings.",
    url: "https://searchbhoomi.in",
    siteName: "SearchBhoomi",
    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: "SearchBhoomi Real Estate",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SearchBhoomi.in",
    description: "India's premier property finding network.",
    images: ["/og-image.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased text-foreground bg-background min-h-screen flex flex-col`}>
        <AuthProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
