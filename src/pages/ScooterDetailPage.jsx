import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BadgeCheck,
  BatteryCharging,
  Calculator,
  Check,
  ChevronLeft,
  ChevronRight,
  Gauge,
  Heart,
  MapPin,
  ShieldCheck,
  Star,
  ThumbsUp,
  Timer,
  Weight,
  X,
  Zap,
} from 'lucide-react';
import { ACCESSORIES, SCOOTERS, VARIANT_FILTERS, formatPrice } from '../data/scooters';
import { useStore } from '../context/StoreContext';
import SavingsCalculator from '../components/SavingsCalculator';

export default function ScooterDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const {
    addToCart,
    addAccessoryToCart,
    toggleWishlist,
    wishlist,
    userReviews,
    addReview,
    showToast,
  } = useStore();
  const scooter = SCOOTERS.find((s) => s.slug === slug);

  const [colorIdx, setColorIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const [addHelmet, setAddHelmet] = useState(false);
  const [emiModalOpen, setEmiModalOpen] = useState(false);
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState(null);
  const [zoomed, setZoomed] = useState(false);
  const [helpfulVotes, setHelpfulVotes] = useState({});

  const [revName, setRevName] = useState('');
  const [revCity, setRevCity] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState('');
  const [revComment, setRevComment] = useState('');

  useEffect(() => {
    setColorIdx(0);
    setSlideIdx(0);
    setAddHelmet(false);
    setPincodeResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const gallerySlides = useMemo(() => {
    if (!scooter) return [];
    const colorSlides = scooter.colors.map((c, idx) => ({
      id: `color-${c.name}`,
      src: c.image,
      label: idx === 0 ? `${c.name} · Front 3/4` : `${c.name} Finish`,
      filter: VARIANT_FILTERS[c.name] || 'none',
      colorIdx: idx,
    }));
    const hardwareSlides = [
      {
        id: 'hw-battery',
        src: '/assets/ev-battery-cutaway.jpg',
        label: 'Battery Pack Cutaway',
        filter: 'none',
        colorIdx: null,
      },
      {
        id: 'hw-motor',
        src: '/assets/ev-hub-motor.jpg',
        label: 'Hub Motor & Disc Brake',
        filter: 'none',
        colorIdx: null,
      },
      {
        id: 'hw-charger',
        src: '/assets/ev-wall-charger.jpg',
        label: 'Fast Home Wall Charger',
        filter: 'none',
        colorIdx: null,
      },
    ];
    return [...colorSlides, ...hardwareSlides];
  }, [scooter]);

  if (!scooter) {
    return (
      <div className="mx-auto max-w-[720px] px-4 py-24 text-center">
        <h1 className="font-display text-[26px] font-extrabold uppercase text-[#1C1A17]">
          Scooter Not Found
        </h1>
        <Link
          to="/scooters"
          className="mt-6 inline-flex h-11 items-center rounded-[3px] bg-[#9E6B40] px-6 font-display text-[12px] font-bold uppercase text-white"
        >
          Browse All Scooters
        </Link>
      </div>
    );
  }

  const helmetAccessory = ACCESSORIES.find((a) => a.id === 'acc-helmet-slate');
  const activeColor = scooter.colors[colorIdx] || scooter.colors[0];
  const activeSlide = gallerySlides[slideIdx] || gallerySlides[0];
  const isWishlisted = wishlist.includes(scooter.id);

  // Merge user reviews + model reviews (with helpful fallback reviews so every model looks alive!)
  const fallbackReviews =
    scooter.reviews.length === 0
      ? [
          {
            id: `fb-${scooter.id}-1`,
            author: 'Priya Deshmukh',
            city: 'Pune',
            rating: 5,
            date: '2026-11-24',
            title: 'Smooth, silent, and premium build quality',
            comment: `Ridden ${scooter.name} for over 900 km now. Suspension handles city speed breakers comfortably and real-world range matches expectations.`,
          },
          {
            id: `fb-${scooter.id}-2`,
            author: 'Karan Patel',
            city: 'Ahmedabad',
            rating: 4,
            date: '2026-10-16',
            title: 'Great value vs petrol scooters',
            comment: `Home charging is effortless and the minimal dashboard looks super clean even in afternoon sun. Brakes feel confident in traffic.`,
          },
        ]
      : [];

  const combinedReviews = [...(userReviews[scooter.id] || []), ...scooter.reviews, ...fallbackReviews];

  // Dynamic rating breakdown (5★ -> 1★)
  const avgRating = combinedReviews.length
    ? combinedReviews.reduce((sum, r) => sum + r.rating, 0) / combinedReviews.length
    : scooter.rating;
  const ratingCounts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: combinedReviews.filter((r) => r.rating === star).length,
    pct: combinedReviews.length
      ? Math.round((combinedReviews.filter((r) => r.rating === star).length / combinedReviews.length) * 100)
      : 0,
  }));

  const related = [
    SCOOTERS.find((s) => s.id === 'model-s' && s.id !== scooter.id),
    SCOOTERS.find((s) => s.id === 'model-x' && s.id !== scooter.id),
    ...SCOOTERS.filter((s) => s.id !== scooter.id),
  ]
    .filter(Boolean)
    .filter((v, i, a) => a.findIndex((x) => x.id === v.id) === i)
    .slice(0, 2);

  const goToSlide = (nextIdx) => {
    const wrapped = (nextIdx + gallerySlides.length) % gallerySlides.length;
    setSlideDir(nextIdx >= slideIdx ? 1 : -1);
    setSlideIdx(wrapped);
    const target = gallerySlides[wrapped];
    if (target && target.colorIdx !== null) {
      setColorIdx(target.colorIdx);
    }
  };

  const selectColor = (idx) => {
    setSlideDir(idx >= colorIdx ? 1 : -1);
    setColorIdx(idx);
    setSlideIdx(idx);
  };

  const handleDragEnd = (_event, info) => {
    if (info.offset.x < -55) goToSlide(slideIdx + 1);
    else if (info.offset.x > 55) goToSlide(slideIdx - 1);
  };

  const handleAddPrimary = (openDrawer = true) => {
    addToCart(scooter, activeColor, 1, openDrawer);
    if (addHelmet && helmetAccessory) {
      addAccessoryToCart(helmetAccessory, 1, openDrawer);
    }
  };

  const handleBuyNow = () => {
    handleAddPrimary(false);
    navigate('/checkout');
  };

  const checkPincode = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      setPincodeResult({ ok: false, text: 'Enter a valid 6-digit Indian PIN code (e.g. 560038).' });
      return;
    }
    setPincodeResult({
      ok: true,
      text: `Studio delivery & home charger setup available in 5–7 days for PIN ${pincode.trim()}.`,
    });
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) {
      showToast('Please enter your name and review comment.', 'error');
      return;
    }
    addReview(scooter.id, {
      author: revName.trim(),
      city: revCity.trim() || 'India',
      rating: revRating,
      title: revTitle.trim() || 'Clean, quiet ride',
      comment: revComment.trim(),
    });
    setRevName('');
    setRevCity('');
    setRevTitle('');
    setRevComment('');
    setRevRating(5);
  };

  const specRows = [
    ['Range', scooter.specs.rangeLabel],
    ['Motor Power', scooter.specs.motorPower],
    ['Top Speed', `${scooter.specs.topSpeedKmh} km/h`],
    ['Battery', scooter.specs.batteryCapacity],
    ['Charging Time', scooter.specs.chargingTime],
    ['Weight', `${scooter.specs.weightKg} kg`],
    ['Brakes', scooter.specs.brakes],
    ['Suspension', scooter.specs.suspension],
    ['IP Rating', scooter.specs.waterRating],
    ['Smart App', scooter.specs.connectivity],
    ['Warranty', scooter.specs.warranty],
  ];

  const totalWithBundle = scooter.price + (addHelmet && helmetAccessory ? helmetAccessory.price : 0);

  return (
    <div className="pb-28 lg:pb-12">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1320px] px-4 pt-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#5C5750]">
          <Link to="/" className="hover:text-[#1C1A17]">Home</Link>
          <span>/</span>
          <Link to="/scooters" className="hover:text-[#1C1A17]">Scooters</Link>
          <span>/</span>
          <span className="font-semibold text-[#1C1A17]">{scooter.name}</span>
        </div>
      </div>

      {/* Main Split — Flipkart/Amazon Swipeable Multi-Image Gallery */}
      <section className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Gallery */}
          <div className="lg:col-span-7">
            <div className="flex flex-col-reverse gap-3.5 sm:flex-row sm:gap-4">
              {/* Vertical (Desktop) / Horizontal Scrollable (Mobile) Thumbnail Strip */}
              <div className="flex gap-2.5 overflow-x-auto pb-1 sm:w-[86px] sm:shrink-0 sm:flex-col sm:overflow-y-auto sm:max-h-[470px] sm:pb-0">
                {gallerySlides.map((slide, idx) => {
                  const active = idx === slideIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      aria-label={`View ${slide.label}`}
                      className={`group relative h-16 w-20 shrink-0 sm:h-16 sm:w-full overflow-hidden rounded-[4px] border bg-[#F3EFE7] transition ${
                        active
                          ? 'border-[#9E6B40] ring-2 ring-[#9E6B40]/60'
                          : 'border-[#D6CFC3] opacity-75 hover:opacity-100 hover:border-[#1C1A17]'
                      }`}
                    >
                      <img
                        src={slide.src}
                        alt={slide.label}
                        style={{ filter: slide.filter }}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Main Swipeable Viewer */}
              <div className="min-w-0 flex-1">
                <div
                  onMouseEnter={() => setZoomed(true)}
                  onMouseLeave={() => setZoomed(false)}
                  className="relative aspect-[4/3] overflow-hidden rounded-[6px] border border-[#D6CFC3] bg-[#F3EFE7] select-none"
                >
                  {/* Ambient glow */}
                  <motion.div
                    animate={{ backgroundColor: activeColor.glow || 'rgba(244,243,239,0.7)' }}
                    transition={{ duration: 0.45 }}
                    className="pointer-events-none absolute inset-x-10 bottom-6 h-24 rounded-full blur-3xl opacity-70"
                  />

                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeSlide.id}
                      src={activeSlide.src}
                      alt={`${scooter.name} - ${activeSlide.label}`}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.22}
                      onDragEnd={handleDragEnd}
                      initial={{ opacity: 0, x: slideDir * 44, scale: 0.97 }}
                      animate={{ opacity: 1, x: 0, scale: zoomed ? 1.1 : 1 }}
                      exit={{ opacity: 0, x: slideDir * -36, scale: 0.97 }}
                      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                      style={{ filter: activeSlide.filter }}
                      className="relative h-full w-full cursor-grab object-cover active:cursor-grabbing"
                    />
                  </AnimatePresence>

                  {/* Top-left Stock Badge */}
                  <span className="absolute left-3.5 top-3.5 rounded-[2px] border border-[#D6CFC3] bg-[#FCFBF9]/92 px-2.5 py-1 font-display text-[10px] font-bold tracking-[0.1em] uppercase text-[#1C1A17]">
                    {scooter.stockStatus}
                  </span>

                  {/* Top-right Counter Badge (Flipkart/Amazon style) */}
                  <span className="absolute right-3.5 top-3.5 rounded-full bg-[#1E2429]/85 px-2.5 py-1 font-display text-[10px] font-bold tabular-nums text-white backdrop-blur-sm">
                    {slideIdx + 1} / {gallerySlides.length}
                  </span>

                  {/* Left / Right Swipe Arrows */}
                  <button
                    type="button"
                    onClick={() => goToSlide(slideIdx - 1)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#D6CFC3] bg-[#FCFBF9]/92 text-[#1C1A17] shadow-md transition hover:scale-105 hover:bg-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goToSlide(slideIdx + 1)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#D6CFC3] bg-[#FCFBF9]/92 text-[#1C1A17] shadow-md transition hover:scale-105 hover:bg-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>

                  {/* Bottom Active Angle Caption */}
                  <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#1E2429]/80 px-3.5 py-1 text-[11px] font-medium text-[#FCFBF9] backdrop-blur-sm whitespace-nowrap">
                    {activeSlide.label} · Swipe to explore
                  </div>
                </div>

                {/* Dot Indicators */}
                <div className="mt-3 flex items-center justify-center gap-1.5">
                  {gallerySlides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      aria-label={`Go to image ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === slideIdx ? 'w-6 bg-[#9E6B40]' : 'w-2 bg-[#CFC8BC] hover:bg-[#5C5750]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Purchase Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-[12px] text-[#5C5750]">
              <a
                href="#reviews-section"
                className="inline-flex items-center gap-1 rounded-[3px] bg-[#1E2429] px-2 py-0.5 font-semibold text-white tabular-nums hover:bg-[#9E6B40]"
              >
                {avgRating.toFixed(1)} <Star className="h-3 w-3 fill-current" />
              </a>
              <a href="#reviews-section" className="underline-offset-4 hover:underline">
                {combinedReviews.length} Reviews
              </a>
              <span>·</span>
              <span>{scooter.category}</span>
            </div>

            <h1 className="mt-2.5 font-display text-[30px] sm:text-[38px] font-extrabold leading-[1.08] text-[#1C1A17]">
              {scooter.name}
            </h1>
            <p className="mt-2 text-[14px] leading-relaxed text-[#5C5750]">
              {scooter.description}
            </p>

            {/* Color Swatches */}
            <div className="mt-5">
              <div className="mb-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#1C1A17]">
                Colors:{' '}
                <motion.span
                  key={activeColor.name}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-normal normal-case text-[#9E6B40]"
                >
                  {activeColor.name}
                </motion.span>
              </div>
              <div className="flex flex-wrap gap-3">
                {scooter.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => selectColor(idx)}
                    aria-label={c.name}
                    className={`h-10 w-10 sm:h-8 sm:w-8 rounded-full border transition ${
                      idx === colorIdx
                        ? 'border-[#1C1A17] ring-2 ring-[#9E6B40] ring-offset-2 ring-offset-[#FCFBF9]'
                        : 'border-[#CFC8BC] hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Pricing + EMI Modal */}
            <div className="mt-6 flex flex-wrap items-baseline gap-3 tabular-nums">
              <span className="font-display text-[30px] sm:text-[32px] font-extrabold text-[#1C1A17]">
                {formatPrice(totalWithBundle)}
              </span>
              {scooter.originalPrice > scooter.price && (
                <span className="text-[15px] text-[#5C5750] line-through">
                  {formatPrice(scooter.originalPrice)}
                </span>
              )}
              <button
                type="button"
                onClick={() => setEmiModalOpen(true)}
                className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#9E6B40] underline underline-offset-4 hover:text-[#855732]"
              >
                <Calculator className="h-3.5 w-3.5" /> View EMI Plans
              </button>
            </div>

            {/* Bundle Toggle */}
            {helmetAccessory && (
              <label className="mt-4 flex cursor-pointer items-center justify-between rounded-[4px] border border-[#D6CFC3] bg-[#F3EFE7]/70 px-4 py-3 text-[13px] transition hover:border-[#9E6B40]">
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={addHelmet}
                    onChange={(e) => setAddHelmet(e.target.checked)}
                    className="h-4 w-4 accent-[#9E6B40]"
                  />
                  <span>
                    <strong className="text-[#1C1A17]">+ Add Smart Helmet</strong>
                    <span className="block text-[11px] text-[#5C5750]">
                      ISI-certified, tinted visor &amp; Bluetooth pod
                    </span>
                  </span>
                </span>
                <span className="font-display font-bold tabular-nums text-[#1C1A17]">
                  {formatPrice(helmetAccessory.price)}
                </span>
              </label>
            )}

            {/* Action Buttons */}
            <div className="mt-6 space-y-2.5">
              <div className="flex gap-2.5">
                <Link
                  to={`/test-ride?model=${scooter.slug}`}
                  className="flex h-12 flex-1 items-center justify-center rounded-[3px] border border-[#1E2429] font-display text-[11px] sm:text-[12px] font-bold tracking-[0.06em] uppercase text-[#1E2429] transition hover:bg-[#F3EFE7]"
                >
                  Book Test Ride
                </Link>
                <button
                  type="button"
                  onClick={() => handleAddPrimary(true)}
                  className="flex h-12 flex-1 items-center justify-center rounded-[3px] bg-[#1E2429] font-display text-[11px] sm:text-[12px] font-bold tracking-[0.06em] uppercase text-white transition hover:bg-[#2F373E]"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(scooter.id)}
                  aria-label="Toggle wishlist"
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[3px] border transition ${
                    isWishlisted
                      ? 'border-[#9E6B40] bg-[#9E6B40] text-white'
                      : 'border-[#D6CFC3] text-[#1C1A17] hover:border-[#1C1A17]'
                  }`}
                >
                  <Heart className="h-5 w-5" fill={isWishlisted ? 'currentColor' : 'none'} />
                </button>
              </div>
              <button
                type="button"
                onClick={handleBuyNow}
                className="flex h-11 w-full items-center justify-center rounded-[3px] bg-[#9E6B40] font-display text-[12px] font-bold tracking-[0.08em] uppercase text-white transition hover:bg-[#855732]"
              >
                Buy Now · {formatPrice(totalWithBundle)}
              </button>
            </div>

            {/* Pincode Checker */}
            <form onSubmit={checkPincode} className="mt-5 rounded-[4px] border border-[#D6CFC3] bg-[#F3EFE7]/50 p-4">
              <label className="mb-2 flex items-center gap-1.5 text-[12px] font-semibold text-[#1C1A17]">
                <MapPin className="h-3.5 w-3.5 text-[#9E6B40]" /> Check Delivery &amp; Studio Setup
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit PIN (e.g. 560038)"
                  className="h-10 min-w-0 flex-1 rounded-[3px] border border-[#D6CFC3] bg-white px-3 text-[13px]"
                />
                <button
                  type="submit"
                  className="h-10 shrink-0 rounded-[3px] border border-[#1C1A17] px-4 font-display text-[11px] font-bold uppercase hover:bg-[#1C1A17] hover:text-white"
                >
                  Check
                </button>
              </div>
              {pincodeResult && (
                <p className={`mt-2 flex items-start gap-1.5 text-[12px] ${pincodeResult.ok ? 'text-[#2D6A4F]' : 'text-red-700'}`}>
                  {pincodeResult.ok && <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" />}
                  {pincodeResult.text}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="mb-6 font-display text-[22px] font-extrabold text-[#1C1A17]">
          Specifications
        </h2>
        <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {[
            { icon: Gauge, label: 'Top Speed', val: `${scooter.specs.topSpeedKmh} km/h` },
            { icon: BatteryCharging, label: 'Range', val: scooter.specs.rangeLabel },
            { icon: Zap, label: 'Motor', val: scooter.specs.motorPower },
            { icon: Timer, label: '0–40 km/h', val: scooter.specs.zeroToForty },
            { icon: Weight, label: 'Weight', val: `${scooter.specs.weightKg} kg` },
            { icon: ShieldCheck, label: 'IP Rating', val: scooter.specs.waterRating },
          ].map((tile) => (
            <div key={tile.label} className="rounded-[5px] border border-[#D6CFC3] bg-white p-4 transition hover:border-[#9E6B40]">
              <tile.icon className="h-4 w-4 text-[#9E6B40]" />
              <div className="mt-2 text-[11px] uppercase tracking-[0.06em] text-[#5C5750]">{tile.label}</div>
              <div className="font-display text-[14px] font-bold text-[#1C1A17] tabular-nums">{tile.val}</div>
            </div>
          ))}
        </div>
        <div className="overflow-hidden rounded-[6px] border border-[#D6CFC3] bg-white">
          <table className="w-full text-left text-[13px]">
            <tbody className="divide-y divide-[#EBE4D9]">
              {specRows.map(([k, v]) => (
                <tr key={k} className="hover:bg-[#F3EFE7]/50">
                  <th className="w-2/5 px-5 py-3.5 font-semibold text-[#5C5750]">{k}</th>
                  <td className="px-5 py-3.5 font-medium text-[#1C1A17]">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Related & Recommended Scooters */}
      <section className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="mb-6 font-display text-[22px] font-extrabold text-[#1C1A17]">
          Related &amp; Recommended Scooters
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {related.map((rel, idx) => {
            const isBronze = rel.cardTheme === 'bronze' || idx === 1;
            return (
              <Link
                key={rel.id}
                to={`/scooter/${rel.slug}`}
                className="group overflow-hidden rounded-[6px] border border-[#D6CFC3] bg-white transition hover:shadow-[0_18px_36px_rgba(28,26,23,0.12)]"
              >
                <div
                  className={`relative flex min-h-[220px] flex-col-reverse gap-4 overflow-hidden p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 ${
                    isBronze
                      ? 'bg-gradient-to-br from-[#8B7B64] via-[#6F614E] to-[#4A4135]'
                      : 'bg-gradient-to-br from-[#373E44] via-[#262C31] to-[#171B1E]'
                  }`}
                >
                  <div className="relative z-10 sm:self-start text-white">
                    <div className="font-display text-[20px] sm:text-[22px] font-extrabold">{rel.name}</div>
                    <div className="text-[12px] text-white/75">{rel.colors[0].name}</div>
                    <div className="mt-2 sm:mt-3 font-display text-[15px] font-bold tabular-nums text-[#F3EFE7]">
                      {formatPrice(rel.price)}
                    </div>
                  </div>
                  <img
                    src={rel.colors[0].image}
                    alt={rel.name}
                    className="aspect-[4/3] w-full rounded-[4px] object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[190px] sm:w-[58%]"
                  />
                </div>
                <div className="flex items-center justify-between px-5 py-3.5 text-[13px] font-semibold text-[#1C1A17]">
                  <span>{rel.tagline}</span>
                  <span className="text-[#9E6B40] group-hover:underline">View →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Upgraded Flipkart/Amazon Style Ratings & Reviews Section */}
      <section id="reviews-section" className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 border-b border-[#EBE4D9] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-display text-[10px] font-bold tracking-[0.14em] uppercase text-[#9E6B40]">
              Verified Owner Feedback
            </span>
            <h2 className="mt-1 font-display text-[22px] sm:text-[26px] font-extrabold uppercase text-[#1C1A17]">
              Ratings &amp; Reviews
            </h2>
          </div>
          <span className="text-[13px] text-[#5C5750] tabular-nums">
            {combinedReviews.length} verified reviews · Average {avgRating.toFixed(1)} / 5
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Rating Breakdown Card + Write a Review */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[6px] border border-[#D6CFC3] bg-[#FCFBF9] p-6">
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div className="font-display text-[42px] font-extrabold leading-none text-[#1C1A17] tabular-nums">
                    {avgRating.toFixed(1)}
                  </div>
                  <div className="mt-1.5 flex items-center justify-center gap-0.5 text-[#9E6B40]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${i < Math.round(avgRating) ? 'fill-current' : 'text-[#CFC8BC]'}`}
                      />
                    ))}
                  </div>
                  <div className="mt-1 text-[11px] text-[#5C5750] tabular-nums">
                    {combinedReviews.length} Reviews
                  </div>
                </div>

                {/* Distribution Bars */}
                <div className="flex-1 space-y-2">
                  {ratingCounts.map((row) => (
                    <div key={row.star} className="flex items-center gap-2 text-[11px] tabular-nums">
                      <span className="w-6 font-semibold text-[#1C1A17]">{row.star}★</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#EBE4D9]">
                        <div
                          className="h-full rounded-full bg-[#9E6B40] transition-all duration-500"
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                      <span className="w-7 text-right text-[#5C5750]">{row.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <form
              onSubmit={handleReviewSubmit}
              className="rounded-[6px] border border-[#D6CFC3] bg-[#F3EFE7]/70 p-6 space-y-4"
            >
              <h3 className="font-display text-[15px] font-extrabold uppercase text-[#1C1A17]">
                Write a Review
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                  placeholder="Your name"
                  className="h-10 rounded-[3px] border border-[#D6CFC3] bg-white px-3 text-[13px]"
                />
                <input
                  type="text"
                  value={revCity}
                  onChange={(e) => setRevCity(e.target.value)}
                  placeholder="City"
                  className="h-10 rounded-[3px] border border-[#D6CFC3] bg-white px-3 text-[13px]"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[12px] font-semibold text-[#5C5750]">Rating:</span>
                {[1, 2, 3, 4, 5].map((r) => (
                  <button key={r} type="button" onClick={() => setRevRating(r)} aria-label={`${r} stars`}>
                    <Star className={`h-5 w-5 ${r <= revRating ? 'fill-[#9E6B40] text-[#9E6B40]' : 'text-[#CFC8BC]'}`} />
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={revTitle}
                onChange={(e) => setRevTitle(e.target.value)}
                placeholder="Review headline"
                className="h-10 w-full rounded-[3px] border border-[#D6CFC3] bg-white px-3 text-[13px]"
              />
              <textarea
                rows={3}
                required
                value={revComment}
                onChange={(e) => setRevComment(e.target.value)}
                placeholder="Share your real-world range, comfort, or build impression..."
                className="w-full rounded-[3px] border border-[#D6CFC3] bg-white p-3 text-[13px]"
              />
              <button
                type="submit"
                className="h-11 w-full rounded-[3px] bg-[#9E6B40] font-display text-[11px] font-bold uppercase text-white transition hover:bg-[#855732]"
              >
                Publish Review
              </button>
            </form>
          </div>

          {/* Right: Reviews Feed */}
          <div className="lg:col-span-7 space-y-4">
            {combinedReviews.map((rev) => {
              const voteCount = (helpfulVotes[rev.id] || 0) + 4;
              return (
                <article
                  key={rev.id}
                  className="rounded-[6px] border border-[#D6CFC3] bg-white p-5 transition hover:border-[#9E6B40]/60 hover:shadow-[0_10px_24px_rgba(28,26,23,0.05)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-0.5 rounded-[3px] bg-[#1E2429] px-2 py-0.5 text-[11px] font-bold text-white tabular-nums">
                        {rev.rating} <Star className="h-2.5 w-2.5 fill-current text-[#E2B78E]" />
                      </span>
                      <h3 className="font-display text-[14px] font-bold text-[#1C1A17]">{rev.title}</h3>
                    </div>
                    <span className="text-[11px] text-[#5C5750] tabular-nums">{rev.date}</span>
                  </div>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#5C5750]">{rev.comment}</p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#EBE4D9] pt-3 text-[11px]">
                    <div className="flex items-center gap-1.5 font-semibold text-[#1C1A17]">
                      <span>{rev.author}</span>
                      <span className="font-normal text-[#5C5750]">· {rev.city}</span>
                      <span className="inline-flex items-center gap-1 rounded-[2px] bg-[#F3EFE7] px-1.5 py-0.5 text-[10px] font-semibold text-[#3F5135]">
                        <BadgeCheck className="h-3 w-3" /> Verified Rider
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setHelpfulVotes((prev) => ({
                          ...prev,
                          [rev.id]: prev[rev.id] ? 0 : 1,
                        }))
                      }
                      className={`inline-flex items-center gap-1 rounded-[3px] border px-2.5 py-1 text-[11px] font-medium transition ${
                        helpfulVotes[rev.id]
                          ? 'border-[#9E6B40] bg-[#F3EFE7] text-[#9E6B40]'
                          : 'border-[#D6CFC3] text-[#5C5750] hover:border-[#1C1A17]'
                      }`}
                    >
                      <ThumbsUp className="h-3 w-3" /> Helpful ({voteCount})
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* EMI Modal */}
      <AnimatePresence>
        {emiModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEmiModalOpen(false)}
              className="fixed inset-0 z-50 bg-[#1C1A17]/50 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="fixed inset-x-4 top-1/2 z-50 mx-auto max-h-[90vh] max-w-[900px] -translate-y-1/2 overflow-y-auto rounded-[8px] border border-[#D6CFC3] bg-[#FCFBF9] p-4 shadow-2xl"
            >
              <div className="mb-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setEmiModalOpen(false)}
                  aria-label="Close EMI modal"
                  className="flex h-9 w-9 items-center justify-center rounded-[4px] hover:bg-[#F3EFE7]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <SavingsCalculator defaultPrice={totalWithBundle} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-between gap-2 border-t border-[#D6CFC3] bg-[#FCFBF9]/95 px-3.5 py-2.5 backdrop-blur-md lg:hidden">
        <div className="min-w-0 shrink-0">
          <div className="truncate font-display text-[10px] font-bold uppercase text-[#5C5750]">{scooter.name}</div>
          <div className="font-display text-[15px] sm:text-[17px] font-extrabold tabular-nums text-[#1C1A17]">
            {formatPrice(totalWithBundle)}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <Link
            to={`/test-ride?model=${scooter.slug}`}
            className="flex h-11 items-center justify-center rounded-[3px] border border-[#1E2429] px-3 font-display text-[10px] font-bold tracking-[0.04em] uppercase text-[#1E2429]"
          >
            Test Ride
          </Link>
          <button
            type="button"
            onClick={() => handleAddPrimary(true)}
            className="h-11 rounded-[3px] bg-[#9E6B40] px-4 font-display text-[10px] font-bold tracking-[0.05em] uppercase text-white"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
