import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Footer({ onOpenDemoInfo }) {
  const { subscribeNewsletter } = useStore();
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    subscribeNewsletter(email.trim());
    setEmail('');
  };

  return (
    <footer className="mt-auto border-t border-[#D6CFC3] bg-[#EBE4D9] text-[#1C1A17]">
      {/* Newsletter Band */}
      <div className="mx-auto max-w-[1320px] border-b border-[#D6CFC3] px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="font-display text-[18px] sm:text-[20px] font-extrabold tracking-[0.06em] uppercase text-[#1C1A17]">
              JOIN VOLTA
            </h3>
            <p className="mt-1 text-[13px] text-[#5C5750]">
              Early invitations to test rides, new releases, and software drops.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="flex w-full max-w-[460px] flex-col gap-2.5 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              aria-label="Email address"
              className="h-11 w-full shrink-0 rounded-[3px] border border-[#D6CFC3] bg-[#FCFBF9] px-4 text-[14px] text-[#1C1A17] placeholder:text-[#5C5750]/70 focus:border-[#9E6B40] focus:outline-none sm:flex-1 sm:shrink"
            />
            <button
              type="submit"
              className="h-11 w-full shrink-0 rounded-[3px] bg-[#9E6B40] px-7 font-display text-[12px] font-bold tracking-[0.08em] uppercase text-white transition hover:bg-[#855732] sm:w-auto"
            >
              SIGN UP
            </button>
          </form>
        </div>
      </div>

      {/* Links Grid including Dedicated Sitemap Column */}
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8 xl:px-12">
        <div>
          <h4 className="mb-4 font-display text-[12px] font-bold tracking-[0.1em] uppercase text-[#1C1A17]">
            Models
          </h4>
          <ul className="space-y-2.5 text-[13px] text-[#5C5750]">
            <li><Link to="/scooter/model-1" className="hover:text-[#1C1A17]">VOLT Model 1</Link></li>
            <li><Link to="/scooter/model-s" className="hover:text-[#1C1A17]">VOLT Model S</Link></li>
            <li><Link to="/scooter/model-x" className="hover:text-[#1C1A17]">VOLT Model X</Link></li>
            <li><Link to="/scooter/aurora-edition" className="hover:text-[#1C1A17]">AURORA Edition</Link></li>
            <li><Link to="/scooters" className="hover:text-[#1C1A17]">View All 12 Models</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-[12px] font-bold tracking-[0.1em] uppercase text-[#1C1A17]">
            Sitemap
          </h4>
          <ul className="space-y-2.5 text-[13px] text-[#5C5750]">
            <li><Link to="/" className="hover:text-[#1C1A17]">Home</Link></li>
            <li><Link to="/scooters" className="hover:text-[#1C1A17]">All Scooters</Link></li>
            <li><Link to="/compare" className="hover:text-[#1C1A17]">Compare Models</Link></li>
            <li><Link to="/technology" className="hover:text-[#1C1A17]">Technology &amp; App</Link></li>
            <li><Link to="/accessories" className="hover:text-[#1C1A17]">Accessories</Link></li>
            <li><Link to="/test-ride" className="hover:text-[#1C1A17]">Test Ride</Link></li>
            <li><Link to="/contact" className="hover:text-[#1C1A17]">Contact Us</Link></li>
            <li className="pt-1">
              <a
                href="https://yantrashri.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#9E6B40] hover:text-[#855732]"
              >
                Yantrashri Technologies (Official Website)
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-[12px] font-bold tracking-[0.1em] uppercase text-[#1C1A17]">
            Company
          </h4>
          <ul className="space-y-2.5 text-[13px] text-[#5C5750]">
            <li><Link to="/about" className="hover:text-[#1C1A17]">About VOLT</Link></li>
            <li><Link to="/orders" className="hover:text-[#1C1A17]">Order History</Link></li>
            <li><Link to="/checkout" className="hover:text-[#1C1A17]">Checkout</Link></li>
            <li>
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1C1A17]"
              >
                XML Sitemap
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-[12px] font-bold tracking-[0.1em] uppercase text-[#1C1A17]">
            Connect
          </h4>
          <ul className="space-y-2.5 text-[13px] text-[#5C5750]">
            <li><span>Ahmedabad, Gujarat, India</span></li>
            <li>
              <a
                href="https://yantrashri.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1C1A17]"
              >
                yantrashri.vercel.app
              </a>
            </li>
            <li><span className="text-[12px]">Coupons: EVSAVE10 · GREEN500</span></li>
            <li className="pt-1">
              <button
                type="button"
                onClick={onOpenDemoInfo}
                className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#1E2429]/30 bg-[#FCFBF9] px-3 py-1.5 text-[11px] font-semibold text-[#1C1A17] transition hover:border-[#9E6B40] hover:text-[#9E6B40]"
              >
                <Info className="h-3.5 w-3.5" /> Demo Info
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Yantrashri Technologies Credit Banner */}
      <div className="border-t border-[#D6CFC3] bg-[#1E2429] text-[#E6E3DC]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-3 px-4 py-4 text-center text-[12px] sm:flex-row sm:px-6 sm:text-left lg:px-8 xl:px-12">
          <p>
            Designed by <strong className="text-white">Nihar Patel</strong> · Crafted at{' '}
            <a
              href="https://yantrashri.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline decoration-[#9E6B40] underline-offset-4 hover:text-[#E2B78E]"
            >
              Yantrashri Technologies
            </a>{' '}
            — Want a custom EV or e-commerce website like this for your brand?
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <Link
              to="/contact"
              className="font-display text-[11px] font-bold tracking-[0.06em] uppercase text-[#E2B78E] hover:text-white"
            >
              Contact Us →
            </Link>
            <a
              href="https://yantrashri.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-display text-[11px] font-bold tracking-[0.06em] uppercase text-white/80 hover:text-white"
            >
              Portfolio <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#D6CFC3]/50 bg-[#E4DCD0]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-2 px-4 py-4 text-[11px] text-[#5C5750] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} VOLT Concept Showcase · Designed by <strong>Nihar Patel</strong> · Yantrashri Technologies.</p>
          <p className="font-medium tracking-[0.04em]">UI/UX Demo Preview · Simulated Data</p>
        </div>
      </div>
    </footer>
  );
}
