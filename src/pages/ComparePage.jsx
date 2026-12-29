import React from 'react';
import { Link } from 'react-router-dom';
import { Award } from 'lucide-react';
import { SCOOTERS, formatPrice } from '../data/scooters';
import { useStore } from '../context/StoreContext';

export default function ComparePage() {
  const { compare, toggleCompare, addToCart } = useStore();
  const selected = compare
    .map((id) => SCOOTERS.find((s) => s.id === id))
    .filter(Boolean)
    .slice(0, 3);

  const rows = [
    { label: 'Category', get: (s) => s.category },
    { label: 'Ex-Showroom Price', get: (s) => formatPrice(s.price), numeric: (s) => s.price, prefer: 'min' },
    { label: 'Certified Range', get: (s) => s.specs.rangeLabel, numeric: (s) => s.specs.rangeKm, prefer: 'max' },
    { label: 'Top Speed', get: (s) => `${s.specs.topSpeedKmh} km/h`, numeric: (s) => s.specs.topSpeedKmh, prefer: 'max' },
    { label: 'Motor Power', get: (s) => s.specs.motorPower, numeric: (s) => s.specs.motorKw, prefer: 'max' },
    { label: 'Battery Capacity', get: (s) => s.specs.batteryCapacity },
    { label: 'Charging Time', get: (s) => s.specs.chargingTime },
    { label: 'Weight', get: (s) => `${s.specs.weightKg} kg`, numeric: (s) => s.specs.weightKg, prefer: 'min' },
    { label: 'Brakes', get: (s) => s.specs.brakes },
    { label: 'Suspension', get: (s) => s.specs.suspension },
    { label: 'IP Rating', get: (s) => s.specs.waterRating },
    { label: 'Warranty', get: (s) => s.specs.warranty },
    { label: 'Smart App', get: (s) => s.specs.connectivity },
  ];

  const handleSelectChange = (oldId, newId) => {
    if (oldId === newId) return;
    toggleCompare(oldId);
    if (!compare.includes(newId)) toggleCompare(newId);
  };

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-8 border-b border-[#EBE4D9] pb-6 text-center">
        <span className="font-display text-[10px] font-bold tracking-[0.14em] uppercase text-[#9E6B40]">
          Side-by-Side Spec Matrix
        </span>
        <h1 className="mt-1 font-display text-[28px] sm:text-[36px] font-extrabold text-[#1C1A17]">
          Compare Models
        </h1>
        <p className="mt-1 text-[14px] text-[#5C5750]">
          Select up to 3 models — best-in-row specs are highlighted automatically.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap justify-center gap-2">
        {SCOOTERS.map((s) => {
          const active = compare.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => toggleCompare(s.id)}
              className={`rounded-[3px] border px-3 py-1.5 text-[11px] font-semibold transition ${
                active
                  ? 'border-[#1E2429] bg-[#1E2429] text-white'
                  : 'border-[#D6CFC3] bg-[#FCFBF9] text-[#5C5750] hover:border-[#9E6B40]'
              }`}
            >
              {s.name}
            </button>
          );
        })}
      </div>

      {selected.length === 0 ? (
        <div className="rounded-[6px] border border-[#D6CFC3] bg-[#F3EFE7]/50 p-12 text-center">
          <p className="font-display text-[16px] font-bold uppercase text-[#1C1A17]">
            Select scooters above to compare
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[6px] border border-[#D6CFC3] bg-white">
          <table className="w-full min-w-[660px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#D6CFC3] bg-[#F3EFE7]">
                <th className="sticky left-0 z-10 w-[136px] sm:w-[190px] bg-[#F3EFE7] p-3.5 sm:p-5 align-bottom font-display text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.08em] text-[#5C5750] shadow-[2px_0_8px_rgba(28,26,23,0.05)]">
                  Specification
                </th>
                {selected.map((s) => (
                  <th key={s.id} className="p-5 align-top">
                    <select
                      value={s.id}
                      onChange={(e) => handleSelectChange(s.id, e.target.value)}
                      className="mb-3 h-9 w-full rounded-[3px] border border-[#D6CFC3] bg-white px-2.5 text-[12px] font-semibold text-[#1C1A17]"
                    >
                      {SCOOTERS.map((opt) => (
                        <option key={opt.id} value={opt.id}>{opt.name}</option>
                      ))}
                    </select>
                    <Link to={`/scooter/${s.slug}`} className="block overflow-hidden rounded-[4px] bg-[#F3EFE7]">
                      <img src={s.colors[0].image} alt={s.name} className="aspect-[4/3] w-full object-cover" />
                    </Link>
                    <div className="mt-3 font-display text-[15px] font-extrabold text-[#1C1A17]">{s.name}</div>
                    <button
                      type="button"
                      onClick={() => addToCart(s, s.colors[0], 1, true)}
                      className="mt-2.5 h-9 w-full rounded-[3px] bg-[#1E2429] font-display text-[10px] font-bold tracking-[0.08em] uppercase text-white hover:bg-[#9E6B40]"
                    >
                      Add to Cart
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EBE4D9] text-[13px]">
              {rows.map((row) => {
                let bestVal = null;
                if (row.numeric && selected.length > 1) {
                  const vals = selected.map(row.numeric);
                  bestVal = row.prefer === 'max' ? Math.max(...vals) : Math.min(...vals);
                }
                return (
                  <tr key={row.label} className="hover:bg-[#FCFBF9]">
                    <th className="sticky left-0 z-10 bg-white px-3.5 sm:px-5 py-3.5 text-[12px] sm:text-[13px] font-semibold text-[#5C5750] shadow-[2px_0_8px_rgba(28,26,23,0.05)]">
                      {row.label}
                    </th>
                    {selected.map((s) => {
                      const isBest =
                        bestVal !== null &&
                        row.numeric(s) === bestVal &&
                        selected.some((x) => row.numeric(x) !== bestVal);
                      return (
                        <td
                          key={s.id}
                          className={`px-5 py-3.5 tabular-nums ${
                            isBest ? 'bg-[#F3EFE7] font-bold text-[#1C1A17]' : 'font-medium text-[#1C1A17]'
                          }`}
                        >
                          <span className="inline-flex items-center gap-1.5">
                            {row.get(s)}
                            {isBest && (
                              <span className="inline-flex items-center gap-0.5 rounded-[2px] bg-[#9E6B40] px-1.5 py-0.5 font-display text-[9px] font-bold uppercase text-white">
                                <Award className="h-2.5 w-2.5" /> Best
                              </span>
                            )}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
