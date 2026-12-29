import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Calendar, CheckCircle2, ChevronDown, Clock, MapPin, Phone } from 'lucide-react';
import { SCOOTERS, SHOWROOMS } from '../data/scooters';
import { useStore } from '../context/StoreContext';

const SUPPORT_FAQS = [
  {
    q: 'Do I need a special plug to charge at home?',
    a: 'No. Every VOLT scooter ships with a portable charger compatible with standard 5A/15A household sockets.',
  },
  {
    q: 'What does the 5-year battery warranty cover?',
    a: 'Covers manufacturing defects and guarantees >80% capacity retention up to the model’s mileage limit.',
  },
  {
    q: 'How long is the free test ride?',
    a: 'Each studio slot gives you a relaxed 20-minute city loop with a product specialist briefing.',
  },
];

export default function TestRidePage() {
  const [params] = useSearchParams();
  const initialModel = params.get('model') || 'model-1';
  const { addBooking } = useStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [modelSlug, setModelSlug] = useState(initialModel);
  const [showroomId, setShowroomId] = useState(SHOWROOMS[0].id);
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().slice(0, 10);
  });
  const [slot, setSlot] = useState('11:00 AM');
  const [confirmed, setConfirmed] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const selectedScooter = SCOOTERS.find((s) => s.slug === modelSlug) || SCOOTERS[0];
  const selectedShowroom = SHOWROOMS.find((s) => s.id === showroomId) || SHOWROOMS[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const booking = addBooking({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      scooterName: selectedScooter.name,
      scooterImage: selectedScooter.colors[0].image,
      showroom: `${selectedShowroom.city} — ${selectedShowroom.name}`,
      date,
      slot,
    });
    setConfirmed(booking);
  };

  if (confirmed) {
    return (
      <div className="mx-auto max-w-[680px] px-4 py-16 text-center">
        <div className="rounded-[6px] border border-[#D6CFC3] bg-[#F3EFE7]/80 p-10">
          <CheckCircle2 className="mx-auto h-12 w-12 text-[#9E6B40]" />
          <h1 className="mt-4 font-display text-[26px] font-extrabold uppercase text-[#1C1A17]">
            Test Ride Confirmed
          </h1>
          <p className="mt-2 text-[14px] text-[#5C5750]">
            Booking ID: <strong className="tabular-nums text-[#1C1A17]">{confirmed.id}</strong>
          </p>
          <div className="mt-6 rounded-[4px] border border-[#D6CFC3] bg-[#FCFBF9] p-5 text-left text-[13px] space-y-2">
            <div><span className="text-[#5C5750]">Model:</span> <strong>{confirmed.scooterName}</strong></div>
            <div><span className="text-[#5C5750]">Studio:</span> <strong>{confirmed.showroom}</strong></div>
            <div><span className="text-[#5C5750]">Date &amp; Time:</span> <strong>{confirmed.date} at {confirmed.slot}</strong></div>
            <div><span className="text-[#5C5750]">Rider:</span> <strong>{confirmed.name} ({confirmed.phone})</strong></div>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/orders" className="inline-flex h-11 items-center rounded-[3px] bg-[#1E2429] px-6 font-display text-[11px] font-bold uppercase text-white">
              View Bookings
            </Link>
            <button
              type="button"
              onClick={() => setConfirmed(null)}
              className="inline-flex h-11 items-center rounded-[3px] border border-[#1C1A17] px-6 font-display text-[11px] font-bold uppercase"
            >
              Book Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Dark Slate Header matching reference Test Ride & Support */}
      <section className="bg-[#1E2429] py-12 text-center text-white">
        <div className="mx-auto max-w-[720px] px-4">
          <span className="font-display text-[10px] font-bold tracking-[0.16em] uppercase text-[#2FB39B]">
            Experience Studios
          </span>
          <h1 className="mt-1.5 font-display text-[30px] sm:text-[38px] font-extrabold">
            Test Ride &amp; Support
          </h1>
          <p className="mt-2 text-[14px] text-[#C2C9D0]">
            Book a complimentary studio ride or locate our nearest EV service hub across India.
          </p>
        </div>
      </section>

      {/* Split Layout: Form Left, Interactive Map + Studios Right */}
      <section className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-6 rounded-[6px] border border-[#D6CFC3] bg-[#FCFBF9] p-6 sm:p-8 space-y-4 self-start"
          >
            <h2 className="font-display text-[18px] font-extrabold text-[#1C1A17]">Booking Form</h2>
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
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <select
                value={modelSlug}
                onChange={(e) => setModelSlug(e.target.value)}
                className="h-11 rounded-[3px] border border-[#D6CFC3] bg-white px-3 text-[13px]"
              >
                {SCOOTERS.map((s) => (
                  <option key={s.slug} value={s.slug}>{s.name} ({s.specs.rangeLabel})</option>
                ))}
              </select>
              <select
                value={showroomId}
                onChange={(e) => setShowroomId(e.target.value)}
                className="h-11 rounded-[3px] border border-[#D6CFC3] bg-white px-3 text-[13px]"
              >
                {SHOWROOMS.map((sr) => (
                  <option key={sr.id} value={sr.id}>{sr.city} — {sr.name}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="relative">
                <Calendar className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#9E6B40]" />
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="h-11 w-full rounded-[3px] border border-[#D6CFC3] bg-white pl-9 pr-3 text-[13px]"
                />
              </div>
              <select
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="h-11 rounded-[3px] border border-[#D6CFC3] bg-white px-3 text-[13px]"
              >
                {['10:00 AM', '11:00 AM', '01:00 PM', '03:00 PM', '05:00 PM'].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="h-12 w-full rounded-[3px] bg-[#1E2429] font-display text-[12px] font-bold tracking-[0.08em] uppercase text-white transition hover:bg-[#9E6B40]"
            >
              Confirm Test Ride
            </button>
          </form>

          {/* Interactive Service Center Map + List */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-[6px] border border-[#D6CFC3] bg-[#F3EFE7] p-5">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-[16px] font-extrabold text-[#1C1A17]">
                  Service Center Map
                </h2>
                <span className="text-[11px] font-semibold text-[#9E6B40]">Click a pin to select</span>
              </div>

              {/* Clean Stylized Interactive India Map */}
              <div className="relative h-[220px] w-full overflow-hidden rounded-[5px] border border-[#D6CFC3] bg-[#E8E2D7]">
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(28,26,23,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,26,23,0.08) 1px, transparent 1px)',
                    backgroundSize: '26px 26px',
                  }}
                />
                {SHOWROOMS.map((sr) => {
                  const active = sr.id === showroomId;
                  return (
                    <button
                      key={sr.id}
                      type="button"
                      onClick={() => setShowroomId(sr.id)}
                      style={{ left: `${sr.x}%`, top: `${sr.y}%` }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full border-2 shadow-md transition ${
                          active
                            ? 'scale-115 border-white bg-[#9E6B40] text-white'
                            : 'border-[#FCFBF9] bg-[#1E2429] text-white hover:bg-[#9E6B40]'
                        }`}
                      >
                        <MapPin className="h-3.5 w-3.5" />
                      </span>
                      <span className="mt-1 block whitespace-nowrap rounded-[2px] bg-[#FCFBF9]/95 px-1.5 py-0.5 text-[10px] font-bold text-[#1C1A17] shadow-sm">
                        {sr.city}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-[4px] border border-[#D6CFC3] bg-white p-4 text-[13px]">
                <div className="font-display text-[14px] font-bold text-[#1C1A17]">
                  {selectedShowroom.city} — {selectedShowroom.name}
                </div>
                <div className="mt-1 text-[12px] text-[#5C5750]">{selectedShowroom.address}</div>
                <div className="mt-2 flex flex-wrap gap-4 text-[11px] font-medium text-[#5C5750]">
                  <span className="inline-flex items-center gap-1"><Phone className="h-3 w-3 text-[#9E6B40]" /> {selectedShowroom.phone}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3 text-[#9E6B40]" /> {selectedShowroom.hours}</span>
                </div>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="divide-y divide-[#D6CFC3] rounded-[6px] border border-[#D6CFC3] bg-white">
              {SUPPORT_FAQS.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                      className="flex w-full items-center justify-between px-5 py-3.5 text-left font-display text-[12px] font-bold text-[#1C1A17] hover:bg-[#F3EFE7]/50"
                    >
                      <span>{item.q}</span>
                      <ChevronDown className={`h-4 w-4 shrink-0 transition ${open ? 'rotate-180' : ''}`} />
                    </button>
                    {open && <div className="px-5 pb-4 text-[12px] text-[#5C5750]">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
