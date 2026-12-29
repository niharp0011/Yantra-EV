import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BatteryCharging,
  Calculator,
  Check,
  Gauge,
  Heart,
  MapPin,
  ShieldCheck,
  Star,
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
  const [slideDir, setSlideDir] = useState(1);
  const [angleLabel, setAngleLabel] = useState('Studio Profile');
  const [addHelmet, setAddHelmet] = useState(false);
  const [emiModalOpen, setEmiModalOpen] = useState(false);
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState(null);
  const [zoomed, setZoomed] = useState(false);

  const [revName, setRevName] = useState('');
  const [revCity, setRevCity] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState('');
  const [revComment, setRevComment] = useState('');

  useEffect(() => {
    setColorIdx(0);
    setAddHelmet(false);
    setPincodeResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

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
  const imgFilter = VARIANT_FILTERS[activeColor.name] || 'none';
  const isWishlisted = wishlist.includes(scooter.id);
  const combinedReviews = [...(userReviews[scooter.id] || []), ...scooter.reviews];
  const related = [
    SCOOTERS.find((s) => s.id === 'model-s' && s.id !== scooter.id),
    SCOOTERS.find((s) => s.id === 'model-x' && s.id !== scooter.id),
    ...SCOOTERS.filter((s) => s.id !== scooter.id),
  ]
    .filter(Boolean)
    .filter((v, i, a) => a.findIndex((x) => x.id === v.id) === i)
    .slice(0, 2);

  const selectColor = (idx) => {
    if (idx === colorIdx) return;
    setSlideDir(idx > colorIdx ? 1 : -1);
    setColorIdx(idx);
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
    <div className="pb-24 lg:pb-12">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1320px] px-4 pt-6 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-[12px] text-[#5C5750]">
          <Link to="/" className="hover:text-[#1C1A17]">Home</Link>
          <span>/</span>
          <Link to="/scooters" className="hover:text-[#1C1A17]">Scooters</Link>
          <span>/</span>
          <span className="font-semibold text-[#1C1A17]">{scooter.name}</span>
        </div>
      </div>

      {/* Main Split matching reference layout */}
      <section className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Gallery with Animated Color Crossfade */}
          <div className="lg:col-span-7">
            <div className="flex flex-col-reverse gap-3.5 sm:flex-row sm:gap-4">
              <div className="flex gap-2.5 overflow-x-auto pb-1 sm:w-20 sm:shrink-0 sm:flex-col sm:overflow-visible sm:pb-0">
                {scooter.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => selectColor(idx)}
                    aria-label={`View ${c.name}`}
                    className={`h-16 w-20 shrink-0 sm:h-auto sm:w-full aspect-[4/3] overflow-hidden rounded-[4px] border bg-[#F3EFE7] transition ${
                      idx === colorIdx
                        ? 'border-[#1E2429] ring-1 ring-[#9E6B40]'
                        : 'border-[#D6CFC3] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={c.image}
                      alt={c.name}
                      style={{ filter: VARIANT_FILTERS[c.name] || 'none' }}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>

              <div className="flex-1">
                <div
                  onMouseEnter={() => setZoomed(true)}
                  onMouseLeave={() => setZoomed(false)}
                  className="relative aspect-[4/3] overflow-hidden rounded-[6px] border border-[#D6CFC3] bg-[#F3EFE7] cursor-zoom-in"
                >
                  {/* Dynamic Ambient Glow behind scooter matching selected color */}
                  <motion.div
                    animate={{ backgroundColor: activeColor.glow || 'rgba(244,243,239,0.7)' }}
                    transition={{ duration: 0.45 }}
                    className="pointer-events-none absolute inset-x-10 bottom-6 h-24 rounded-full blur-3xl opacity-70"
                  />

                  <AnimatePresence mode="wait">
                    <motion.img
                      key={`${scooter.id}-${activeColor.name}-${angleLabel}`}
                      src={activeColor.image}
                      alt={`${scooter.name} in ${activeColor.name}`}
                      initial={{ opacity: 0, x: slideDir * 36, scale: 0.96 }}
                      animate={{ opacity: 1, x: 0, scale: zoomed ? 1.12 : 1 }}
                      exit={{ opacity: 0, x: slideDir * -28, scale: 0.97 }}
                      transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                      style={{ filter: imgFilter }}
                      className="relative h-full w-full object-cover"
                    />
                  </AnimatePresence>

                  <span className="absolute left-4 top-4 rounded-[2px] border border-[#D6CFC3] bg-[#FCFBF9]/92 px-2.5 py-1 font-display text-[10px] font-bold tracking-[0.1em] uppercase text-[#1C1A17]">
                    {scooter.stockStatus}
                  </span>
                </div>

                {/* Angle Tabs */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {['Studio Profile', '3/4 Front', 'Rear Quarter', '360° Preview'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setAngleLabel(tab)}
                      className={`rounded-[3px] border px-3 py-1.5 text-[11px] font-semibold transition ${
                        angleLabel === tab
                          ? 'border-[#1E2429] bg-[#1E2429] text-white'
                          : 'border-[#D6CFC3] bg-[#FCFBF9] text-[#5C5750] hover:border-[#9E6B40]'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Purchase Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-[12px] text-[#5C5750]">
              <span className="inline-flex items-center gap-1 font-semibold text-[#1C1A17] tabular-nums">
                <Star className="h-3.5 w-3.5 fill-[#9E6B40] text-[#9E6B40]" />
                {scooter.rating.toFixed(1)}
              </span>
              <span>·</span>
              <span>{combinedReviews.length} Reviews</span>
              <span>·</span>
              <span>{scooter.category}</span>
            </div>

            <h1 className="mt-2 font-display text-[32px] sm:text-[38px] font-extrabold text-[#1C1A17]">
              {scooter.name}
            </h1>
            <p className="mt-2 text-[14px] leading-relaxed text-[#5C5750]">
              {scooter.description}
            </p>

            {/* Animated Color Swatches */}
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

            {/* Pricing + EMI Modal Trigger */}
            <div className="mt-6 flex flex-wrap items-baseline gap-3 tabular-nums">
              <span className="font-display text-[32px] font-extrabold text-[#1C1A17]">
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

            {/* Included Accessories Bundle Toggle */}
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

            {/* Buttons */}
            <div className="mt-6 space-y-2.5">
              <div className="flex gap-2.5">
                <Link
                  to={`/test-ride?model=${scooter.slug}`}
                  className="flex h-12 flex-1 items-center justify-center rounded-[3px] border border-[#1E2429] font-display text-[12px] font-bold tracking-[0.06em] uppercase text-[#1E2429] transition hover:bg-[#F3EFE7]"
                >
                  Book Test Ride
                </Link>
                <button
                  type="button"
                  onClick={() => handleAddPrimary(true)}
                  className="flex h-12 flex-1 items-center justify-center rounded-[3px] bg-[#1E2429] font-display text-[12px] font-bold tracking-[0.06em] uppercase text-white transition hover:bg-[#2F373E]"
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

            {/* Pincode Delivery Checker */}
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
                  className="h-9 flex-1 rounded-[3px] border border-[#D6CFC3] bg-white px-3 text-[13px]"
                />
                <button
                  type="submit"
                  className="h-9 rounded-[3px] border border-[#1C1A17] px-4 font-display text-[11px] font-bold uppercase hover:bg-[#1C1A17] hover:text-white"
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

      {/* Full Specifications Table */}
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
            <div key={tile.label} className="rounded-[5px] border border-[#D6CFC3] bg-white p-4">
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

      {/* Related & Recommended Scooters — Exact Diagonal Slate & Bronze Split Cards */}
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

      {/* Reviews + Write a Review */}
      <section className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-[20px] font-extrabold uppercase text-[#1C1A17]">
              Customer Reviews ({combinedReviews.length})
            </h2>
            {combinedReviews.length === 0 ? (
              <div className="rounded-[5px] border border-[#D6CFC3] bg-[#F3EFE7]/50 p-6 text-[13px] text-[#5C5750]">
                No reviews yet for {scooter.name}. Be the first to share your experience!
              </div>
            ) : (
              combinedReviews.map((rev) => (
                <article key={rev.id} className="rounded-[5px] border border-[#D6CFC3] bg-white p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#9E6B40]">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] text-[#5C5750] tabular-nums">{rev.date}</span>
                  </div>
                  <h3 className="mt-2 font-display text-[14px] font-bold text-[#1C1A17]">{rev.title}</h3>
                  <p className="mt-1 text-[13px] text-[#5C5750]">{rev.comment}</p>
                  <div className="mt-2 text-[11px] font-semibold text-[#1C1A17]">
                    {rev.author} <span className="font-normal text-[#5C5750]">· {rev.city}</span>
                  </div>
                </article>
              ))
            )}
          </div>

          <form
            onSubmit={handleReviewSubmit}
            className="lg:col-span-5 rounded-[6px] border border-[#D6CFC3] bg-[#F3EFE7]/70 p-6 space-y-4 self-start"
          >
            <h3 className="font-display text-[15px] font-extrabold uppercase text-[#1C1A17]">
              Write a Review
            </h3>
            <div className="grid grid-cols-2 gap-3">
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
              className="h-10 w-full rounded-[3px] bg-[#9E6B40] font-display text-[11px] font-bold uppercase text-white hover:bg-[#855732]"
            >
              Publish Review
            </button>
          </form>
        </div>
      </section>

      {/* EMI Calculator Modal */}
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
              className="fixed inset-x-4 top-1/2 z-50 mx-auto max-w-[900px] -translate-y-1/2 overflow-y-auto max-h-[90vh] rounded-[8px] border border-[#D6CFC3] bg-[#FCFBF9] p-4 shadow-2xl"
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
        <div className="flex items-center gap-1.5 shrink-0">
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
