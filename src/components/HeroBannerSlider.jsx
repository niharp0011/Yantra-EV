import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Percent } from 'lucide-react';
import { IMG, formatPrice } from '../data/scooters';

const BANNERS = [
  {
    id: 'banner-pearl',
    tag: 'PEARL WHITE EDITION',
    discount: 'SAVE ₹10,000',
    title: 'Pure Urban Minimalism.',
    subtitle: 'VOLT Model 1 · 115 km IDC · Removable Li-Ion · Fast Home Charge',
    price: 114999,
    mrp: 124999,
    cta: 'Explore Model 1',
    href: '/scooter/model-1',
    image: IMG.white,
    bgClass: 'bg-gradient-to-br from-[#F7F3EC] via-[#F0E9DC] to-[#E2D8C5]',
    dark: false,
    accentClass: 'bg-[#9E6B40] text-white',
    btnClass: 'bg-[#1E2429] text-white hover:bg-[#9E6B40]',
    imgFrameClass: 'border-[#D6CFC3]',
  },
  {
    id: 'banner-slate',
    tag: 'MATTE DARK SLATE',
    discount: 'CODE: EVSAVE10',
    title: 'Silent Power. 95 km/h.',
    subtitle: 'VOLT Model S · 140 km IDC · Dual Disc CBS · 0–40 in 2.9s',
    price: 139999,
    mrp: 149999,
    cta: 'Explore Model S',
    href: '/scooter/model-s',
    image: IMG.slate,
    bgClass: 'bg-gradient-to-br from-[#1A2025] via-[#242C33] to-[#323C45]',
    dark: true,
    accentClass: 'bg-[#2FB39B] text-[#0E1316]',
    btnClass: 'bg-[#9E6B40] text-white hover:bg-[#B47D4E]',
    imgFrameClass: 'border-white/15',
  },
  {
    id: 'banner-bronze',
    tag: 'BRONZE-KHAKI SERIES',
    discount: 'SAVE ₹15,000',
    title: 'Built to Go the Distance.',
    subtitle: 'VOLT Model X · 160 km IDC · LFP Long-Life · 5-Year Warranty',
    price: 159999,
    mrp: 174999,
    cta: 'Explore Model X',
    href: '/scooter/model-x',
    image: IMG.bronze,
    bgClass: 'bg-gradient-to-br from-[#4F4437] via-[#6B5B47] to-[#8C7A62]',
    dark: true,
    accentClass: 'bg-[#FCFBF9] text-[#1C1A17]',
    btnClass: 'bg-[#1E2429] text-white hover:bg-[#9E6B40]',
    imgFrameClass: 'border-white/20',
  },
];

export default function HeroBannerSlider() {
  const scrollerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const scrollToSlide = (index) => {
    const el = scrollerRef.current;
    if (!el) return;
    const wrapped = (index + BANNERS.length) % BANNERS.length;
    el.scrollTo({ left: wrapped * el.clientWidth, behavior: 'smooth' });
    setActiveIdx(wrapped);
  };

  // Update active dot smoothly during finger swipe / scroll
  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el || el.clientWidth === 0) return;
    const nextIdx = Math.round(el.scrollLeft / el.clientWidth);
    if (nextIdx !== activeIdx && nextIdx >= 0 && nextIdx < BANNERS.length) {
      setActiveIdx(nextIdx);
    }
  };

  // Auto-advance (pauses cleanly on hover or touch)
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      scrollToSlide((activeIdx + 1) % BANNERS.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [activeIdx, paused]);

  return (
    <section
      aria-label="Featured EV scooter banners"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      className="relative w-full border-b border-[#EBE4D9] bg-[#FCFBF9]"
    >
      {/* Finger-Swipeable Native Scroll-Snap Track */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {BANNERS.map((banner) => (
          <div
            key={banner.id}
            className={`w-full shrink-0 snap-center ${banner.bgClass}`}
          >
            <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-6 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-12 lg:gap-10 lg:px-8 xl:px-12 lg:py-12">
              {/* Left Copy & Offer */}
              <div className="order-2 lg:order-1 lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`inline-flex items-center gap-1 rounded-[2px] px-2.5 py-1 font-display text-[10px] font-extrabold tracking-[0.1em] uppercase ${banner.accentClass}`}>
                    <Percent className="h-3 w-3" /> {banner.discount}
                  </span>
                  <span
                    className={`font-display text-[10px] font-bold tracking-[0.12em] uppercase ${
                      banner.dark ? 'text-white/75' : 'text-[#5C5750]'
                    }`}
                  >
                    {banner.tag}
                  </span>
                </div>

                <h2
                  className={`mt-3 font-display text-[clamp(1.6rem,4vw,2.6rem)] font-extrabold leading-[1.08] uppercase ${
                    banner.dark ? 'text-white' : 'text-[#1C1A17]'
                  }`}
                >
                  {banner.title}
                </h2>
                <p
                  className={`mt-2.5 max-w-[440px] text-[14px] leading-relaxed ${
                    banner.dark ? 'text-white/80' : 'text-[#5C5750]'
                  }`}
                >
                  {banner.subtitle}
                </p>

                <div className="mt-4 flex items-baseline gap-3 tabular-nums">
                  <span
                    className={`font-display text-[26px] font-extrabold ${
                      banner.dark ? 'text-white' : 'text-[#1C1A17]'
                    }`}
                  >
                    {formatPrice(banner.price)}
                  </span>
                  <span
                    className={`text-[14px] line-through ${
                      banner.dark ? 'text-white/50' : 'text-[#5C5750]'
                    }`}
                  >
                    {formatPrice(banner.mrp)}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    to={banner.href}
                    className={`inline-flex h-11 items-center gap-2 rounded-[3px] px-6 font-display text-[11px] font-bold tracking-[0.08em] uppercase transition ${banner.btnClass}`}
                  >
                    {banner.cta} <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/test-ride"
                    className={`font-display text-[11px] font-bold tracking-[0.08em] uppercase underline underline-offset-4 ${
                      banner.dark
                        ? 'text-[#E2B78E] hover:text-white'
                        : 'text-[#9E6B40] hover:text-[#1C1A17]'
                    }`}
                  >
                    Book Test Ride
                  </Link>
                </div>
              </div>

              {/* Right Studio EV Photo */}
              <div className="order-1 lg:order-2 lg:col-span-7">
                <div className={`overflow-hidden rounded-[8px] border shadow-[0_20px_48px_rgba(0,0,0,0.18)] ${banner.imgFrameClass}`}>
                  <img
                    src={banner.image}
                    alt={`${banner.tag} electric scooter banner`}
                    className="aspect-[16/9] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Prev / Next Arrows */}
      <button
        type="button"
        onClick={() => scrollToSlide(activeIdx - 1)}
        aria-label="Previous banner"
        className="hidden md:flex absolute left-4 top-1/2 z-10 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#D6CFC3] bg-[#FCFBF9]/90 text-[#1C1A17] shadow-md transition hover:scale-105 hover:bg-white"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => scrollToSlide(activeIdx + 1)}
        aria-label="Next banner"
        className="hidden md:flex absolute right-4 top-1/2 z-10 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#D6CFC3] bg-[#FCFBF9]/90 text-[#1C1A17] shadow-md transition hover:scale-105 hover:bg-white"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Bottom Dots Indicator */}
      <div
        className="flex items-center justify-center gap-2 bg-[#FCFBF9] py-3.5"
        role="tablist"
        aria-label="Banner slides"
      >
        {BANNERS.map((banner, i) => {
          const isActive = i === activeIdx;
          return (
            <button
              key={banner.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Go to banner ${i + 1}: ${banner.tag}`}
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
