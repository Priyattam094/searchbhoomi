import { BedDouble, Square, ArrowUpDown, Compass, Building2 } from "lucide-react";

interface KeyStatsProps {
  area: number;
  beds?: number;
  baths?: number;
  facing?: string;
  floor?: number;
  totalFloors?: number;
  age?: string;
}

export default function KeyStats({ area, beds, baths, facing, floor, totalFloors, age }: KeyStatsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-white rounded-3xl border border-border shadow-sm mb-10">
      <div className="flex flex-col gap-1">
        <span className="text-muted flex items-center gap-1.5 text-sm font-medium"><Square className="w-4 h-4" /> Area</span>
        <span className="text-foreground font-bold text-lg">{area} sq.ft.</span>
      </div>
      
      {(beds !== undefined || baths !== undefined) && (
        <div className="flex flex-col gap-1 border-l border-border pl-4">
          <span className="text-muted flex items-center gap-1.5 text-sm font-medium"><BedDouble className="w-4 h-4" /> configuration</span>
          <span className="text-foreground font-bold text-lg">
            {beds} Beds {baths && `• ${baths} Baths`}
          </span>
        </div>
      )}
      
      {facing && (
        <div className="flex flex-col gap-1 border-l border-border pl-4">
          <span className="text-muted flex items-center gap-1.5 text-sm font-medium"><Compass className="w-4 h-4" /> Facing</span>
          <span className="text-foreground font-bold text-lg">{facing}</span>
        </div>
      )}
      
      {floor !== undefined && (
        <div className="flex flex-col gap-1 border-l border-border pl-4">
          <span className="text-muted flex items-center gap-1.5 text-sm font-medium"><ArrowUpDown className="w-4 h-4" /> Floor</span>
          <span className="text-foreground font-bold text-lg">
            {floor === 0 ? "Ground" : floor} {totalFloors && <span className="text-muted font-normal text-sm">of {totalFloors}</span>}
          </span>
        </div>
      )}

      {age && (
        <div className="flex flex-col gap-1 border-l border-border pl-4">
          <span className="text-muted flex items-center gap-1.5 text-sm font-medium"><Building2 className="w-4 h-4" /> Age</span>
          <span className="text-foreground font-bold text-lg">{age}</span>
        </div>
      )}
    </div>
  );
}
