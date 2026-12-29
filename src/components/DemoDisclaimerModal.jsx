import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Info, X } from 'lucide-react';

export default function DemoDisclaimerModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 z-[70] bg-[#14181C]/60 backdrop-blur-[5px]"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-1/2 z-[80] w-[92%] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[8px] border border-[#D6CFC3]/70 bg-[#FCFBF9] shadow-[0_32px_72px_rgba(0,0,0,0.35)]"
          >
            {/* Dark Slate Header */}
            <div className="relative bg-[#1E2429] px-6 py-5 text-[#F4F3EF]">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close disclaimer"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-[4px] text-[#C2C9D0] transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#9E6B40]/25 px-2.5 py-1 font-display text-[10px] font-bold tracking-[0.14em] uppercase text-[#E2B78E]">
                <Info className="h-3 w-3" /> Notice
              </div>
              <h2
                id="demo-modal-title"
                className="mt-2.5 font-display text-[21px] sm:text-[23px] font-extrabold tracking-[0.01em] text-white"
              >
                Design Concept &amp; Demo Preview
              </h2>
            </div>

            {/* Body */}
            <div className="px-6 py-6 text-[14px] leading-relaxed text-[#5C5750]">
              <p>
                Please note: This is <strong className="text-[#1C1A17]">NOT</strong> an official or live commercial EV
                scooter website. It is a UI/UX design showcase and interactive frontend demo created solely for viewing
                and demonstration purposes. All prices, orders, and test-ride bookings are simulated.
              </p>

              <p className="mt-4 rounded-[4px] border border-[#EBE4D9] bg-[#F3EFE7] px-4 py-3 text-[13px] text-[#1C1A17]">
                Designed by <strong>Nihar Patel</strong> · Developed by <strong>Yantrashri Technologies</strong>.
              </p>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-11 w-full shrink-0 items-center justify-center rounded-[3px] bg-[#9E6B40] px-5 font-display text-[11px] font-bold tracking-[0.08em] uppercase text-white transition hover:bg-[#855732] sm:flex-1 sm:shrink"
                >
                  Explore Demo
                </button>
                <a
                  href="https://yantrashri.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-full shrink-0 items-center justify-center gap-1.5 rounded-[3px] border border-[#1E2429] bg-transparent px-4 font-display text-[11px] font-bold tracking-[0.06em] uppercase text-[#1E2429] transition hover:bg-[#1E2429] hover:text-white sm:flex-1 sm:shrink"
                >
                  Visit Yantrashri <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
