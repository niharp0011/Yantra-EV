import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Leaf,
  MousePointerClick,
  Recycle,
  ShoppingBag,
  Star,
  Trees,
  Wind,
} from 'lucide-react';
import { ACCESSORIES, SCOOTERS, TESTIMONIALS, formatPrice } from '../data/scooters';
import { useStore } from '../context/StoreContext';
import ScooterCard from '../components/ScooterCard';
import ThemeCarousel from '../components/ThemeCarousel';
import SavingsCalculator from '../components/SavingsCalculator';
import StatCounter from '../components/StatCounter';
import AccessoryVisual from '../components/AccessoryVisual';
import TechPhoneMockup from '../components/TechPhoneMockup';
import HeroBannerSlider from '../components/HeroBannerSlider';
import SmartImage from '../components/SmartImage';

const PAGE_SIZE = 3;
const TOTAL_FEATURED_PAGES = Math.ceil(SCOOTERS.length / PAGE_SIZE);

export default function HomePage() {
  const { addAccessoryToCart } = useStore();
  const [featuredPage, setFeaturedPage] = useState(1);
  const [reviewIdx, setReviewIdx] = useState(0);

  const visibleFeatured = SCOOTERS.slice(
    (featuredPage - 1) * PAGE_SIZE,
    featuredPage * PAGE_SIZE
  );
  const activeReview = TESTIMONIALS[reviewIdx];

  return (
    <div>
      {/* Full-Bleed Cinematic 3-Banner Editorial Slider (Typewriter + Multi-Scooter Stage + Finger Swipe) */}
      <HeroBannerSlider />

      {/* Auto-Scrolling Infinite Theme Carousel */}
      <ThemeCarousel />

      {/* FEATURED SCOOTERS */}
      <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-[22px] sm:text-[26px] font-extrabold tracking-[0.03em] uppercase text-[#1C1A17]">
            FEATURED SCOOTERS
          </h2>
          <div className="flex items-center gap-2" role="navigation" aria-label="Featured pagination">
            {Array.from({ length: TOTAL_FEATURED_PAGES }).map((_, i) => {
              const pageNum = i + 1;
              const active = pageNum === featuredPage;
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => setFeaturedPage(pageNum)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex h-8 w-8 items-center justify-center rounded-[3px] font-display text-[12px] font-bold tabular-nums transition ${
                    active ? 'bg-[#9E6B40] text-white' : 'text-[#1C1A17] hover:bg-[#F3EFE7]'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
            <Link
              to="/scooters"
              className="ml-3 text-[12px] font-semibold text-[#9E6B40] underline underline-offset-4 hover:text-[#855732]"
            >
              View all 12
            </Link>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={featuredPage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleFeatured.map((scooter, idx) => (
              <ScooterCard key={scooter.id} scooter={scooter} index={idx} />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Battery Intelligence & Smart App Teaser — Warm Scandinavian Palette */}
      <section className="border-y border-[#D6CFC3] bg-[#F3EFE7] py-16 text-[#1C1A17] lg:py-20">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6 space-y-5">
            <span className="font-display text-[10px] font-bold tracking-[0.16em] uppercase text-[#9E6B40]">
              Technology &amp; Smart App
            </span>
            <h2 className="font-display text-[28px] sm:text-[36px] font-extrabold leading-[1.08] uppercase text-[#1C1A17]">
              Battery Intelligence, Connected Live.
            </h2>
            <p className="max-w-[490px] text-[14px] leading-relaxed text-[#5C5750]">
              Track live range, cell temperature, GPS location, riding modes, and service reminders from one calm connected app.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="overflow-hidden rounded-[6px] border border-[#D6CFC3] bg-[#FCFBF9] shadow-sm transition hover:border-[#9E6B40]">
                <AccessoryVisual type="battery" />
              </div>
              <div className="overflow-hidden rounded-[6px] border border-[#D6CFC3] bg-[#FCFBF9] shadow-sm transition hover:border-[#9E6B40]">
                <AccessoryVisual type="motor" />
              </div>
            </div>
            <Link
              to="/technology"
              className="mt-2 inline-flex h-11 items-center gap-2 rounded-[3px] bg-[#9E6B40] px-6 font-display text-[11px] font-bold tracking-[0.08em] uppercase text-white transition hover:bg-[#855732]"
            >
              Explore Technology <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-6 flex justify-center">
            <TechPhoneMockup activeTab="battery" />
          </div>
        </div>
      </section>

      {/* Parts & Accessories Mini-Store Row */}
      <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-display text-[10px] font-bold tracking-[0.14em] uppercase text-[#9E6B40]">
              Official Gear &amp; OEM Parts
            </span>
            <h2 className="mt-1 font-display text-[22px] sm:text-[26px] font-extrabold uppercase text-[#1C1A17]">
              Accessories &amp; Charging
            </h2>
          </div>
          <Link
            to="/accessories"
            className="text-[12px] font-semibold text-[#9E6B40] underline underline-offset-4 hover:text-[#855732]"
          >
            View full store ({ACCESSORIES.length} items)
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ACCESSORIES.slice(0, 4).map((acc, i) => (
            <motion.div
              key={acc.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5 }}
              className="group flex flex-col rounded-[6px] border border-[#D6CFC3] bg-[#FCFBF9] p-3.5 transition-shadow hover:border-[#9E6B40] hover:shadow-[0_14px_30px_rgba(28,26,23,0.08)]"
            >
              <AccessoryVisual type={acc.visual} />
              <div className="mt-3 flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-[13px] font-bold text-[#1C1A17] group-hover:text-[#9E6B40] transition-colors">{acc.name}</h3>
                  <span className="font-display text-[13px] font-bold text-[#1C1A17] tabular-nums">
                    {formatPrice(acc.price)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#5C5750]">{acc.color}</p>
                <button
                  type="button"
                  onClick={() => addAccessoryToCart(acc, 1, true)}
                  className="mt-3 flex h-10 w-full items-center justify-center gap-1.5 rounded-[3px] border border-[#1C1A17] font-display text-[10px] font-bold tracking-[0.08em] uppercase text-[#1C1A17] transition hover:bg-[#1C1A17] hover:text-white"
                >
                  <ShoppingBag className="h-3 w-3" /> Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SIMPLY DESIGNED */}
      <section className="border-y border-[#EBE4D9] bg-[#F3EFE7] py-14 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-[22px] sm:text-[26px] font-extrabold tracking-[0.04em] uppercase text-[#1C1A17]">
            SIMPLY DESIGNED
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                icon: BatteryCharging,
                title: 'Efficient Battery',
                text: 'High-density LFP and swappable lithium packs engineered for 1,500+ charge cycles and calm home charging.',
              },
              {
                icon: Cpu,
                title: 'Smart Tech',
                text: 'Over-the-air ride tuning, keyless NFC unlock, GPS theft alerts, and real-time diagnostics in one clean app.',
              },
              {
                icon: MousePointerClick,
                title: 'Intuitive Control',
                text: 'Linear regenerative throttle, reverse park assist, and a sunlight-readable cluster that removes clutter.',
              },
            ].map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                className="flex items-start gap-4 rounded-[6px] border border-[#D6CFC3] bg-[#FCFBF9] p-6 transition-shadow hover:border-[#9E6B40] hover:shadow-[0_12px_28px_rgba(28,26,23,0.06)]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-[#D6CFC3] bg-[#F3EFE7] text-[#1C1A17]">
                  <pillar.icon className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <div>
                  <h3 className="font-display text-[15px] font-bold text-[#1C1A17]">{pillar.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#5C5750]">{pillar.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Animated Stats */}
      <section className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCounter value={180} suffix=" km" label="Max IDC Range" />
          <StatCounter value={88} suffix="%" label="Lower Fuel Cost" />
          <StatCounter value={0} suffix=" g/km" label="Tailpipe Emissions" />
          <StatCounter value={1200} suffix="+" label="Swap & Charge Hubs" />
        </div>
      </section>

      {/* Environment Saving & Sustainability Impact Section */}
      <section className="mx-auto max-w-[1320px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="overflow-hidden rounded-[8px] border border-[#D6CFC3] bg-[#F3EFE7]">
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            {/* Editorial Gemini Lifestyle Photo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 overflow-hidden"
            >
              <SmartImage
                src="/assets/ev-eco-sustainability.jpg"
                alt="Zero-emission VOLT electric scooter parked in sunlit green courtyard"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03] lg:h-full lg:min-h-[420px]"
              />
            </motion.div>

            {/* Impact Details */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 p-6 sm:p-8 lg:p-10 space-y-5"
            >
              <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#7A8570]/40 bg-[#7A8570]/12 px-2.5 py-1 font-display text-[10px] font-bold tracking-[0.14em] uppercase text-[#4B5642]">
                <Leaf className="h-3.5 w-3.5" /> Environment Impact
              </span>
              <h2 className="font-display text-[26px] sm:text-[32px] font-extrabold leading-[1.1] uppercase text-[#1C1A17]">
                Cleaner Air on Every Kilometer.
              </h2>
              <p className="text-[14px] leading-relaxed text-[#5C5750]">
                Switching one daily petrol commute to VOLT prevents over <strong>600 kg of CO₂ every year</strong> —
                roughly the same carbon absorbed by 28 mature trees — with zero exhaust fumes and near-silent streets.
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 pt-1">
                {[
                  { icon: Wind, val: '0 g/km', label: 'Tailpipe CO₂' },
                  { icon: Trees, val: '28 Trees', label: 'Yearly Offset' },
                  { icon: Recycle, val: '64%', label: 'Recycled Alloy' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[5px] border border-[#D6CFC3] bg-[#FCFBF9] p-4 transition hover:-translate-y-0.5 hover:border-[#7A8570]"
                  >
                    <stat.icon className="h-4 w-4 text-[#7A8570]" />
                    <div className="mt-2 font-display text-[16px] font-extrabold text-[#1C1A17] tabular-nums">
                      {stat.val}
                    </div>
                    <div className="text-[11px] text-[#5C5750]">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="pt-1 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex h-10 items-center rounded-[3px] bg-[#1E2429] px-5 font-display text-[11px] font-bold tracking-[0.08em] uppercase text-white transition hover:bg-[#7A8570]"
                >
                  Our Sustainability Story
                </Link>
                <Link
                  to="/scooters"
                  className="inline-flex h-10 items-center rounded-[3px] border border-[#1C1A17] px-5 font-display text-[11px] font-bold tracking-[0.08em] uppercase text-[#1C1A17] transition hover:bg-[#FCFBF9]"
                >
                  Go Electric
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Savings Calculator (₹) */}
      <section className="mx-auto max-w-[1320px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <SavingsCalculator />
      </section>

      {/* Customer Reviews Slider */}
      <section className="border-t border-[#EBE4D9] bg-[#F3EFE7]/70 py-14 lg:py-20">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <span className="font-display text-[10px] font-bold tracking-[0.14em] uppercase text-[#9E6B40]">
                Owner Voices
              </span>
              <h2 className="mt-1 font-display text-[20px] sm:text-[24px] font-extrabold uppercase text-[#1C1A17]">
                Ridden Daily Across India
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setReviewIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                aria-label="Previous review"
                className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#D6CFC3] bg-[#FCFBF9] hover:border-[#1C1A17]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setReviewIdx((i) => (i + 1) % TESTIMONIALS.length)}
                aria-label="Next review"
                className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-[#D6CFC3] bg-[#FCFBF9] hover:border-[#1C1A17]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.blockquote
              key={activeReview.id}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[6px] border border-[#D6CFC3] bg-[#FCFBF9] p-8 sm:p-10"
            >
              <div className="flex items-center gap-1 text-[#9E6B40]">
                {Array.from({ length: activeReview.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-[18px] sm:text-[21px] leading-relaxed text-[#1C1A17]">
                &ldquo;{activeReview.quote}&rdquo;
              </p>
              <footer className="mt-6 flex flex-col justify-between gap-2 border-t border-[#EBE4D9] pt-4 sm:flex-row sm:items-center">
                <div>
                  <div className="font-display text-[13px] font-bold uppercase text-[#1C1A17]">
                    {activeReview.name}
                  </div>
                  <div className="text-[12px] text-[#5C5750]">{activeReview.role}</div>
                </div>
                <span className="rounded-[2px] bg-[#F3EFE7] px-2.5 py-1 text-[11px] font-semibold text-[#5C5750]">
                  {activeReview.model}
                </span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
