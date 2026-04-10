interface DetailsTableProps {
  details: Record<string, string | number | boolean>;
}

export default function DetailsTable({ details }: DetailsTableProps) {
  const entries = Object.entries(details).filter(([_, value]) => value !== undefined && value !== null && value !== "");

  if (entries.length === 0) return null;

  return (
    <div className="bg-white rounded-3xl border border-border shadow-sm overflow-hidden mb-10">
      <div className="p-6 border-b border-border bg-background/50">
        <h3 className="font-bold text-xl text-foreground">Property Details</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 text-sm">
        {entries.map(([key, value], index) => {
          // Format keys from camelCase to Title Case
          const formattedKey = key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase());
          const formattedValue = typeof value === "boolean" ? (value ? "Yes" : "No") : value;

          return (
            <div 
              key={key} 
              className={`flex justify-between py-4 px-6 ${index % 2 === 0 ? 'bg-white' : 'bg-background/30 md:bg-white'} border-b border-border md:border-b-0`}
            >
              <span className="text-muted font-medium">{formattedKey}</span>
              <span className="text-foreground font-semibold text-right">{formattedValue}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
