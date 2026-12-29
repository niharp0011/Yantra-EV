import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  Gauge,
  Leaf,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import { IMG } from '../data/scooters';

function BannerTypewriter({ words, className = '' }) {
  const [wordIdx, setWordIdx] = useState(0);
  const [text, setText] = useState(words[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    const delay = deleting ? 40 : text === current ? 1900 : 65;
    const t = setTimeout(() => {
      if (!deleting && text === current) setDeleting(true);
      else if (deleting && text.length === 0) {
        setDeleting(false);
        setWordIdx((i) => (i + 1) % words.length);
      } else if (deleting) setText(current.slice(0, text.length - 1));
      else setText(current.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, wordIdx, words]);

  return (
    <span className={className}>
      {text}
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[0.78em] w-[4px] translate-y-[0.04em] bg-current opacity-85 animate-pulse"
      />
    </span>
  );
}

const SLIDES = [
  {
    id: 'editorial-lineup',
    topLine: 'ELECTRIC',
    typeWords: ['SCOOTERS', 'MOBILITY', 'FUTURE'],
    subline: 'SMART RIDES FOR A BRIGHTER INDIA',
    offer: 'UP TO ₹15,000 OFF · CODE EVSAVE10',
    cta: 'Explore All 12 Models',
    href: '/scooters',
    secondaryCta: 'Book Test Ride',
    secondaryHref: '/test-ride',
    bgStyle: 'bg-gradient-to-br from-[#FAF7F1] via-[#F2ECE0] to-[#E3D8C4]',
    dark: false,
    accentText: 'text-[#9E6B40]',
    pillClass: 'border-[#9E6B40]/35 bg-[#9E6B40]/10 text-[#855732]',
    btnClass: 'bg-[#1E2429] text-white hover:bg-[#9E6B40]',
    pillars: [
      { icon: Leaf, line1: 'CLEANER', line2: 'CITIES' },
      { icon: Zap, line1: 'SMARTER', line2: 'COMMUTES' },
      { icon: Users, line1: 'GREENER', line2: 'TOMORROW' },
    ],
    scooters: [
      { src: IMG.white, alt: 'VOLT Model 1 Pearl White', label: 'Model 1', cls: 'left-[2%] bottom-[8%] w-[36%] z-10 rotate-[-1deg]' },
      { src: IMG.slate, alt: 'VOLT Model S Matte Slate', label: 'Model S', cls: 'left-[26%] bottom-[2%] w-[44%] z-30' },
      { src: IMG.bronze, alt: 'VOLT Model X Bronze-Khaki', label: 'Model X', cls: 'right-[12%] bottom-[9%] w-[38%] z-20' },
      { src: IMG.aurora, alt: 'Aurora Edition Black Gold', label: 'Aurora', cls: 'right-[-2%] bottom-[13%] w-[30%] z-10 opacity-95' },
    ],
  },
  {
    id: 'slate-performance',
    topLine: 'SILENT',
    typeWords: ['POWER.', 'TORQUE.', 'THRILL.'],
    subline: '0–40 KM/H IN 2.9 SECONDS · DUAL DISC CBS',
    offer: '₹10,000 OFF · CODE GREEN5000',
    cta: 'Discover Model S',
    href: '/scooter/model-s',
    secondaryCta: 'Compare Models',
    secondaryHref: '/compare',
    bgStyle: 'bg-gradient-to-br from-[#171C20] via-[#222930] to-[#343E47]',
    dark: true,
    accentText: 'text-[#E2B78E]',
    pillClass: 'border-[#2FB39B]/40 bg-[#2FB39B]/12 text-[#7CE5D1]',
    btnClass: 'bg-[#9E6B40] text-white hover:bg-[#B47D4E]',
    pillars: [
      { icon: Gauge, line1: '95 KM/H', line2: 'TOP SPEED' },
      { icon: BatteryCharging, line1: '140 KM', line2: 'IDC RANGE' },
      { icon: ShieldCheck, line1: 'IP67', line2: 'SEALED' },
    ],
    scooters: [
      { src: IMG.aurora, alt: 'Aurora Edition', label: 'Aurora', cls: 'left-[4%] bottom-[10%] w-[38%] z-10' },
      { src: IMG.slate, alt: 'VOLT Model S Matte Slate', label: 'Model S', cls: 'left-[30%] bottom-[2%] w-[48%] z-30' },
      { src: IMG.white, alt: 'VOLT Model 1', label: 'Model 1', cls: 'right-[0%] bottom-[12%] w-[34%] z-20' },
    ],
  },
  {
    id: 'bronze-touring',
    topLine: 'BUILT FOR',
    typeWords: ['DISTANCE.', 'COMFORT.', 'ROADS.'],
    subline: '160 KM LFP BATTERY · 5-YEAR WARRANTY',
    offer: 'SAVE ₹15,000 · FREE HOME CHARGER',
    cta: 'Discover Model X',
    href: '/scooter/model-x',
    secondaryCta: 'View Technology',
    secondaryHref: '/technology',
    bgStyle: 'bg-gradient-to-br from-[#42382D] via-[#665643] to-[#8C7960]',
    dark: true,
    accentText: 'text-[#F3E2C7]',
    pillClass: 'border-white/30 bg-white/12 text-[#FCFBF9]',
    btnClass: 'bg-[#1E2429] text-white hover:bg-[#FCFBF9] hover:text-[#1C1A17]',
    pillars: [
      { icon: BatteryCharging, line1: '4.2 KWH', line2: 'LFP PACK' },
      { icon: ShieldCheck, line1: '5-YEAR', line2: 'WARRANTY' },
      { icon: Leaf, line1: 'ZERO', line2: 'EMISSIONS' },
    ],
    scooters: [
      { src: IMG.white, alt: 'VOLT Model 1', label: 'Model 1', cls: 'left-[6%] bottom-[11%] w-[36%] z-10' },
      { src: IMG.bronze, alt: 'VOLT Model X Bronze-Khaki', label: 'Model X', cls: 'left-[28%] bottom-[2%] w-[48%] z-30' },
      { src: IMG.slate, alt: 'VOLT Model S', label: 'Model S', cls: 'right-[2%] bottom-[10%] w-[34%] z-20' },
    ],
  },
];

export default function HeroBannerSlider() {
  const scrollerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const scrollToSlide = (index) => {
    const el = scrollerRef.current;
    if (!el) return;
    const wrapped = (index + SLIDES.length) % SLIDES.length;
    el.scrollTo({ left: wrapped * el.clientWidth, behavior: 'smooth' });
    setActiveIdx(wrapped);
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el || el.clientWidth === 0) return;
    const nextIdx = Math.round(el.scrollLeft / el.clientWidth);
    if (nextIdx !== activeIdx && nextIdx >= 0 && nextIdx < SLIDES.length) {
      setActiveIdx(nextIdx);
    }
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      scrollToSlide((activeIdx + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [activeIdx, paused]);

  return (
    <section
      aria-label="Hero showcase banners"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      className="relative w-full border-b border-[#D6CFC3] bg-[#FCFBF9]"
    >
      {/* Native Finger-Swipe Horizontal Snap Track */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {SLIDES.map((slide) => (
          <div
            key={slide.id}
            className={`relative w-full shrink-0 snap-center overflow-hidden ${slide.bgStyle}`}
          >
            {/* Subtle architectural light beam backdrop */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full blur-3xl ${
                slide.dark ? 'bg-[#9E6B40]/20' : 'bg-[#FFFFFF]/65'
              }`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 inset-x-0 h-[18%] bg-gradient-to-t from-black/10 to-transparent"
            />

            <div className="relative mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-6 px-4 py-10 sm:px-6 md:py-12 lg:min-h-[540px] lg:grid-cols-12 lg:gap-6 lg:px-10 xl:min-h-[580px] xl:px-14">
              {/* Left Editorial Typography Zone (Example Format) */}
              <div className="relative z-20 lg:col-span-5">
                <span
                  className={`inline-block rounded-[2px] border px-2.5 py-1 font-display text-[10px] font-bold tracking-[0.14em] uppercase ${slide.pillClass}`}
                >
                  {slide.offer}
                </span>

                <h1 className="mt-4 font-display italic font-extrabold leading-[0.98] tracking-[-0.02em] uppercase">
                  <span
                    className={`block text-[clamp(2.2rem,5.4vw,4.25rem)] ${
                      slide.dark ? 'text-white' : 'text-[#1C1A17]'
                    }`}
                  >
                    {slide.topLine}
                  </span>
                  <span
                    className={`block min-h-[1.05em] text-[clamp(2.2rem,5.4vw,4.25rem)] ${slide.accentText}`}
                  >
                    <BannerTypewriter words={slide.typeWords} />
                  </span>
                </h1>

                <p
                  className={`mt-3 font-display text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase ${
                    slide.dark ? 'text-white/80' : 'text-[#3F3A34]'
                  }`}
                >
                  {slide.subline}
                </p>

                {/* CTA Buttons */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    to={slide.href}
                    className={`inline-flex h-11 items-center gap-2 rounded-[3px] px-6 font-display text-[11px] font-bold tracking-[0.08em] uppercase transition ${slide.btnClass}`}
                  >
                    {slide.cta} <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to={slide.secondaryHref}
                    className={`inline-flex h-11 items-center rounded-[3px] border px-5 font-display text-[11px] font-bold tracking-[0.08em] uppercase transition ${
                      slide.dark
                        ? 'border-white/35 text-white hover:bg-white/10'
                        : 'border-[#1C1A17] text-[#1C1A17] hover:bg-[#1C1A17] hover:text-white'
                    }`}
                  >
                    {slide.secondaryCta}
                  </Link>
                </div>

                {/* 3-Icon Feature Strip matching example format */}
                <div
                  className={`mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t pt-5 ${
                    slide.dark ? 'border-white/15' : 'border-[#1C1A17]/12'
                  }`}
                >
                  {slide.pillars.map((p) => (
                    <div key={p.line1} className="flex items-center gap-2">
                      <p.icon
                        className={`h-5 w-5 shrink-0 ${
                          slide.dark ? 'text-[#E2B78E]' : 'text-[#1C1A17]'
                        }`}
                        strokeWidth={1.7}
                      />
                      <div className="leading-[1.15]">
                        <div
                          className={`font-display text-[10px] font-extrabold tracking-[0.08em] uppercase ${
                            slide.dark ? 'text-white' : 'text-[#1C1A17]'
                          }`}
                        >
                          {p.line1}
                        </div>
                        <div
                          className={`font-display text-[9px] font-semibold tracking-[0.08em] uppercase ${
                            slide.dark ? 'text-white/70' : 'text-[#5C5750]'
                          }`}
                        >
                          {p.line2}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Multi-Scooter Layered Lineup Stage */}
              <div className="relative h-[250px] w-full sm:h-[340px] lg:col-span-7 lg:h-[460px]">
                {slide.scooters.map((sc) => (
                  <div
                    key={sc.label + sc.src}
                    className={`group absolute transition-transform duration-500 hover:-translate-y-2 ${sc.cls}`}
                  >
                    <img
                      src={sc.src}
                      alt={sc.alt}
                      className="aspect-[4/3] w-full rounded-[8px] border border-black/10 object-cover shadow-[0_22px_45px_rgba(0,0,0,0.22)]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Prev / Next Controls on Tablet/Desktop */}
      <button
        type="button"
        onClick={() => scrollToSlide(activeIdx - 1)}
        aria-label="Previous banner"
        className="hidden md:flex absolute left-4 top-1/2 z-30 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D6CFC3] bg-[#FCFBF9]/90 text-[#1C1A17] shadow-md transition hover:scale-105 hover:bg-white"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => scrollToSlide(activeIdx + 1)}
        aria-label="Next banner"
        className="hidden md:flex absolute right-4 top-1/2 z-30 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D6CFC3] bg-[#FCFBF9]/90 text-[#1C1A17] shadow-md transition hover:scale-105 hover:bg-white"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Bottom Dots Navigation */}
      <div
        className="flex items-center justify-center gap-2.5 bg-[#FCFBF9] py-3.5"
        role="tablist"
        aria-label="Banner slides"
      >
        {SLIDES.map((slide, i) => {
          const isActive = i === activeIdx;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Banner ${i + 1}: ${slide.topLine}`}
              onClick={() => scrollToSlide(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                isActive ? 'w-8 bg-[#9E6B40]' : 'w-2.5 bg-[#CFC8BC] hover:bg-[#5C5750]'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
