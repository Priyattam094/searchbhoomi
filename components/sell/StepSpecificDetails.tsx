"use client";

import { useSellForm } from "@/store/SellFormContext";

/* ─── helpers ─────────────────────────────────────────────────── */
function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-foreground mb-2">{label}</label>
      {children}
      {hint && <p className="text-xs text-muted mt-1">{hint}</p>}
    </div>
  );
}

function SelectInput({ value, onChange, children }: {
  value: string; onChange: (v: string) => void; children: React.ReactNode;
}) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}
      className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all">
      {children}
    </select>
  );
}

function NumberInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <input type="number" min="0" value={value} onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
  );
}

function ToggleGroup({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(o => (
        <button key={o} type="button" onClick={() => onChange(o)}
          className={`px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all ${
            value === o ? "bg-primary text-white border-primary" : "bg-white text-foreground border-border hover:border-primary"
          }`}>
          {o}
        </button>
      ))}
    </div>
  );
}

function CheckToggle({ id, checked, onChange, label }: {
  id: string; checked: boolean; onChange: (v: boolean) => void; label: string;
}) {
  return (
    <div className="flex items-center gap-3 p-3.5 bg-background rounded-xl border border-border">
      <input type="checkbox" id={id} checked={checked} onChange={(e) => onChange(e.target.checked)}
        className="w-5 h-5 rounded border-border text-primary focus:ring-primary cursor-pointer" />
      <label htmlFor={id} className="text-sm font-semibold text-foreground cursor-pointer">{label}</label>
    </div>
  );
}

/* ─── Plot-specific form ─────────────────────────────────────── */
function PlotDetails() {
  const { data, updateData } = useSellForm();
  return (
    <div className="space-y-6">
      {/* Dimensions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Field label="Plot Length (ft)">
          <NumberInput value={data.plotLength} onChange={(v) => updateData({ plotLength: v })} placeholder="e.g. 60" />
        </Field>
        <Field label="Plot Width (ft)">
          <NumberInput value={data.plotWidth} onChange={(v) => updateData({ plotWidth: v })} placeholder="e.g. 40" />
        </Field>
        <Field label="Road Facing Width (ft)" hint="Width of road in front">
          <NumberInput value={data.roadFacingWidth} onChange={(v) => updateData({ roadFacingWidth: v })} placeholder="e.g. 30" />
        </Field>
      </div>

      {/* Plot number + Facing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Plot / Survey Number">
          <input type="text" value={data.plotNumber} onChange={(e) => updateData({ plotNumber: e.target.value })}
            placeholder="e.g. Plot No. 42"
            className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" />
        </Field>
        <Field label="Facing Direction">
          <SelectInput value={data.facing} onChange={(v) => updateData({ facing: v })}>
            <option value="">Select</option>
            {["East", "West", "North", "South", "North-East", "South-East", "North-West", "South-West"].map(d =>
              <option key={d} value={d}>{d}</option>
            )}
          </SelectInput>
        </Field>
      </div>

      {/* Road access + Soil type */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Road Access Type">
          <ToggleGroup
            options={["Tar Road", "Concrete", "Gravel", "Kachha"]}
            value={data.roadAccessType}
            onChange={(v) => updateData({ roadAccessType: v })}
          />
        </Field>
        <Field label="Soil Type">
          <SelectInput value={data.soilType} onChange={(v) => updateData({ soilType: v })}>
            <option value="">Select</option>
            {["Red Soil", "Black Soil", "Sandy", "Loamy", "Rocky"].map(s =>
              <option key={s} value={s}>{s}</option>
            )}
          </SelectInput>
        </Field>
      </div>

      {/* Approvals */}
      <Field label="Approval Status">
        <div className="space-y-3">
          <CheckToggle id="isApproved" checked={data.isApproved} onChange={(v) => updateData({ isApproved: v })}
            label="Government Approved (DTCP / CMDA / RERA)" />
          {data.isApproved && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-4">
              <Field label="Approval Authority">
                <ToggleGroup
                  options={["DTCP", "CMDA", "RERA", "Panchayat"]}
                  value={data.approvalType}
                  onChange={(v) => updateData({ approvalType: v })}
                />
              </Field>
              <Field label="Approval / RERA Number">
                <input type="text" value={data.approvalNumber} onChange={(e) => updateData({ approvalNumber: e.target.value })}
                  placeholder="e.g. DTCP/2023/TN/001"
                  className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary" />
              </Field>
            </div>
          )}
        </div>
      </Field>

      {/* Utilities */}
      <Field label="Utilities Available">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <CheckToggle id="waterConn" checked={data.hasWaterConnection}
            onChange={(v) => updateData({ hasWaterConnection: v })} label="Water Connection" />
          <CheckToggle id="elecConn" checked={data.hasElectricityConnection}
            onChange={(v) => updateData({ hasElectricityConnection: v })} label="Electricity Connection" />
          <CheckToggle id="boundaryWall" checked={data.hasBoundaryWall}
            onChange={(v) => updateData({ hasBoundaryWall: v })} label="Boundary Wall" />
        </div>
      </Field>

      {/* Corner plot */}
      <CheckToggle id="cornerPlot" checked={data.isCornerPlot}
        onChange={(v) => updateData({ isCornerPlot: v })} label="Corner Plot (facing two roads)" />
    </div>
  );
}

/* ─── Villa-specific form ─────────────────────────────────────── */
function VillaDetails() {
  const { data, updateData } = useSellForm();
  return (
    <div className="space-y-6">
      {/* Beds + Baths */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Bedrooms *">
          <SelectInput value={data.bedrooms} onChange={(v) => updateData({ bedrooms: v })}>
            <option value="">Select</option>
            {["1 BHK","2 BHK","3 BHK","4 BHK","5 BHK","6+ BHK"].map((n, i) =>
              <option key={n} value={String(i + 1)}>{n}</option>
            )}
          </SelectInput>
        </Field>
        <Field label="Bathrooms">
          <SelectInput value={data.bathrooms} onChange={(v) => updateData({ bathrooms: v })}>
            <option value="">Select</option>
            {[1,2,3,4,5,"6+"].map(n => <option key={n} value={n}>{n}</option>)}
          </SelectInput>
        </Field>
      </div>

      {/* Floors in villa + Facing + Age */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Field label="Number of Floors">
          <NumberInput value={data.totalFloors} onChange={(v) => updateData({ totalFloors: v })} placeholder="e.g. 2" />
        </Field>
        <Field label="Facing Direction">
          <SelectInput value={data.facing} onChange={(v) => updateData({ facing: v })}>
            <option value="">Select</option>
            {["East","West","North","South","North-East","South-East","North-West","South-West"].map(d =>
              <option key={d} value={d}>{d}</option>
            )}
          </SelectInput>
        </Field>
        <Field label="Age of Property">
          <SelectInput value={data.age} onChange={(v) => updateData({ age: v })}>
            <option value="">Select</option>
            {["New Construction","0–1 Years","1–5 Years","5–10 Years","10+ Years"].map(a =>
              <option key={a} value={a}>{a}</option>
            )}
          </SelectInput>
        </Field>
      </div>

      {/* Furnishing */}
      <Field label="Furnishing Status">
        <ToggleGroup options={["Furnished","Semi-Furnished","Unfurnished"]}
          value={data.furnishing} onChange={(v) => updateData({ furnishing: v as any })} />
      </Field>

      {/* Parking + Power backup */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Parking">
          <ToggleGroup options={["Covered","Open","Both","None"]}
            value={data.parking} onChange={(v) => updateData({ parking: v as any })} />
        </Field>
        <Field label="Power Backup">
          <ToggleGroup options={["Full","Partial","None"]}
            value={data.powerBackup} onChange={(v) => updateData({ powerBackup: v as any })} />
        </Field>
      </div>

      {/* Garden */}
      <div className="space-y-3">
        <CheckToggle id="hasGarden" checked={data.hasGarden} onChange={(v) => updateData({ hasGarden: v })}
          label="Garden / Lawn available" />
        {data.hasGarden && (
          <div className="pl-4">
            <Field label="Garden Area (sq.ft)">
              <NumberInput value={data.gardenArea} onChange={(v) => updateData({ gardenArea: v })} placeholder="e.g. 400" />
            </Field>
          </div>
        )}
      </div>

      {/* Construction status + Ownership */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Construction Status">
          <SelectInput value={data.constructionStatus} onChange={(v) => updateData({ constructionStatus: v as any })}>
            <option value="">Select</option>
            <option value="Ready to Move">Ready to Move</option>
            <option value="Under Construction">Under Construction</option>
            <option value="New Launch">New Launch</option>
          </SelectInput>
        </Field>
        <Field label="Ownership Type">
          <SelectInput value={data.ownershipType} onChange={(v) => updateData({ ownershipType: v as any })}>
            <option value="">Select</option>
            <option value="Freehold">Freehold</option>
            <option value="Leasehold">Leasehold</option>
            <option value="Co-operative Society">Co-operative Society</option>
            <option value="Power of Attorney">Power of Attorney</option>
          </SelectInput>
        </Field>
      </div>

      {/* RERA */}
      <Field label="RERA Registration Number" hint="Leave blank if not applicable">
        <input type="text" value={data.reraNumber} onChange={(e) => updateData({ reraNumber: e.target.value })}
          placeholder="e.g. RERA/TN/2024/001234"
          className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary" />
      </Field>
    </div>
  );
}

/* ─── Flat-specific form ─────────────────────────────────────── */
function FlatDetails() {
  const { data, updateData } = useSellForm();
  return (
    <div className="space-y-6">
      {/* Beds + Baths */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Bedrooms *">
          <SelectInput value={data.bedrooms} onChange={(v) => updateData({ bedrooms: v })}>
            <option value="">Select</option>
            {["1 RK","1 BHK","2 BHK","3 BHK","4 BHK","5 BHK","6+ BHK"].map((n, i) =>
              <option key={n} value={String(i)}>{n}</option>
            )}
          </SelectInput>
        </Field>
        <Field label="Bathrooms">
          <SelectInput value={data.bathrooms} onChange={(v) => updateData({ bathrooms: v })}>
            <option value="">Select</option>
            {[1,2,3,4,5,"6+"].map(n => <option key={n} value={n}>{n}</option>)}
          </SelectInput>
        </Field>
      </div>

      {/* Floor + Total floors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Floor Number" hint="0 for Ground floor">
          <NumberInput value={data.floor} onChange={(v) => updateData({ floor: v })} placeholder="e.g. 5" />
        </Field>
        <Field label="Total Floors in Building">
          <NumberInput value={data.totalFloors} onChange={(v) => updateData({ totalFloors: v })} placeholder="e.g. 12" />
        </Field>
      </div>

      {/* Facing + Age */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Facing Direction">
          <SelectInput value={data.facing} onChange={(v) => updateData({ facing: v })}>
            <option value="">Select</option>
            {["East","West","North","South","North-East","South-East","North-West","South-West"].map(d =>
              <option key={d} value={d}>{d}</option>
            )}
          </SelectInput>
        </Field>
        <Field label="Age of Property">
          <SelectInput value={data.age} onChange={(v) => updateData({ age: v })}>
            <option value="">Select</option>
            {["New Construction","0–1 Years","1–5 Years","5–10 Years","10+ Years"].map(a =>
              <option key={a} value={a}>{a}</option>
            )}
          </SelectInput>
        </Field>
      </div>

      {/* Furnishing */}
      <Field label="Furnishing Status">
        <ToggleGroup options={["Furnished","Semi-Furnished","Unfurnished"]}
          value={data.furnishing} onChange={(v) => updateData({ furnishing: v as any })} />
      </Field>

      {/* Parking + Lift */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Parking">
          <ToggleGroup options={["Covered","Open","Both","None"]}
            value={data.parking} onChange={(v) => updateData({ parking: v as any })} />
        </Field>
        <Field label="Power Backup">
          <ToggleGroup options={["Full","Partial","None"]}
            value={data.powerBackup} onChange={(v) => updateData({ powerBackup: v as any })} />
        </Field>
      </div>

      {/* Lift + Water */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Water Source">
          <SelectInput value={data.waterSource} onChange={(v) => updateData({ waterSource: v as any })}>
            <option value="">Select</option>
            <option value="Municipal">Municipal Supply</option>
            <option value="Borewell">Borewell</option>
            <option value="Both">Both</option>
          </SelectInput>
        </Field>
        <div className="flex items-end pb-1">
          <CheckToggle id="hasLift" checked={data.hasLift} onChange={(v) => updateData({ hasLift: v })}
            label="Lift / Elevator available" />
        </div>
      </div>

      {/* Construction status + Ownership */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Construction Status">
          <SelectInput value={data.constructionStatus} onChange={(v) => updateData({ constructionStatus: v as any })}>
            <option value="">Select</option>
            <option value="Ready to Move">Ready to Move</option>
            <option value="Under Construction">Under Construction</option>
            <option value="New Launch">New Launch</option>
          </SelectInput>
        </Field>
        <Field label="Ownership Type">
          <SelectInput value={data.ownershipType} onChange={(v) => updateData({ ownershipType: v as any })}>
            <option value="">Select</option>
            <option value="Freehold">Freehold</option>
            <option value="Leasehold">Leasehold</option>
            <option value="Co-operative Society">Co-operative Society</option>
          </SelectInput>
        </Field>
      </div>

      {/* RERA */}
      <Field label="RERA Registration Number" hint="Leave blank if not applicable">
        <input type="text" value={data.reraNumber} onChange={(e) => updateData({ reraNumber: e.target.value })}
          placeholder="e.g. RERA/TN/2024/001234"
          className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary" />
      </Field>
    </div>
  );
}

/* ─── Rental-specific form ───────────────────────────────────── */
function RentalDetails() {
  const { data, updateData } = useSellForm();
  return (
    <div className="space-y-6">
      {/* Beds + Baths */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Bedrooms *">
          <SelectInput value={data.bedrooms} onChange={(v) => updateData({ bedrooms: v })}>
            <option value="">Select</option>
            {["1 RK","1 BHK","2 BHK","3 BHK","4 BHK","5 BHK","6+ BHK"].map((n, i) =>
              <option key={n} value={String(i)}>{n}</option>
            )}
          </SelectInput>
        </Field>
        <Field label="Bathrooms">
          <SelectInput value={data.bathrooms} onChange={(v) => updateData({ bathrooms: v })}>
            <option value="">Select</option>
            {[1,2,3,4,5,"6+"].map(n => <option key={n} value={n}>{n}</option>)}
          </SelectInput>
        </Field>
      </div>

      {/* Floor + Total floors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Floor Number" hint="0 for Ground floor">
          <NumberInput value={data.floor} onChange={(v) => updateData({ floor: v })} placeholder="e.g. 2" />
        </Field>
        <Field label="Total Floors in Building">
          <NumberInput value={data.totalFloors} onChange={(v) => updateData({ totalFloors: v })} placeholder="e.g. 6" />
        </Field>
      </div>

      {/* Furnishing */}
      <Field label="Furnishing Status *">
        <ToggleGroup options={["Furnished","Semi-Furnished","Unfurnished"]}
          value={data.furnishing} onChange={(v) => updateData({ furnishing: v as any })} />
      </Field>

      {/* Facing + Age */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Facing Direction">
          <SelectInput value={data.facing} onChange={(v) => updateData({ facing: v })}>
            <option value="">Select</option>
            {["East","West","North","South","North-East","South-East","North-West","South-West"].map(d =>
              <option key={d} value={d}>{d}</option>
            )}
          </SelectInput>
        </Field>
        <Field label="Age of Property">
          <SelectInput value={data.age} onChange={(v) => updateData({ age: v })}>
            <option value="">Select</option>
            {["New Construction","0–1 Years","1–5 Years","5–10 Years","10+ Years"].map(a =>
              <option key={a} value={a}>{a}</option>
            )}
          </SelectInput>
        </Field>
      </div>

      {/* Parking + Power */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Parking">
          <ToggleGroup options={["Covered","Open","Both","None"]}
            value={data.parking} onChange={(v) => updateData({ parking: v as any })} />
        </Field>
        <Field label="Power Backup">
          <ToggleGroup options={["Full","Partial","None"]}
            value={data.powerBackup} onChange={(v) => updateData({ powerBackup: v as any })} />
        </Field>
      </div>

      {/* Water + Lift */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Water Source">
          <SelectInput value={data.waterSource} onChange={(v) => updateData({ waterSource: v as any })}>
            <option value="">Select</option>
            <option value="Municipal">Municipal Supply</option>
            <option value="Borewell">Borewell</option>
            <option value="Both">Both</option>
          </SelectInput>
        </Field>
        <div className="flex items-end pb-1">
          <CheckToggle id="hasLiftR" checked={data.hasLift} onChange={(v) => updateData({ hasLift: v })}
            label="Lift / Elevator available" />
        </div>
      </div>
    </div>
  );
}

/* ─── Amenities (type-aware) ─────────────────────────────────── */
const AMENITIES_BY_TYPE: Record<string, string[]> = {
  Plot: [
    "Park / Garden", "Gated Community", "Security", "CCTV", "Street Lights",
    "Underground Drainage", "Tar Road Access", "Playground", "Temple / Mosque / Church Nearby",
    "School Nearby", "Hospital Nearby", "Shopping Area Nearby",
  ],
  Villa: [
    "Gated Community", "Security / Guard", "CCTV", "Club House", "Swimming Pool",
    "Children's Play Area", "Park / Garden", "Gym / Fitness Centre", "Power Backup",
    "Water Softener", "Rainwater Harvesting", "Servant Room", "Visitor Parking",
    "Intercom", "School Nearby", "Hospital Nearby",
  ],
  Flat: [
    "Lift / Elevator", "Gated Community", "Security / Guard", "CCTV", "Club House",
    "Swimming Pool", "Gym / Fitness Centre", "Children's Play Area", "Park / Garden",
    "Power Backup", "Visitor Parking", "Intercom", "Rainwater Harvesting",
    "Water Softener", "Waste Management", "School Nearby", "Metro / Bus Stop Nearby",
  ],
  Rental: [
    "Furnished Kitchen", "Washing Machine", "Air Conditioner", "Geyser / Hot Water",
    "Refrigerator", "TV", "WiFi / Broadband", "Gated Community", "CCTV",
    "Security / Guard", "Lift / Elevator", "Power Backup", "Gym / Fitness Centre",
    "Swimming Pool", "Covered Parking", "Piped Gas", "Intercom",
  ],
};

function AmenitiesSection({ pt }: { pt: string }) {
  const { data, updateData } = useSellForm();
  const options = AMENITIES_BY_TYPE[pt] ?? [];
  if (!options.length) return null;

  const toggle = (a: string) => {
    const cur = data.amenities;
    updateData({ amenities: cur.includes(a) ? cur.filter((x) => x !== a) : [...cur, a] });
  };

  return (
    <div className="pt-6 border-t border-border mt-6">
      <h3 className="font-semibold text-foreground mb-3 text-sm">
        Amenities & Features
        {data.amenities.length > 0 && (
          <span className="ml-2 text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">
            {data.amenities.length} selected
          </span>
        )}
      </h3>
      <div className="flex flex-wrap gap-2">
        {options.map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => toggle(a)}
            className={`px-3 py-2 rounded-xl border text-sm font-medium transition-all ${
              data.amenities.includes(a)
                ? "bg-primary text-white border-primary"
                : "bg-white text-foreground border-border hover:border-primary"
            }`}
          >
            {a}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── wrapper ───────────────────────────────────────────────── */
export default function StepSpecificDetails() {
  const { data, nextStep, prevStep } = useSellForm();
  const { propertyType: pt } = data;

  const headings: Record<string, string> = {
    Plot: "Plot Particulars",
    Villa: "Villa / House Particulars",
    Flat: "Flat / Apartment Particulars",
    Rental: "Rental Property Particulars",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    nextStep();
  };

  return (
    <div className="max-w-2xl mx-auto animate-in slide-in-from-right fade-in">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-foreground mb-3">{headings[pt] ?? "Property Particulars"}</h2>
        <p className="text-muted">
          {pt === "Plot" && "Specify dimensions, approvals, and utility availability."}
          {pt === "Villa" && "Specify configuration, condition, parking, and amenities."}
          {pt === "Flat" && "Specify floor, configuration, furnishing, and facilities."}
          {pt === "Rental" && "Specify floor, configuration, furnishing, and available amenities."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-2">
        {pt === "Plot" && <PlotDetails />}
        {pt === "Villa" && <VillaDetails />}
        {pt === "Flat" && <FlatDetails />}
        {pt === "Rental" && <RentalDetails />}
        {pt && <AmenitiesSection pt={pt} />}

        <div className="flex items-center justify-between pt-8 border-t border-border mt-8">
          <button type="button" onClick={prevStep}
            className="text-muted hover:text-foreground font-semibold px-6 py-3 transition-colors">
            Back
          </button>
          <button type="submit"
            className="bg-primary text-white font-bold py-3.5 px-8 rounded-xl hover:bg-primary-dark transition-all shadow-sm">
            Continue
          </button>
        </div>
      </form>
    </div>
  );
}
