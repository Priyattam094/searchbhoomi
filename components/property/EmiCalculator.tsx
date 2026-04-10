"use client";

import { useState, useMemo } from "react";
import { Calculator } from "lucide-react";

interface EmiCalculatorProps {
  propertyPrice: number;
}

export default function EmiCalculator({ propertyPrice }: EmiCalculatorProps) {
  const defaultLoan = Math.round(propertyPrice * 0.8);
  const [loanAmount, setLoanAmount] = useState(defaultLoan);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const { emi, totalPayment, totalInterest } = useMemo(() => {
    const p = loanAmount;
    const r = interestRate / 12 / 100;
    const n = tenure * 12;
    if (r === 0) return { emi: p / n, totalPayment: p, totalInterest: 0 };
    const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = emi * n;
    const totalInterest = totalPayment - p;
    return { emi, totalPayment, totalInterest };
  }, [loanAmount, interestRate, tenure]);

  const fmt = (n: number) => {
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
    if (n >= 100000) return `₹${(n / 100000).toFixed(2)} Lac`;
    return `₹${Math.round(n).toLocaleString("en-IN")}`;
  };

  return (
    <div className="bg-white rounded-3xl p-8 border border-border shadow-sm mb-10">
      <h2 className="text-2xl font-bold text-foreground mb-2 flex items-center gap-3">
        <Calculator className="w-6 h-6 text-primary" /> EMI Calculator
      </h2>
      <p className="text-muted text-sm mb-6">Estimate your monthly home loan EMI</p>

      <div className="space-y-6">
        {/* Loan Amount */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-foreground">Loan Amount</label>
            <span className="text-primary font-bold text-sm">{fmt(loanAmount)}</span>
          </div>
          <input
            type="range"
            min={500000}
            max={propertyPrice}
            step={100000}
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <div className="flex justify-between text-xs text-muted mt-1">
            <span>₹5 Lac</span>
            <span>{fmt(propertyPrice)}</span>
          </div>
        </div>

        {/* Interest Rate */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-foreground">Interest Rate (p.a.)</label>
            <span className="text-primary font-bold text-sm">{interestRate}%</span>
          </div>
          <input
            type="range"
            min={6}
            max={15}
            step={0.1}
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <div className="flex justify-between text-xs text-muted mt-1">
            <span>6%</span>
            <span>15%</span>
          </div>
        </div>

        {/* Tenure */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-semibold text-foreground">Loan Tenure</label>
            <span className="text-primary font-bold text-sm">{tenure} Years</span>
          </div>
          <input
            type="range"
            min={1}
            max={30}
            step={1}
            value={tenure}
            onChange={(e) => setTenure(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <div className="flex justify-between text-xs text-muted mt-1">
            <span>1 yr</span>
            <span>30 yrs</span>
          </div>
        </div>
      </div>

      {/* Result */}
      <div className="mt-6 bg-primary/5 rounded-2xl p-5 border border-primary/20">
        <p className="text-sm text-muted mb-1">Monthly EMI</p>
        <p className="text-4xl font-extrabold text-primary mb-4">{fmt(emi)}<span className="text-base font-normal text-muted">/mo</span></p>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-primary/20">
          <div>
            <p className="text-xs text-muted mb-1">Total Amount Payable</p>
            <p className="font-bold text-foreground">{fmt(totalPayment)}</p>
          </div>
          <div>
            <p className="text-xs text-muted mb-1">Total Interest</p>
            <p className="font-bold text-foreground">{fmt(totalInterest)}</p>
          </div>
          <div>
            <p className="text-xs text-muted mb-1">Down Payment (20%)</p>
            <p className="font-bold text-foreground">{fmt(propertyPrice - loanAmount)}</p>
          </div>
          <div>
            <p className="text-xs text-muted mb-1">Loan-to-Value</p>
            <p className="font-bold text-foreground">{Math.round((loanAmount / propertyPrice) * 100)}%</p>
          </div>
        </div>
      </div>

      <p className="text-xs text-muted mt-3">* EMI is indicative. Actual rates may vary by lender.</p>
    </div>
  );
}
