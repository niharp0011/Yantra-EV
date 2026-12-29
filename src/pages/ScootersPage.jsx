import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { SCOOTERS, formatPrice } from '../data/scooters';
import ScooterCard from '../components/ScooterCard';
import SkeletonCard from '../components/SkeletonCard';

const ITEMS_PER_PAGE = 6;
const CATEGORIES = ['All', 'City', 'Sport', 'Long-Range', 'Heritage'];
const BATTERIES = ['All', 'Removable Li-Ion', 'Dual Swappable Li-Ion', 'LFP Long-Life'];
const COLORS = [
  'All',
  'Pearl White',
  'Obsidian Slate',
  'Bronze Khaki',
  'Sage Olive',
  'Cognac Copper',
  'Mist Silver',
  'Noir & Cognac Gold',
];

export default function ScootersPage() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('search') || '';

  const [search, setSearch] = useState(initialQuery);
  const [category, setCategory] = useState('All');
  const [battery, setBattery] = useState('All');
  const [color, setColor] = useState('All');
  const [maxPrice, setMaxPrice] = useState(185000);
  const [minRange, setMinRange] = useState(85);
  const [sortBy, setSortBy] = useState('featured');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSearch(searchParams.get('search') || '');
  }, [searchParams]);

  // Brief realistic loading skeleton when filters or page change
  const triggerFilterTransition = (fn) => {
    setLoading(true);
    fn();
    setTimeout(() => setLoading(false), 180);
  };

  const filtered = useMemo(() => {
    let list = [...SCOOTERS];
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.tagline.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q)
      );
    }
    if (category !== 'All') list = list.filter((s) => s.category === category);
    if (battery !== 'All') list = list.filter((s) => s.batteryType === battery);
    if (color !== 'All') list = list.filter((s) => s.colors.some((c) => c.name === color));
    list = list.filter((s) => s.price <= maxPrice && s.specs.rangeKm >= minRange);

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'range-desc':
        list.sort((a, b) => b.specs.rangeKm - a.specs.rangeKm);
        break;
      case 'bestseller':
        list.sort((a, b) => (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0) || b.reviewCount - a.reviewCount);
        break;
      default:
        break;
    }
    return list;
  }, [search, category, battery, color, maxPrice, minRange, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const resetFilters = () => {
    triggerFilterTransition(() => {
      setSearch('');
      setCategory('All');
      setBattery('All');
      setColor('All');
      setMaxPrice(185000);
      setMinRange(85);
      setSortBy('featured');
      setPage(1);
    });
  };

  const changePage = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-8 border-b border-[#EBE4D9] pb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-display text-[10px] font-bold tracking-[0.14em] uppercase text-[#9E6B40]">
            Complete Lineup
          </span>
          <h1 className="mt-1 font-display text-[28px] sm:text-[34px] font-extrabold tracking-[0.02em] uppercase text-[#1C1A17]">
            All Electric Scooters
          </h1>
          <p className="mt-1 text-[14px] text-[#5C5750] tabular-nums">
            Showing {paginated.length} of {filtered.length} models
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex lg:hidden h-10 items-center gap-2 rounded-[3px] border border-[#1E2429] bg-[#FCFBF9] px-4 font-display text-[11px] font-bold tracking-[0.06em] uppercase text-[#1E2429]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
          </button>
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Filter by name..."
            className="h-10 flex-1 sm:flex-none rounded-[3px] border border-[#D6CFC3] bg-white px-3.5 text-[13px] focus:border-[#9E6B40] focus:outline-none"
          />
          <select
            value={sortBy}
            onChange={(e) => triggerFilterTransition(() => setSortBy(e.target.value))}
            aria-label="Sort scooters"
            className="h-10 rounded-[3px] border border-[#D6CFC3] bg-white px-3 text-[13px] font-medium text-[#1C1A17] focus:border-[#9E6B40] focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="bestseller">Best Selling</option>
            <option value="range-desc">Highest Range</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-[88px] rounded-[6px] border border-[#D6CFC3] bg-[#F3EFE7]/60 p-5 space-y-6">
            <div className="flex items-center justify-between border-b border-[#D6CFC3] pb-3">
              <span className="inline-flex items-center gap-2 font-display text-[12px] font-bold tracking-[0.08em] uppercase text-[#1C1A17]">
                <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
              </span>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9E6B40] hover:text-[#855732]"
              >
                <RotateCcw className="h-3 w-3" /> Reset
              </button>
            </div>

            <div>
              <h3 className="mb-2.5 font-display text-[11px] font-bold tracking-[0.1em] uppercase text-[#1C1A17]">
                Category
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => triggerFilterTransition(() => { setCategory(cat); setPage(1); })}
                    className={`rounded-[3px] border px-2.5 py-1.5 text-[11px] font-semibold transition ${
                      category === cat
                        ? 'border-[#9E6B40] bg-[#9E6B40] text-white'
                        : 'border-[#D6CFC3] bg-[#FCFBF9] text-[#5C5750] hover:border-[#1C1A17] hover:text-[#1C1A17]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-[12px]">
                <span className="font-display font-bold uppercase tracking-[0.08em] text-[#1C1A17]">
                  Max Price
                </span>
                <span className="font-semibold tabular-nums text-[#9E6B40]">{formatPrice(maxPrice)}</span>
              </div>
              <input
                type="range"
                min="90000"
                max="185000"
                step="5000"
                value={maxPrice}
                onChange={(e) => { setMaxPrice(Number(e.target.value)); setPage(1); }}
                className="ev-slider w-full"
              />
            </div>

            <div>
              <div className="mb-2 flex justify-between text-[12px]">
                <span className="font-display font-bold uppercase tracking-[0.08em] text-[#1C1A17]">
                  Min Range
                </span>
                <span className="font-semibold tabular-nums text-[#9E6B40]">{minRange} km+</span>
              </div>
              <input
                type="range"
                min="70"
                max="160"
                step="5"
                value={minRange}
                onChange={(e) => { setMinRange(Number(e.target.value)); setPage(1); }}
                className="ev-slider w-full"
              />
            </div>

            <div>
              <h3 className="mb-2 font-display text-[11px] font-bold tracking-[0.1em] uppercase text-[#1C1A17]">
                Battery Architecture
              </h3>
              <select
                value={battery}
                onChange={(e) => triggerFilterTransition(() => { setBattery(e.target.value); setPage(1); })}
                className="h-9 w-full rounded-[3px] border border-[#D6CFC3] bg-white px-2.5 text-[12px] text-[#1C1A17]"
              >
                {BATTERIES.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div>
              <h3 className="mb-2 font-display text-[11px] font-bold tracking-[0.1em] uppercase text-[#1C1A17]">
                Color Finish
              </h3>
              <select
                value={color}
                onChange={(e) => triggerFilterTransition(() => { setColor(e.target.value); setPage(1); })}
                className="h-9 w-full rounded-[3px] border border-[#D6CFC3] bg-white px-2.5 text-[12px] text-[#1C1A17]"
              >
                {COLORS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
        </aside>

        {/* Product Grid + Pagination */}
        <div className="lg:col-span-9">
          {loading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : paginated.length === 0 ? (
            <div className="rounded-[6px] border border-[#D6CFC3] bg-[#F3EFE7]/50 p-12 text-center">
              <p className="font-display text-[16px] font-bold uppercase text-[#1C1A17]">
                No scooters match your filters
              </p>
              <p className="mt-1 text-[13px] text-[#5C5750]">
                Try widening your price or minimum range slider.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 h-10 rounded-[3px] bg-[#9E6B40] px-5 font-display text-[11px] font-bold tracking-[0.08em] uppercase text-white"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {paginated.map((scooter, idx) => (
                <ScooterCard key={scooter.id} scooter={scooter} index={idx} />
              ))}
            </div>
          )}

          {/* Working Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Scooter catalog pagination"
              className="mt-10 flex flex-wrap items-center justify-center gap-2 border-t border-[#EBE4D9] pt-8"
            >
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => changePage(currentPage - 1)}
                className="inline-flex h-10 items-center gap-1 rounded-[3px] border border-[#D6CFC3] bg-[#FCFBF9] px-3 text-[12px] font-semibold text-[#1C1A17] transition hover:border-[#1C1A17] disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" /> Prev
              </button>
              {Array.from({ length: totalPages }).map((_, i) => {
                const p = i + 1;
                const active = p === currentPage;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => changePage(p)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex h-10 w-10 items-center justify-center rounded-[3px] font-display text-[12px] font-bold tabular-nums transition ${
                      active
                        ? 'bg-[#9E6B40] text-white'
                        : 'border border-[#D6CFC3] bg-[#FCFBF9] text-[#1C1A17] hover:border-[#1C1A17]'
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => changePage(currentPage + 1)}
                className="inline-flex h-10 items-center gap-1 rounded-[3px] border border-[#D6CFC3] bg-[#FCFBF9] px-3 text-[12px] font-semibold text-[#1C1A17] transition hover:border-[#1C1A17] disabled:opacity-40"
              >
                Next <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </nav>
          )}
        </div>
      </div>

      {/* Mobile Slide-Up Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-50 bg-[#1C1A17]/45 backdrop-blur-[2px] lg:hidden"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-[14px] border-t border-[#D6CFC3] bg-[#FCFBF9] p-6 shadow-2xl lg:hidden"
            >
              <div className="mb-5 flex items-center justify-between border-b border-[#EBE4D9] pb-3">
                <span className="font-display text-[14px] font-extrabold uppercase text-[#1C1A17]">
                  Filter Scooters
                </span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="flex h-9 w-9 items-center justify-center rounded-[4px] hover:bg-[#F3EFE7]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="space-y-5">
                <div>
                  <h3 className="mb-2 font-display text-[11px] font-bold uppercase text-[#1C1A17]">Category</h3>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => { setCategory(cat); setPage(1); }}
                        className={`rounded-[3px] border px-3 py-2 text-[12px] font-semibold ${
                          category === cat ? 'border-[#9E6B40] bg-[#9E6B40] text-white' : 'border-[#D6CFC3] bg-white text-[#5C5750]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-[12px]">
                    <span className="font-display font-bold uppercase text-[#1C1A17]">Max Price</span>
                    <span className="font-semibold tabular-nums text-[#9E6B40]">{formatPrice(maxPrice)}</span>
                  </div>
                  <input type="range" min="90000" max="185000" step="5000" value={maxPrice} onChange={(e) => { setMaxPrice(Number(e.target.value)); setPage(1); }} className="ev-slider w-full" />
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-[12px]">
                    <span className="font-display font-bold uppercase text-[#1C1A17]">Min Range</span>
                    <span className="font-semibold tabular-nums text-[#9E6B40]">{minRange} km+</span>
                  </div>
                  <input type="range" min="70" max="160" step="5" value={minRange} onChange={(e) => { setMinRange(Number(e.target.value)); setPage(1); }} className="ev-slider w-full" />
                </div>
                <select value={battery} onChange={(e) => { setBattery(e.target.value); setPage(1); }} className="h-11 w-full rounded-[3px] border border-[#D6CFC3] bg-white px-3 text-[13px]">
                  {BATTERIES.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
                <select value={color} onChange={(e) => { setColor(e.target.value); setPage(1); }} className="h-11 w-full rounded-[3px] border border-[#D6CFC3] bg-white px-3 text-[13px]">
                  {COLORS.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="mt-6 flex gap-3">
                <button type="button" onClick={resetFilters} className="h-11 flex-1 rounded-[3px] border border-[#1C1A17] font-display text-[11px] font-bold uppercase">
                  Reset
                </button>
                <button type="button" onClick={() => setMobileFiltersOpen(false)} className="h-11 flex-1 rounded-[3px] bg-[#9E6B40] font-display text-[11px] font-bold uppercase text-white">
                  Show {filtered.length} Models
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
