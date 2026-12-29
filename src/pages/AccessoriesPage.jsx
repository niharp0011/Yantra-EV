import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { ACCESSORIES, formatPrice } from '../data/scooters';
import { useStore } from '../context/StoreContext';
import AccessoryVisual from '../components/AccessoryVisual';

const CATS = ['All', 'Helmets', 'Chargers', 'Safety', 'Styling'];
const PER_PAGE = 6;

export default function AccessoriesPage() {
  const { addAccessoryToCart } = useStore();
  const [cat, setCat] = useState('All');
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () => (cat === 'All' ? ACCESSORIES : ACCESSORIES.filter((a) => a.category === cat)),
    [cat]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const items = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-8 flex flex-col gap-4 border-b border-[#EBE4D9] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-display text-[10px] font-bold tracking-[0.14em] uppercase text-[#9E6B40]">
            Official Store
          </span>
          <h1 className="mt-1 font-display text-[28px] sm:text-[34px] font-extrabold uppercase text-[#1C1A17]">
            Accessories &amp; Parts
          </h1>
          <p className="mt-1 text-[14px] text-[#5C5750]">
            Color-matched helmets, fast home wall chargers, guards, and genuine OEM EV parts.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setCat(c);
                setPage(1);
              }}
              className={`h-9 rounded-[3px] border px-3.5 font-display text-[11px] font-bold tracking-[0.06em] uppercase transition ${
                cat === c
                  ? 'border-[#1E2429] bg-[#1E2429] text-white'
                  : 'border-[#D6CFC3] bg-[#FCFBF9] text-[#5C5750] hover:border-[#9E6B40]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((acc, i) => (
          <motion.article
            key={acc.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -5 }}
            className="group flex flex-col rounded-[6px] border border-[#D6CFC3] bg-[#FCFBF9] p-4 transition-shadow hover:border-[#9E6B40]/80 hover:shadow-[0_14px_30px_rgba(28,26,23,0.08)]"
          >
            <div className="relative overflow-hidden rounded-[4px]">
              <AccessoryVisual type={acc.visual} />
              <span className="absolute left-3 top-3 rounded-[2px] border border-[#D6CFC3] bg-[#FCFBF9]/92 px-2 py-0.5 font-display text-[9px] font-bold tracking-[0.1em] uppercase text-[#1C1A17]">
                {acc.badge}
              </span>
            </div>
            <div className="mt-4 flex flex-1 flex-col">
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-display text-[15px] font-extrabold text-[#1C1A17] transition-colors group-hover:text-[#9E6B40]">{acc.name}</h2>
                <span className="font-display text-[15px] font-bold text-[#1C1A17] tabular-nums">
                  {formatPrice(acc.price)}
                </span>
              </div>
              <div className="mt-0.5 text-[11px] font-medium text-[#9E6B40]">
                {acc.category} · {acc.color}
              </div>
              <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[#5C5750]">{acc.desc}</p>
              <button
                type="button"
                onClick={() => addAccessoryToCart(acc, 1, true)}
                className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-[3px] bg-[#9E6B40] font-display text-[11px] font-bold tracking-[0.08em] uppercase text-white transition hover:bg-[#855732]"
              >
                <ShoppingBag className="h-3.5 w-3.5" /> Add to Cart
              </button>
            </div>
          </motion.article>
        ))}
      </div>

      {totalPages > 1 && (
        <nav className="mt-10 flex items-center justify-center gap-2 border-t border-[#EBE4D9] pt-8">
          <button
            type="button"
            disabled={current === 1}
            onClick={() => {
              setPage(current - 1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex h-9 items-center gap-1 rounded-[3px] border border-[#D6CFC3] bg-white px-3 text-[12px] font-semibold disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" /> Prev
          </button>
          {Array.from({ length: totalPages }).map((_, i) => {
            const p = i + 1;
            return (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setPage(p);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`h-9 w-9 rounded-[3px] font-display text-[12px] font-bold tabular-nums ${
                  p === current ? 'bg-[#9E6B40] text-white' : 'border border-[#D6CFC3] bg-white text-[#1C1A17]'
                }`}
              >
                {p}
              </button>
            );
          })}
          <button
            type="button"
            disabled={current === totalPages}
            onClick={() => {
              setPage(current + 1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex h-9 items-center gap-1 rounded-[3px] border border-[#D6CFC3] bg-white px-3 text-[12px] font-semibold disabled:opacity-40"
          >
            Next <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </nav>
      )}
    </div>
  );
}
