export default function SavedPropertiesPage() {
  return (
    <div className="bg-white p-12 rounded-3xl border border-border text-center flex flex-col items-center justify-center shadow-sm">
      <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
      </div>
      <h2 className="text-2xl font-bold text-foreground mb-2">No saved properties yet</h2>
      <p className="text-muted max-w-sm mb-6">Explore listings and click the heart icon to save your favorite properties here for easy access later.</p>
      <a href="/properties" className="bg-primary text-white font-bold py-3 px-8 rounded-xl shadow-sm hover:bg-primary-dark transition-colors">
        Browse Properties
      </a>
    </div>
  );
}
