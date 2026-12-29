import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, CreditCard, Landmark, ShieldCheck, Smartphone, Store } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/scooters';
import AccessoryVisual from '../components/AccessoryVisual';

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI / Instant Pay', icon: Smartphone },
  { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
  { id: 'emi', label: 'Easy Monthly EMI', icon: Landmark },
  { id: 'showroom', label: 'Pay at Showroom', icon: Store },
];

export default function CheckoutPage() {
  const { cart, subtotal, discount, gst, total, appliedCoupon, placeOrder } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState(null);

  if (order) {
    return (
      <div className="mx-auto max-w-[700px] px-4 py-16 text-center">
        <div className="rounded-[6px] border border-[#D6CFC3] bg-[#F3EFE7]/80 p-10">
          <CheckCircle2 className="mx-auto h-12 w-12 text-[#9E6B40]" />
          <h1 className="mt-4 font-display text-[28px] font-extrabold uppercase text-[#1C1A17]">
            Order Confirmed
          </h1>
          <p className="mt-2 text-[14px] text-[#5C5750]">
            Thank you for choosing electric motion. Order ID:{' '}
            <strong className="text-[#1C1A17] tabular-nums">{order.id}</strong>
          </p>
          <div className="mt-6 rounded-[4px] border border-[#D6CFC3] bg-[#FCFBF9] p-5 text-left text-[13px] space-y-2">
            <div className="flex justify-between">
              <span className="text-[#5C5750]">Customer</span>
              <span className="font-semibold">{order.customer.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5C5750]">Delivery Address</span>
              <span className="font-semibold text-right">{order.customer.city} — {order.customer.pincode}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5C5750]">Payment Method</span>
              <span className="font-semibold uppercase">{order.paymentMethod}</span>
            </div>
            <div className="flex justify-between border-t border-[#EBE4D9] pt-2 font-display text-[15px] font-extrabold">
              <span>Total Paid</span>
              <span className="tabular-nums">{formatPrice(order.total)}</span>
            </div>
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/orders"
              className="inline-flex h-11 items-center rounded-[3px] bg-[#9E6B40] px-6 font-display text-[11px] font-bold tracking-[0.08em] uppercase text-white"
            >
              View Orders History
            </Link>
            <Link
              to="/scooters"
              className="inline-flex h-11 items-center rounded-[3px] border border-[#1C1A17] px-6 font-display text-[11px] font-bold tracking-[0.08em] uppercase"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-[680px] px-4 py-20 text-center">
        <h1 className="font-display text-[26px] font-extrabold uppercase text-[#1C1A17]">
          Your cart is empty
        </h1>
        <p className="mt-2 text-[14px] text-[#5C5750]">
          Add an electric scooter to your cart before proceeding to checkout.
        </p>
        <Link
          to="/scooters"
          className="mt-6 inline-flex h-11 items-center rounded-[3px] bg-[#9E6B40] px-6 font-display text-[12px] font-bold tracking-[0.08em] uppercase text-white"
        >
          Browse Scooters
        </Link>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      const created = placeOrder({
        customer: { name, phone, email, address, city, pincode },
        paymentMethod,
        subtotal,
        discount,
        gst,
        total,
        coupon: appliedCoupon?.code || null,
      });
      setSubmitting(false);
      setOrder(created);
    }, 600);
  };

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-8 border-b border-[#EBE4D9] pb-6">
        <span className="font-display text-[10px] font-bold tracking-[0.14em] uppercase text-[#9E6B40]">
          Simulated Live Store Checkout
        </span>
        <h1 className="mt-1 font-display text-[28px] sm:text-[34px] font-extrabold uppercase text-[#1C1A17]">
          Complete Your Order
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-[6px] border border-[#D6CFC3] bg-[#FCFBF9] p-6 space-y-4">
            <h2 className="font-display text-[15px] font-extrabold uppercase text-[#1C1A17]">
              1. Delivery Details
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="h-11 rounded-[3px] border border-[#D6CFC3] bg-white px-3.5 text-[14px]"
              />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone number"
                className="h-11 rounded-[3px] border border-[#D6CFC3] bg-white px-3.5 text-[14px]"
              />
            </div>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="h-11 w-full rounded-[3px] border border-[#D6CFC3] bg-white px-3.5 text-[14px]"
            />
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Street address & apartment"
              className="h-11 w-full rounded-[3px] border border-[#D6CFC3] bg-white px-3.5 text-[14px]"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City"
                className="h-11 rounded-[3px] border border-[#D6CFC3] bg-white px-3.5 text-[14px]"
              />
              <input
                type="text"
                required
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Postal / PIN code"
                className="h-11 rounded-[3px] border border-[#D6CFC3] bg-white px-3.5 text-[14px]"
              />
            </div>
          </div>

          <div className="rounded-[6px] border border-[#D6CFC3] bg-[#FCFBF9] p-6 space-y-4">
            <h2 className="font-display text-[15px] font-extrabold uppercase text-[#1C1A17]">
              2. Payment Method (Simulated)
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PAYMENT_METHODS.map((pm) => (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => setPaymentMethod(pm.id)}
                  className={`flex items-center gap-3 rounded-[4px] border p-4 text-left transition ${
                    paymentMethod === pm.id
                      ? 'border-[#9E6B40] bg-[#F3EFE7]'
                      : 'border-[#D6CFC3] bg-white hover:border-[#1C1A17]'
                  }`}
                >
                  <pm.icon className="h-5 w-5 text-[#9E6B40]" />
                  <span className="font-display text-[12px] font-bold text-[#1C1A17]">{pm.label}</span>
                </button>
              ))}
            </div>
            <p className="flex items-center gap-1.5 text-[11px] text-[#5C5750]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#7A8570]" />
              Frontend demo mode: no real card or payment is charged. Order is saved locally in your browser.
            </p>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-[88px] rounded-[6px] border border-[#D6CFC3] bg-[#F3EFE7]/80 p-6">
            <h2 className="mb-4 font-display text-[15px] font-extrabold uppercase text-[#1C1A17]">
              Order Summary
            </h2>
            <div className="space-y-3 border-b border-[#D6CFC3] pb-4">
              {cart.map((item) => (
                <div key={item.key} className="flex items-center gap-3">
                  {item.isAccessory ? (
                    <div className="h-14 w-16 shrink-0 overflow-hidden rounded-[3px]">
                      <AccessoryVisual type={item.visual} className="h-full w-full" />
                    </div>
                  ) : (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-14 w-16 rounded-[3px] bg-white object-cover"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-[12px] font-bold text-[#1C1A17]">{item.name}</div>
                    <div className="text-[11px] text-[#5C5750]">
                      {item.colorName} × {item.quantity}
                    </div>
                  </div>
                  <div className="font-display text-[13px] font-bold tabular-nums">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2 text-[13px] tabular-nums">
              <div className="flex justify-between text-[#5C5750]">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between font-semibold text-[#9E6B40]">
                  <span>Coupon ({appliedCoupon?.code})</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5C5750]">
                <span>Concessional EV GST (5%)</span>
                <span>{formatPrice(gst)}</span>
              </div>
              <div className="flex justify-between text-[#5C5750]">
                <span>Studio Prep &amp; Delivery</span>
                <span className="font-medium text-[#3F5135]">FREE</span>
              </div>
              <div className="flex justify-between border-t border-[#D6CFC3] pt-3 font-display text-[18px] font-extrabold text-[#1C1A17]">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-5 h-12 w-full rounded-[3px] bg-[#9E6B40] font-display text-[12px] font-bold tracking-[0.08em] uppercase text-white transition hover:bg-[#855732] disabled:opacity-60"
            >
              {submitting ? 'Confirming Order...' : `Place Order · ${formatPrice(total)}`}
            </button>
          </div>
        </aside>
      </form>
    </div>
  );
}
