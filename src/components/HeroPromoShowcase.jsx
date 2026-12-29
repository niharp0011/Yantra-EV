import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Percent, Sparkles } from 'lucide-react';
import { IMG, formatPrice } from '../data/scooters';

const SLIDES = [
  {
    id: 'slide-m1',
    badge: 'SAVE ₹10,000 · FLAGSHIP',
    coupon: 'EVSAVE10',
    title: 'VOLT Model 1',
    subtitle: 'Pearl White · 115 km IDC · Removable Li-Ion',
    price: 114999,
    mrp: 124999,
    off: '8% OFF',
    image: IMG.white,
    href: '/scooter/model-1',
    bg: 'from-[#F3EFE7] to-[#E6DEC9]',
    dark: false,
  },
  {
    id: 'slide-ms',
    badge: '₹10,000 OFF · BEST SELLER',
    coupon: 'GREEN5000',
    title: 'VOLT Model S',
    subtitle: 'Matte Dark Slate · 140 km IDC · 95 km/h',
    price: 139999,
    mrp: 149999,
    off: '7% OFF',
    image: IMG.slate,
    href: '/scooter/model-s',
    bg: 'from-[#2A3137] to-[#171C20]',
    dark: true,
  },
  {
    id: 'slide-mx',
    badge: 'SAVE ₹15,000 · LONG RANGE',
    coupon: 'GREEN5000',
    title: 'VOLT Model X',
    subtitle: 'Bronze-Khaki · 160 km IDC · LFP Battery',
    price: 159999,
    mrp: 174999,
    off: '9% OFF',
    image: IMG.bronze,
    href: '/scooter/model-x',
    bg: 'from-[#8A7961] to-[#5B4E3D]',
    dark: true,
  },
  {
    id: 'slide-au',
    badge: 'SAVE ₹15,000 · COLLECTOR',
    coupon: 'EVSAVE10',
    title: 'AURORA Edition',
    subtitle: 'Noir & Cognac Gold · 138 km IDC',
    price: 169999,
    mrp: 184999,
    off: '8% OFF',
    image: IMG.aurora,
    href: '/scooter/aurora-edition',
    bg: 'from-[#262320] to-[#141210]',
    dark: true,
  },
];

export default function HeroPromoShowcase() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIdx((i) => (i + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const active = SLIDES[idx];

  const prev = () => setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIdx((i) => (i + 1) % SLIDES.length);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="w-full"
    >
      {/* Main Interactive Promo Slide */}
      <div
        className={`relative overflow-hidden rounded-[8px] border border-[#D6CFC3] bg-gradient-to-br ${active.bg} transition-colors duration-500 shadow-[0_18px_40px_rgba(28,26,23,0.1)]`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 items-center gap-4 p-4 sm:p-6"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-black/5">
              <img
                src={active.image}
                alt={active.title}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
              />
              {/* Discount Floating Pill */}
              <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-[3px] bg-[#9E6B40] px-2.5 py-1 font-display text-[10px] font-extrabold tracking-[0.08em] uppercase text-white shadow-md">
                <Percent className="h-3 w-3" /> {active.off}
              </div>
              <div className="absolute right-3 top-3 hidden sm:inline-flex items-center gap-1 rounded-[3px] bg-[#1E2429]/85 px-2.5 py-1 font-display text-[9px] font-bold tracking-[0.08em] uppercase text-[#E2B78E] backdrop-blur-sm">
                <Sparkles className="h-3 w-3" /> Code: {active.coupon}
              </div>
            </div>

            <div className={`flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between ${active.dark ? 'text-white' : 'text-[#1C1A17]'}`}>
              <div>
                <div className={`font-display text-[10px] font-bold tracking-[0.12em] uppercase ${active.dark ? 'text-[#E2B78E]' : 'text-[#9E6B40]'}`}>
                  {active.badge}
                </div>
                <div className="mt-0.5 font-display text-[20px] sm:text-[22px] font-extrabold">
                  {active.title}
                </div>
                <div className={`text-[12px] ${active.dark ? 'text-white/75' : 'text-[#5C5750]'}`}>
                  {active.subtitle}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-1.5">
                <div className="flex items-baseline gap-2 tabular-nums">
                  <span className="font-display text-[20px] font-extrabold">{formatPrice(active.price)}</span>
                  <span className={`text-[12px] line-through ${active.dark ? 'text-white/55' : 'text-[#5C5750]'}`}>
                    {formatPrice(active.mrp)}
                  </span>
                </div>
                <Link
                  to={active.href}
                  className={`inline-flex h-9 items-center rounded-[3px] px-4 font-display text-[10px] font-bold tracking-[0.08em] uppercase transition ${
                    active.dark
                      ? 'bg-[#9E6B40] text-white hover:bg-[#B47D4E]'
                      : 'bg-[#1E2429] text-white hover:bg-[#9E6B40]'
                  }`}
                >
                  Shop Now →
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Prev / Next Controls */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous featured deal"
          className="absolute left-2.5 top-[38%] flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#D6CFC3] bg-[#FCFBF9]/90 text-[#1C1A17] shadow-sm transition hover:scale-105 hover:bg-white"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next featured deal"
          className="absolute right-2.5 top-[38%] flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#D6CFC3] bg-[#FCFBF9]/90 text-[#1C1A17] shadow-sm transition hover:scale-105 hover:bg-white"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable E-Commerce Thumbnail Strip */}
      <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
        {SLIDES.map((s, i) => {
          const activeSlide = i === idx;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setIdx(i)}
              className={`group flex min-w-[128px] shrink-0 flex-1 items-center gap-2 rounded-[5px] border p-1.5 text-left transition ${
                activeSlide
                  ? 'border-[#9E6B40] bg-[#FCFBF9] shadow-[0_4px_12px_rgba(158,107,64,0.18)]'
                  : 'border-[#D6CFC3] bg-[#FCFBF9]/70 opacity-80 hover:opacity-100 hover:border-[#1C1A17]'
              }`}
            >
              <img
                src={s.image}
                alt={s.title}
                className="h-10 w-12 shrink-0 rounded-[3px] object-cover"
              />
              <div className="min-w-0">
                <div className="truncate font-display text-[10px] font-bold text-[#1C1A17]">
                  {s.title}
                </div>
                <div className="font-display text-[9px] font-extrabold text-[#9E6B40]">
                  {s.off}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
