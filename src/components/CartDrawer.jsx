import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/scooters';
import AccessoryVisual from './AccessoryVisual';

export default function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    subtotal,
    discount,
    gst,
    total,
    appliedCoupon,
    updateCartQty,
    removeFromCart,
    applyCoupon,
    removeCoupon,
  } = useStore();
  const [couponInput, setCouponInput] = useState('');

  const handleApply = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    if (applyCoupon(couponInput)) setCouponInput('');
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-[#1C1A17]/40 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Shopping cart"
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-[#D6CFC3] bg-[#FCFBF9] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#EBE4D9] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#1C1A17]" />
                <h2 className="font-display text-[15px] font-extrabold tracking-[0.06em] uppercase text-[#1C1A17]">
                  Your Cart ({cart.reduce((s, i) => s + i.quantity, 0)})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-[4px] hover:bg-[#F3EFE7]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F3EFE7] text-[#5C5750]">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <p className="mt-4 font-display text-[14px] font-bold uppercase text-[#1C1A17]">
                    Your cart is empty
                  </p>
                  <p className="mt-1 max-w-[240px] text-[13px] text-[#5C5750]">
                    Explore our 12 minimalist electric scooters to start your build.
                  </p>
                  <Link
                    to="/scooters"
                    onClick={() => setCartOpen(false)}
                    className="mt-5 inline-flex h-10 items-center justify-center rounded-[3px] border border-[#1C1A17] px-5 font-display text-[11px] font-bold tracking-[0.08em] uppercase text-[#1C1A17] hover:bg-[#1C1A17] hover:text-white"
                  >
                    Browse Scooters
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.key}
                      className="flex gap-3.5 rounded-[5px] border border-[#D6CFC3] bg-white p-3"
                    >
                      {item.isAccessory ? (
                        <div className="h-20 w-24 shrink-0 overflow-hidden rounded-[3px]">
                          <AccessoryVisual type={item.visual} className="h-full w-full" />
                        </div>
                      ) : (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-20 w-24 shrink-0 rounded-[3px] bg-[#F3EFE7] object-cover"
                        />
                      )}
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/scooter/${item.slug}`}
                              onClick={() => setCartOpen(false)}
                              className="font-display text-[13px] font-bold text-[#1C1A17] hover:text-[#9E6B40]"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.key)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#5C5750] hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#5C5750]">
                            <span
                              className="h-2.5 w-2.5 rounded-full border border-[#CFC8BC]"
                              style={{ backgroundColor: item.colorHex }}
                            />
                            {item.colorName}
                          </div>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-[3px] border border-[#D6CFC3]">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.key, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="flex h-7 w-7 items-center justify-center hover:bg-[#F3EFE7]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-7 text-center text-[12px] font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.key, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="flex h-7 w-7 items-center justify-center hover:bg-[#F3EFE7]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="font-display text-[13px] font-bold text-[#1C1A17] tabular-nums">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Totals */}
            {cart.length > 0 && (
              <div className="border-t border-[#D6CFC3] bg-[#F3EFE7]/70 px-6 py-5">
                {appliedCoupon ? (
                  <div className="mb-3 flex items-center justify-between rounded-[3px] border border-[#9E6B40]/40 bg-[#FCFBF9] px-3 py-2 text-[12px]">
                    <span className="flex items-center gap-1.5 font-semibold text-[#9E6B40]">
                      <Tag className="h-3.5 w-3.5" />
                      {appliedCoupon.code} applied
                    </span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="text-[11px] font-medium text-[#5C5750] underline hover:text-[#1C1A17]"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApply} className="mb-3 flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Coupon: EVSAVE10 or GREEN500"
                      className="h-9 flex-1 rounded-[3px] border border-[#D6CFC3] bg-white px-3 text-[12px] text-[#1C1A17] placeholder:text-[#5C5750]/70 focus:border-[#9E6B40] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="h-9 rounded-[3px] border border-[#1C1A17] px-3.5 font-display text-[10px] font-bold tracking-[0.08em] uppercase hover:bg-[#1C1A17] hover:text-white"
                    >
                      Apply
                    </button>
                  </form>
                )}

                <div className="space-y-1.5 text-[13px] tabular-nums">
                  <div className="flex justify-between text-[#5C5750]">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between font-medium text-[#9E6B40]">
                      <span>Discount</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#5C5750]">
                    <span>Concessional EV GST (5%)</span>
                    <span>{formatPrice(gst)}</span>
                  </div>
                  <div className="flex justify-between border-t border-[#D6CFC3] pt-2 font-display text-[15px] font-extrabold text-[#1C1A17]">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                <Link
                  to="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="mt-4 flex h-11 w-full items-center justify-center rounded-[3px] bg-[#9E6B40] font-display text-[12px] font-bold tracking-[0.08em] uppercase text-white transition hover:bg-[#855732]"
                >
                  Proceed to Checkout
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
