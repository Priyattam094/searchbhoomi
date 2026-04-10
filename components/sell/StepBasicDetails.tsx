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

function Input({ value, onChange, placeholder, type = "text", required = false, min }: {
  value: string; onChange: (v: string) => void; placeholder?: string;
  type?: string; required?: boolean; min?: string;
}) {
  return (
    <input type={type} required={required} min={min} value={value} onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
  );
}

function PriceInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div className="relative">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted font-medium">₹</span>
      <input type="number" required min="0" value={value} onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white border border-border pl-10 pr-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
    </div>
  );
}


function ToggleGroup({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(o => (
        <button key={o} type="button" onClick={() => onChange(o)}
          className={`px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all ${value === o ? "bg-primary text-white border-primary" : "bg-white text-foreground border-border hover:border-primary"}`}>
          {o}
        </button>
      ))}
    </div>
  );
}

/* ─── main component ────────────────────────────────────────────── */
export default function StepBasicDetails() {
  const { data, updateData, nextStep, prevStep } = useSellForm();
  const { propertyType: pt } = data;

  const isPlot = pt === "Plot";
  const isVilla = pt === "Villa";
  const isFlat = pt === "Flat";
  const isRental = pt === "Rental";

  const heading: Record<string, string> = {
    Plot: "Plot / Land Details",
    Villa: "Villa / House Details",
    Flat: "Flat / Apartment Details",
    Rental: "Rental Property Details",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    nextStep();
  };

  return (
    <div className="max-w-2xl mx-auto animate-in slide-in-from-right fade-in">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-foreground mb-3">{heading[pt] ?? "Basic Details"}</h2>
        <p className="text-muted">
          {isPlot && "Provide plot area, pricing and a short description."}
          {isVilla && "Provide built-up area, plot area, price and description."}
          {isFlat && "Provide carpet & built-up area, price and description."}
          {isRental && "Set rent, deposit, availability and description."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* ── Title ── */}
        <Field label="Property Title *">
          <Input
            value={data.title} required
            onChange={(v) => updateData({ title: v })}
            placeholder={
              isPlot ? "e.g. 1200 sq.yd DTCP Approved Plot in OMR Chennai"
              : isVilla ? "e.g. 3 BHK Independent Villa with Garden in Coimbatore"
              : isFlat ? "e.g. Spacious 2 BHK Flat near Velachery Metro, Chennai"
              : "e.g. Furnished 2 BHK Flat for Rent in T. Nagar"
            }
          />
        </Field>

        {/* ── Plot: area unit + price ── */}
        {isPlot && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Field label="Plot Area (sq.yards) *">
              <Input value={data.plotArea} required type="number" placeholder="e.g. 200"
                onChange={(v) => updateData({ plotArea: v })} />
            </Field>
            <Field label="Sale Price (₹) *">
              <PriceInput value={data.price} onChange={(v) => updateData({ price: v })} placeholder="e.g. 3500000" />
            </Field>
          </div>
        )}

        {/* ── Villa: BUA + Plot area + price ── */}
        {isVilla && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Field label="Built-up Area (sq.ft) *">
              <Input value={data.area} required type="number" placeholder="e.g. 2400"
                onChange={(v) => updateData({ area: v })} />
            </Field>
            <Field label="Plot / Land Area (sq.yd)" hint="Area of the land the villa sits on">
              <Input value={data.plotArea} type="number" placeholder="e.g. 250"
                onChange={(v) => updateData({ plotArea: v })} />
            </Field>
            <Field label="Carpet Area (sq.ft)" hint="Usable area inside walls">
              <Input value={data.carpetArea} type="number" placeholder="e.g. 1800"
                onChange={(v) => updateData({ carpetArea: v })} />
            </Field>
            <Field label="Sale Price (₹) *">
              <PriceInput value={data.price} onChange={(v) => updateData({ price: v })} placeholder="e.g. 12500000" />
            </Field>
          </div>
        )}

        {/* ── Flat: carpet + BUA + price + maintenance ── */}
        {isFlat && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Field label="Carpet Area (sq.ft) *" hint="Usable area inside walls">
              <Input value={data.carpetArea} required type="number" placeholder="e.g. 950"
                onChange={(v) => updateData({ carpetArea: v })} />
            </Field>
            <Field label="Built-up Area (sq.ft)">
              <Input value={data.area} type="number" placeholder="e.g. 1100"
                onChange={(v) => updateData({ area: v })} />
            </Field>
            <Field label="Sale Price (₹) *">
              <PriceInput value={data.price} onChange={(v) => updateData({ price: v })} placeholder="e.g. 7500000" />
            </Field>
            <Field label="Monthly Maintenance (₹)">
              <Input value={data.maintenanceCharge} type="number" placeholder="e.g. 3000"
                onChange={(v) => updateData({ maintenanceCharge: v })} />
            </Field>
          </div>
        )}

        {/* ── Rental: rent + deposit + carpet + BUA + maintenance ── */}
        {isRental && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Field label="Monthly Rent (₹) *">
                <PriceInput value={data.price} onChange={(v) => updateData({ price: v })} placeholder="e.g. 22000" />
              </Field>
              <Field label="Security Deposit (₹)">
                <PriceInput value={data.securityDeposit}
                  onChange={(v) => updateData({ securityDeposit: v })} placeholder="e.g. 66000" />
              </Field>
              <Field label="Carpet Area (sq.ft)" hint="Usable area inside walls">
                <Input value={data.carpetArea} type="number" placeholder="e.g. 850"
                  onChange={(v) => updateData({ carpetArea: v })} />
              </Field>
              <Field label="Built-up Area (sq.ft)">
                <Input value={data.area} type="number" placeholder="e.g. 1000"
                  onChange={(v) => updateData({ area: v })} />
              </Field>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Field label="Available From">
                <Input value={data.availableFrom} type="date" min={new Date().toISOString().split("T")[0]}
                  onChange={(v) => updateData({ availableFrom: v })} />
              </Field>
              <Field label="Monthly Maintenance (₹)">
                <Input value={data.maintenanceCharge} type="number" placeholder="e.g. 1500"
                  onChange={(v) => updateData({ maintenanceCharge: v })} />
              </Field>
            </div>

            <Field label="Preferred Tenant">
              <ToggleGroup
                options={["Family", "Bachelor", "Any"]}
                value={data.tenantPreference}
                onChange={(v) => updateData({ tenantPreference: v as any })}
              />
            </Field>

            <div className="flex items-center gap-3 p-4 bg-background rounded-xl border border-border">
              <input type="checkbox" id="petFriendly" checked={data.isPetFriendly}
                onChange={(e) => updateData({ isPetFriendly: e.target.checked })}
                className="w-5 h-5 rounded border-border text-primary focus:ring-primary cursor-pointer" />
              <label htmlFor="petFriendly" className="text-sm font-semibold text-foreground cursor-pointer">
                Pet Friendly Property
              </label>
            </div>
          </>
        )}

        {/* ── Transaction type (non-rental, non-plot) ── */}
        {!isPlot && !isRental && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Field label="Transaction Type">
              <ToggleGroup options={["New Property", "Resale"]} value={data.transactionType}
                onChange={(v) => updateData({ transactionType: v as any })} />
            </Field>
            <Field label="I am selling as">
              <ToggleGroup options={["Owner", "Agent", "Builder"]} value={data.sellerRole}
                onChange={(v) => updateData({ sellerRole: v as any })} />
            </Field>
          </div>
        )}

        {/* ── Plot: zone type + transaction ── */}
        {isPlot && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Field label="Zone Type">
              <ToggleGroup
                options={["Residential", "Commercial", "Agricultural", "Industrial"]}
                value={data.zoneType}
                onChange={(v) => updateData({ zoneType: v as any })}
              />
            </Field>
            <Field label="I am selling as">
              <ToggleGroup options={["Owner", "Agent", "Builder"]} value={data.sellerRole}
                onChange={(v) => updateData({ sellerRole: v as any })} />
            </Field>
          </div>
        )}

        {/* ── Rental: seller role ── */}
        {isRental && (
          <Field label="I am listing as">
            <ToggleGroup options={["Owner", "Agent"]} value={data.sellerRole}
              onChange={(v) => updateData({ sellerRole: v as any })} />
          </Field>
        )}

        {/* ── Description ── */}
        <Field label="Description *">
          <textarea required rows={5} value={data.description}
            onChange={(e) => updateData({ description: e.target.value })}
            placeholder={
              isPlot ? "Mention approvals, road access, nearby landmarks, development potential..."
              : isVilla ? "Describe the villa layout, garden, parking, proximity to schools/hospitals..."
              : isFlat ? "Describe the apartment, society amenities, nearby metro/IT parks..."
              : "Describe the house, furnishings, accessibility, landlord contact timings..."
            }
            className="w-full bg-white border border-border px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none" />
        </Field>

        <div className="flex items-center justify-between pt-6 border-t border-border mt-8">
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
