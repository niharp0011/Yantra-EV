import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Heart,
  Menu,
  Package,
  Search,
  ShoppingCart,
  X,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useStore } from '../context/StoreContext';
import { SCOOTERS, formatPrice } from '../data/scooters';

export default function Navbar() {
  const { cartCount, wishlist, setCartOpen, setWishlistOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const searchRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SCOOTERS.slice(0, 4);
    return SCOOTERS.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [query]);

  const navLinkClass = ({ isActive }) =>
    `relative py-1 text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors ${
      isActive ? 'text-[#1C1A17]' : 'text-[#5C5750] hover:text-[#1C1A17]'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#FCFBF9]/92 backdrop-blur-md border-b border-[#D6CFC3] shadow-[0_2px_16px_rgba(28,26,23,0.04)]'
          : 'bg-[#FCFBF9]/95 border-b border-[#EBE4D9]'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Yantrashree Home" className="shrink-0">
          <BrandLogo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <NavLink
              to="/scooters"
              className={({ isActive }) =>
                `inline-flex items-center gap-1 py-1 text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                  isActive ? 'text-[#1C1A17] border-b border-[#1C1A17]' : 'text-[#5C5750] hover:text-[#1C1A17]'
                }`
              }
            >
              SCOOTERS <ChevronDown className="h-3.5 w-3.5" />
            </NavLink>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 top-full pt-3 w-[540px]"
                >
                  <div className="rounded-[6px] border border-[#D6CFC3] bg-[#FCFBF9] p-5 shadow-[0_18px_40px_rgba(28,26,23,0.1)]">
                    <div className="mb-3 flex items-center justify-between border-b border-[#EBE4D9] pb-2">
                      <span className="font-display text-[11px] font-bold tracking-[0.1em] uppercase text-[#1C1A17]">
                        Explore Lineup
                      </span>
                      <Link
                        to="/scooters"
                        onClick={() => setMegaOpen(false)}
                        className="text-[11px] font-semibold text-[#9E6B40] underline underline-offset-4 hover:text-[#855732]"
                      >
                        View all 12 models
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {SCOOTERS.slice(0, 4).map((s) => (
                        <Link
                          key={s.id}
                          to={`/scooter/${s.slug}`}
                          onClick={() => setMegaOpen(false)}
                          className="group flex items-center gap-3 rounded-[4px] border border-transparent p-2 transition hover:border-[#D6CFC3] hover:bg-[#F3EFE7]"
                        >
                          <img
                            src={s.colors[0].image}
                            alt={s.name}
                            className="h-14 w-16 rounded-[3px] bg-[#F3EFE7] object-cover"
                          />
                          <div className="min-w-0">
                            <div className="font-display text-[12px] font-bold text-[#1C1A17] group-hover:text-[#9E6B40]">
                              {s.name}
                            </div>
                            <div className="text-[11px] text-[#5C5750] tabular-nums">
                              {s.specs.rangeKm} km · {formatPrice(s.price)}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/accessories" className={navLinkClass}>
            ACCESSORIES
          </NavLink>
          <NavLink to="/technology" className={navLinkClass}>
            TECH
          </NavLink>
          <NavLink to="/compare" className={navLinkClass}>
            COMPARE
          </NavLink>
          <NavLink to="/test-ride" className={navLinkClass}>
            TEST RIDE
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            ABOUT
          </NavLink>
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-0.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search scooters"
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-[4px] text-[#1C1A17] transition hover:bg-[#F3EFE7]"
          >
            <Search className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" strokeWidth={1.7} />
          </button>

          <Link
            to="/orders"
            aria-label="Orders and bookings"
            className="hidden sm:flex h-10 w-10 items-center justify-center rounded-[4px] text-[#1C1A17] transition hover:bg-[#F3EFE7]"
          >
            <Package className="h-[18px] w-[18px]" strokeWidth={1.7} />
          </Link>

          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label="Open wishlist"
            className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-[4px] text-[#1C1A17] transition hover:bg-[#F3EFE7]"
          >
            <Heart className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" strokeWidth={1.7} />
            {wishlist.length > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#9E6B40] px-1 text-[10px] font-bold text-white tabular-nums">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Open cart"
            className="relative flex h-9 w-9 sm:w-auto sm:h-10 items-center justify-center sm:gap-1.5 rounded-[4px] sm:px-2.5 text-[12px] font-medium text-[#1C1A17] transition hover:bg-[#F3EFE7]"
          >
            <ShoppingCart className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" strokeWidth={1.7} />
            <span className="hidden sm:inline tabular-nums">Cart: {cartCount}</span>
            {cartCount > 0 && (
              <span className="sm:hidden absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#9E6B40] px-1 text-[10px] font-bold text-white tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="flex lg:hidden h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-[4px] text-[#1C1A17] hover:bg-[#F3EFE7]"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Expandable Live Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-[#EBE4D9] bg-[#FCFBF9]"
          >
            <div className="mx-auto max-w-[820px] px-4 py-4">
              <div className="flex items-center gap-2 rounded-[4px] border border-[#D6CFC3] bg-white px-3">
                <Search className="h-4 w-4 text-[#5C5750]" />
                <input
                  ref={searchRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && query.trim()) {
                      setSearchOpen(false);
                      navigate(`/scooters?search=${encodeURIComponent(query.trim())}`);
                    }
                    if (e.key === 'Escape') setSearchOpen(false);
                  }}
                  placeholder="Search scooters by model, category (City, Sport, Long-Range)..."
                  className="h-11 w-full bg-transparent text-[14px] text-[#1C1A17] placeholder:text-[#5C5750]/70 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1 text-[#5C5750] hover:text-[#1C1A17]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {searchResults.map((s) => (
                  <Link
                    key={s.id}
                    to={`/scooter/${s.slug}`}
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery('');
                    }}
                    className="flex items-center gap-3 rounded-[4px] border border-[#EBE4D9] bg-[#F3EFE7]/50 p-2 transition hover:border-[#9E6B40] hover:bg-[#F3EFE7]"
                  >
                    <img
                      src={s.colors[0].image}
                      alt={s.name}
                      className="h-12 w-14 rounded-[3px] object-cover"
                    />
                    <div className="min-w-0">
                      <div className="font-display text-[12px] font-bold text-[#1C1A17]">{s.name}</div>
                      <div className="text-[11px] text-[#5C5750] tabular-nums">
                        {s.category} · {s.specs.rangeKm} km · {formatPrice(s.price)}
                      </div>
                    </div>
                  </Link>
                ))}
                {searchResults.length === 0 && (
                  <p className="col-span-full py-2 text-[13px] text-[#5C5750]">
                    No scooters matched &ldquo;{query}&rdquo;. Try Model 1, Sport, or Heritage.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Drawer via Portal so backdrop-blur on header never clips it */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {mobileOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setMobileOpen(false)}
                  className="fixed inset-0 z-[90] bg-[#14181C]/55 backdrop-blur-[3px] lg:hidden"
                />
                <motion.aside
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="fixed right-0 top-0 z-[100] flex h-dvh w-[min(86vw,310px)] flex-col border-l border-[#D6CFC3] bg-[#FCFBF9] p-6 shadow-2xl overflow-y-auto lg:hidden"
                >
                  <div className="flex items-center justify-between border-b border-[#EBE4D9] pb-4">
                    <BrandLogo compact />
                    <button
                      type="button"
                      onClick={() => setMobileOpen(false)}
                      aria-label="Close menu"
                      className="flex h-10 w-10 items-center justify-center rounded-[4px] hover:bg-[#F3EFE7]"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  <nav className="mt-4 flex flex-col">
                    {[
                      { to: '/', label: 'Home' },
                      { to: '/scooters', label: 'All Scooters (12)' },
                      { to: '/accessories', label: 'Accessories & Parts' },
                      { to: '/technology', label: 'Technology & App' },
                      { to: '/compare', label: 'Compare Models' },
                      { to: '/test-ride', label: 'Test Ride & Support' },
                      { to: '/about', label: 'About Us' },
                      { to: '/contact', label: 'Contact Us' },
                      { to: '/orders', label: 'My Orders & Rides' },
                    ].map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className="flex h-12 items-center border-b border-[#EBE4D9] font-display text-[12px] font-bold tracking-[0.07em] uppercase text-[#1C1A17] transition hover:pl-1.5 hover:text-[#9E6B40]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                </motion.aside>
              </>
            )}
          </AnimatePresence>,
          document.body
        )}
    </header>
  );
}
