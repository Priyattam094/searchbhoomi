import { MetadataRoute } from 'next'
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://searchbhoomi.in'
  
  // Base routes
  const routes = [
    '',
    '/properties',
    '/plots',
    '/villas',
    '/flats',
    '/rentals',
    '/search',
    '/map',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  // Fetch dynamic properties
  try {
    // Only include approved properties in sitemap
    const q = query(collection(db, "properties"), where("status", "==", "approved"));
    const querySnapshot = await getDocs(q);
    
    const propertyRoutes = querySnapshot.docs.map((doc) => {
      const data = doc.data();
      // Handle timestamp conversion
      let lastModified = new Date();
      if (data.updatedAt) {
          lastModified = data.updatedAt.toDate ? data.updatedAt.toDate() : new Date(data.updatedAt);
      } else if (data.createdAt) {
          lastModified = data.createdAt.toDate ? data.createdAt.toDate() : new Date(data.createdAt);
      }
      
      return {
        url: `${baseUrl}/property/${doc.id}`,
        lastModified,
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      }
    });
    
    return [...routes, ...propertyRoutes]
  } catch (error) {
    console.error("Error generating sitemap", error);
    // Return base routes even if db fails
    return routes;
  }
}
