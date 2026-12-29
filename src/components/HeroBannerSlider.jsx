import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BatteryCharging, ChevronLeft, ChevronRight, Gauge, ShieldCheck } from 'lucide-react';
import { formatPrice } from '../data/scooters';

const VARIANTS = [
  {
    id: 'pearl',
    model: 'VOLT Model 1',
    typeWord: 'PEARL WHITE',
    topLabel: 'ELECTRIC SCOOTER',
    subline: 'MINIMALIST URBAN MOBILITY · 115 KM IDC',
    offer: 'SAVE ₹10,000 · CODE EVSAVE10',
    price: 114999,
    mrp: 124999,
    range: '115 km IDC',
    speed: '75 km/h',
    warranty: '3 Yr Warranty',
    href: '/scooter/model-1',
    image: '/assets/volt-hero-pearl.jpg',
    bgHex: '#F3EFE7',
    glowColor: 'rgba(158, 107, 64, 0.16)',
    swatchHex: '#F4F3EF',
    dark: false,
    accentClass: 'text-[#9E6B40]',
    btnClass: 'bg-[#1E2429] text-white hover:bg-[#9E6B40]',
    pillClass: 'border-[#9E6B40]/35 bg-[#9E6B40]/10 text-[#855732]',
  },
  {
    id: 'slate',
    model: 'VOLT Model S',
    typeWord: 'MATTE SLATE',
    topLabel: 'PERFORMANCE EV',
    subline: '0–40 KM/H IN 2.9S · DUAL DISC CBS',
    offer: '₹10,000 OFF · CODE GREEN5000',
    price: 139999,
    mrp: 149999,
    range: '140 km IDC',
    speed: '95 km/h',
    warranty: '4 Yr Warranty',
    href: '/scooter/model-s',
    image: '/assets/volt-hero-slate.jpg',
    bgHex: '#1C2227',
    glowColor: 'rgba(47, 179, 155, 0.22)',
    swatchHex: '#3D434A',
    dark: true,
    accentClass: 'text-[#7CE5D1]',
    btnClass: 'bg-[#9E6B40] text-white hover:bg-[#B47D4E]',
    pillClass: 'border-[#2FB39B]/40 bg-[#2FB39B]/15 text-[#7CE5D1]',
  },
  {
    id: 'bronze',
    model: 'VOLT Model X',
    typeWord: 'BRONZE KHAKI',
    topLabel: 'TOURING FLAGSHIP',
    subline: '4.2 KWH LFP BATTERY · 160 KM IDC',
    offer: 'SAVE ₹15,000 · FREE CHARGER',
    price: 159999,
    mrp: 174999,
    range: '160 km IDC',
    speed: '98 km/h',
    warranty: '5 Yr Warranty',
    href: '/scooter/model-x',
    image: '/assets/volt-hero-bronze.jpg',
    bgHex: '#6B5A46',
    glowColor: 'rgba(243, 226, 199, 0.25)',
    swatchHex: '#8D7B61',
    dark: true,
    accentClass: 'text-[#F3E2C7]',
    btnClass: 'bg-[#1E2429] text-white hover:bg-[#FCFBF9] hover:text-[#1C1A17]',
    pillClass: 'border-white/30 bg-white/12 text-[#FCFBF9]',
  },
];

function ActiveTypewriter({ word, className = '' }) {
  const [displayed, setDisplayed] = useState(word);

  useEffect(() => {
    let i = 0;
    setDisplayed('');
    const interval = setInterval(() => {
      i += 1;
      setDisplayed(word.slice(0, i));
      if (i >= word.length) clearInterval(interval);
    }, 52);
    return () => clearInterval(interval);
  }, [word]);

  return (
    <span className={className}>
      {displayed}
      <span
        aria-hidden="true"
        className="ml-1.5 inline-block h-[0.78em] w-[4px] translate-y-[0.04em] bg-current opacity-85 animate-pulse"
      />
    </span>
  );
}

export default function HeroBannerSlider() {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);

  const active = VARIANTS[idx];

  const selectVariant = (next) => {
    const wrapped = (next + VARIANTS.length) % VARIANTS.length;
    setDir(next >= idx ? 1 : -1);
    setIdx(wrapped);
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setDir(1);
      setIdx((i) => (i + 1) % VARIANTS.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [paused]);

  const handleDragEnd = (_e, info) => {
    if (info.offset.x < -55) selectVariant(idx + 1);
    else if (info.offset.x > 55) selectVariant(idx - 1);
  };

  return (
    <motion.section
      aria-label="Interactive VOLT color showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      animate={{ backgroundColor: active.bgHex }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full overflow-hidden border-b border-[#D6CFC3]/40"
    >
      {/* Morphing Ambient Color Wash */}
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: active.glowColor }}
        transition={{ duration: 0.8 }}
        className="pointer-events-none absolute right-[8%] top-[12%] h-[420px] w-[420px] rounded-full blur-[90px]"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 pt-8 pb-6 sm:px-6 md:pt-10 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 items-center gap-4 lg:min-h-[540px] lg:grid-cols-12 lg:gap-4 xl:min-h-[600px]">
          {/* Left Typography — Fixed Position, Smooth Typewriter Sync */}
          <div className="relative z-20 order-2 lg:order-1 lg:col-span-5 pb-2">
            <span
              className={`inline-block rounded-[2px] border px-2.5 py-1 font-display text-[10px] font-bold tracking-[0.14em] uppercase transition-colors duration-500 ${active.pillClass}`}
            >
              {active.offer}
            </span>

            <h1 className="mt-4 font-display italic font-extrabold leading-[0.98] tracking-[-0.02em] uppercase">
              <span
                className={`block text-[clamp(1.7rem,3.6vw,2.75rem)] transition-colors duration-500 ${
                  active.dark ? 'text-white/90' : 'text-[#1C1A17]'
                }`}
              >
                {active.topLabel}
              </span>
              <span
                className={`mt-1 block min-h-[1.08em] text-[clamp(2.15rem,5vw,4rem)] transition-colors duration-500 ${active.accentClass}`}
              >
                <ActiveTypewriter word={active.typeWord} />
              </span>
            </h1>

            <p
              className={`mt-3 font-display text-[11px] sm:text-[12px] font-semibold tracking-[0.18em] uppercase transition-colors duration-500 ${
                active.dark ? 'text-white/80' : 'text-[#4C463E]'
              }`}
            >
              {active.subline}
            </p>

            {/* Live Price */}
            <div className="mt-5 flex items-baseline gap-3 tabular-nums">
              <span
                className={`font-display text-[28px] sm:text-[32px] font-extrabold transition-colors duration-500 ${
                  active.dark ? 'text-white' : 'text-[#1C1A17]'
                }`}
              >
                {formatPrice(active.price)}
              </span>
              <span
                className={`text-[14px] line-through transition-colors duration-500 ${
                  active.dark ? 'text-white/50' : 'text-[#5C5750]'
                }`}
              >
                {formatPrice(active.mrp)}
              </span>
            </div>

            {/* CTAs */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                to={active.href}
                className={`inline-flex h-11 items-center gap-2 rounded-[3px] px-6 font-display text-[11px] font-bold tracking-[0.08em] uppercase transition ${active.btnClass}`}
              >
                Discover {active.model} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/test-ride"
                className={`inline-flex h-11 items-center rounded-[3px] border px-5 font-display text-[11px] font-bold tracking-[0.08em] uppercase transition ${
                  active.dark
                    ? 'border-white/35 text-white hover:bg-white/10'
                    : 'border-[#1C1A17] text-[#1C1A17] hover:bg-[#1C1A17] hover:text-white'
                }`}
              >
                Test Ride
              </Link>
            </div>

            {/* Quick Spec Strip */}
            <div
              className={`mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-4 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors duration-500 ${
                active.dark
                  ? 'border-white/15 text-white/80'
                  : 'border-[#1C1A17]/12 text-[#3D3831]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <BatteryCharging className="h-4 w-4" /> {active.range}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Gauge className="h-4 w-4" /> {active.speed}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4" /> {active.warranty}
              </span>
            </div>
          </div>

          {/* Right LARGE Swipeable Scooter Stage — ONLY the scooter glides & changes! */}
          <div className="relative order-1 lg:order-2 lg:col-span-7 flex items-center justify-center">
            <div className="relative w-full aspect-[4/3] max-h-[540px] select-none overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id}
                  src={active.image}
                  alt={`${active.model} in ${active.typeWord}`}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.28}
                  onDragEnd={handleDragEnd}
                  initial={{ opacity: 0, x: dir * 90, scale: 0.94 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: dir * -70, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 92% 90% at 52% 52%, black 70%, transparent 100%)',
                    maskImage:
                      'radial-gradient(ellipse 92% 90% at 52% 52%, black 70%, transparent 100%)',
                  }}
                  className="h-full w-full cursor-grab object-cover object-center active:cursor-grabbing"
                />
              </AnimatePresence>

              {/* Subtle Scooter-Only Prev/Next Arrows */}
              <button
                type="button"
                onClick={() => selectVariant(idx - 1)}
                aria-label="Previous scooter finish"
                className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#1C1A17]/35 text-white backdrop-blur-md transition hover:scale-105 hover:bg-[#1C1A17]/65"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => selectVariant(idx + 1)}
                aria-label="Next scooter finish"
                className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#1C1A17]/35 text-white backdrop-blur-md transition hover:scale-105 hover:bg-[#1C1A17]/65"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Color Swatch + Dots Control Bar */}
        <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-black/10 pt-4 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {VARIANTS.map((v, i) => {
              const isActive = i === idx;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => selectVariant(i)}
                  className={`inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-[11px] font-display font-bold uppercase tracking-[0.06em] transition ${
                    isActive
                      ? active.dark
                        ? 'border-white bg-white text-[#1C1A17]'
                        : 'border-[#1C1A17] bg-[#1C1A17] text-white'
                      : active.dark
                      ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                      : 'border-[#1C1A17]/20 bg-[#FCFBF9]/80 text-[#1C1A17] hover:border-[#1C1A17]'
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/25"
                    style={{ backgroundColor: v.swatchHex }}
                  />
                  {v.typeWord}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2" role="tablist" aria-label="Scooter finish dots">
            {VARIANTS.map((v, i) => (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={i === idx}
                aria-label={`Select ${v.typeWord}`}
                onClick={() => selectVariant(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === idx
                    ? active.dark
                      ? 'w-8 bg-[#E2B78E]'
                      : 'w-8 bg-[#9E6B40]'
                    : active.dark
                    ? 'w-2.5 bg-white/35'
                    : 'w-2.5 bg-[#1C1A17]/25'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
