import React, { useMemo, useState } from 'react';
import { Calculator, Leaf, Zap } from 'lucide-react';
import { formatPrice } from '../data/scooters';

export default function SavingsCalculator({ defaultPrice = 139999 }) {
  const [dailyKm, setDailyKm] = useState(32);
  const [months, setMonths] = useState(24);
  const [scooterPrice, setScooterPrice] = useState(defaultPrice);

  const metrics = useMemo(() => {
    const monthlyKm = dailyKm * 28;
    const annualKm = monthlyKm * 12;
    const petrolMonthly = (monthlyKm / 42) * 105; // ₹105/L petrol
    const evMonthly = (monthlyKm / 38) * 8; // ₹8/kWh home charging
    const monthlySavings = Math.max(0, Math.round(petrolMonthly - evMonthly));
    const annualSavings = monthlySavings * 12;
    const co2SavedKg = Math.round(annualKm * 0.055);
    const downPayment = Math.round(scooterPrice * 0.15);
    const principal = scooterPrice - downPayment;
    const monthlyRate = 0.089 / 12;
    const emi = Math.round(
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1)
    );
    return { monthlySavings, annualSavings, co2SavedKg, emi, downPayment };
  }, [dailyKm, months, scooterPrice]);

  return (
    <div className="rounded-[6px] border border-[#D6CFC3] bg-[#FCFBF9] p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 font-display text-[10px] font-bold tracking-[0.14em] uppercase text-[#9E6B40]">
              <Calculator className="h-3.5 w-3.5" /> Petrol vs EV Savings &amp; EMI (₹)
            </span>
            <h2 className="mt-1.5 font-display text-[22px] sm:text-[26px] font-extrabold tracking-[0.02em] uppercase text-[#1C1A17]">
              See What Going Electric Saves
            </h2>
          </div>

          <div className="space-y-5">
            <div>
              <div className="mb-2 flex justify-between text-[13px]">
                <span className="font-medium text-[#5C5750]">Daily commute distance</span>
                <span className="font-display font-bold text-[#1C1A17] tabular-nums">{dailyKm} km / day</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={dailyKm}
                onChange={(e) => setDailyKm(Number(e.target.value))}
                className="ev-slider w-full"
              />
            </div>

            <div>
              <div className="mb-2 flex justify-between text-[13px]">
                <span className="font-medium text-[#5C5750]">Scooter ex-showroom price</span>
                <span className="font-display font-bold text-[#1C1A17] tabular-nums">{formatPrice(scooterPrice)}</span>
              </div>
              <input
                type="range"
                min="89999"
                max="179999"
                step="5000"
                value={scooterPrice}
                onChange={(e) => setScooterPrice(Number(e.target.value))}
                className="ev-slider w-full"
              />
            </div>

            <div>
              <div className="mb-2 flex justify-between text-[13px]">
                <span className="font-medium text-[#5C5750]">Loan tenure (8.9% APR · 15% down)</span>
                <span className="font-display font-bold text-[#1C1A17] tabular-nums">{months} months</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {[12, 24, 36, 48].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMonths(m)}
                    className={`h-9 rounded-[3px] border px-4 font-display text-[11px] font-bold tracking-[0.06em] tabular-nums transition ${
                      months === m
                        ? 'border-[#9E6B40] bg-[#9E6B40] text-white'
                        : 'border-[#D6CFC3] bg-white text-[#1C1A17] hover:border-[#1C1A17]'
                    }`}
                  >
                    {m} mo
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <div className="rounded-[5px] border border-[#D6CFC3] bg-[#F3EFE7] p-5">
            <div className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#5C5750]">
              Estimated Monthly EMI
            </div>
            <div className="mt-1 font-display text-[30px] font-extrabold text-[#1C1A17] tabular-nums">
              {formatPrice(metrics.emi)}
              <span className="ml-1 text-[13px] font-medium text-[#5C5750]">/mo</span>
            </div>
            <div className="mt-1 text-[12px] text-[#5C5750] tabular-nums">
              Down payment: {formatPrice(metrics.downPayment)} · Saves {formatPrice(metrics.monthlySavings)}/mo vs petrol
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[5px] border border-[#D6CFC3] bg-white p-4">
              <Zap className="h-4 w-4 text-[#9E6B40]" />
              <div className="mt-2 font-display text-[19px] font-extrabold text-[#1C1A17] tabular-nums">
                {formatPrice(metrics.annualSavings)}
              </div>
              <div className="text-[11px] text-[#5C5750]">Annual fuel savings</div>
            </div>
            <div className="rounded-[5px] border border-[#D6CFC3] bg-white p-4">
              <Leaf className="h-4 w-4 text-[#7A8570]" />
              <div className="mt-2 font-display text-[19px] font-extrabold text-[#1C1A17] tabular-nums">
                {metrics.co2SavedKg} kg
              </div>
              <div className="text-[11px] text-[#5C5750]">CO₂ avoided / yr</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
