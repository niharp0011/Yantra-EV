import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Package } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/scooters';

export default function OrdersPage() {
  const { orders, bookings } = useStore();

  return (
    <div className="mx-auto max-w-[1120px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 space-y-12">
      <div className="border-b border-[#EBE4D9] pb-6">
        <span className="font-display text-[10px] font-bold tracking-[0.14em] uppercase text-[#9E6B40]">
          Saved Locally in Browser
        </span>
        <h1 className="mt-1 font-display text-[28px] sm:text-[34px] font-extrabold uppercase text-[#1C1A17]">
          Orders &amp; Test Rides
        </h1>
      </div>

      {/* Orders */}
      <section>
        <h2 className="mb-4 flex items-center gap-2 font-display text-[18px] font-extrabold uppercase text-[#1C1A17]">
          <Package className="h-5 w-5 text-[#9E6B40]" /> Orders ({orders.length})
        </h2>
        {orders.length === 0 ? (
          <div className="rounded-[6px] border border-[#D6CFC3] bg-[#F3EFE7]/50 p-8 text-center">
            <p className="text-[14px] text-[#5C5750]">No orders placed yet.</p>
            <Link
              to="/scooters"
              className="mt-4 inline-flex h-10 items-center rounded-[3px] border border-[#1C1A17] px-5 font-display text-[11px] font-bold uppercase hover:bg-[#1C1A17] hover:text-white"
            >
              Explore Scooters
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((ord) => (
              <div key={ord.id} className="rounded-[6px] border border-[#D6CFC3] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EBE4D9] pb-3">
                  <div>
                    <div className="font-display text-[14px] font-extrabold tabular-nums text-[#1C1A17]">
                      {ord.id}
                    </div>
                    <div className="text-[12px] text-[#5C5750]">
                      {new Date(ord.createdAt).toLocaleString()}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-[2px] bg-[#F3EFE7] px-2.5 py-1 text-[11px] font-bold uppercase text-[#9E6B40]">
                      {ord.status}
                    </span>
                    <span className="font-display text-[16px] font-extrabold tabular-nums">
                      {formatPrice(ord.total)}
                    </span>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {ord.items.map((item) => (
                    <div key={item.key} className="flex items-center gap-3 rounded-[4px] bg-[#FCFBF9] p-2">
                      <img src={item.image} alt={item.name} className="h-12 w-14 rounded-[3px] object-cover" />
                      <div className="text-[12px]">
                        <div className="font-display font-bold">{item.name}</div>
                        <div className="text-[#5C5750]">{item.colorName} × {item.quantity}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Bookings */}
      <section>
        <h2 className="mb-4 flex items-center gap-2 font-display text-[18px] font-extrabold uppercase text-[#1C1A17]">
          <Calendar className="h-5 w-5 text-[#9E6B40]" /> Test Ride Bookings ({bookings.length})
        </h2>
        {bookings.length === 0 ? (
          <div className="rounded-[6px] border border-[#D6CFC3] bg-[#F3EFE7]/50 p-8 text-center">
            <p className="text-[14px] text-[#5C5750]">No test rides scheduled yet.</p>
            <Link
              to="/test-ride"
              className="mt-4 inline-flex h-10 items-center rounded-[3px] border border-[#1C1A17] px-5 font-display text-[11px] font-bold uppercase hover:bg-[#1C1A17] hover:text-white"
            >
              Book a Test Ride
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {bookings.map((b) => (
              <div key={b.id} className="flex gap-4 rounded-[6px] border border-[#D6CFC3] bg-white p-4">
                <img src={b.scooterImage} alt={b.scooterName} className="h-20 w-24 rounded-[4px] bg-[#F3EFE7] object-cover" />
                <div className="text-[13px] space-y-1">
                  <div className="font-display text-[14px] font-extrabold">{b.scooterName}</div>
                  <div className="text-[12px] text-[#9E6B40] font-semibold tabular-nums">{b.id} · {b.status}</div>
                  <div className="text-[12px] text-[#5C5750]">{b.showroom}</div>
                  <div className="text-[12px] font-medium text-[#1C1A17]">{b.date} at {b.slot}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
