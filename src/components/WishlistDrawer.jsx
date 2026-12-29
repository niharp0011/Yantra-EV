import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SCOOTERS, formatPrice } from '../data/scooters';

export default function WishlistDrawer() {
  const { wishlist, wishlistOpen, setWishlistOpen, toggleWishlist, addToCart } = useStore();
  const saved = SCOOTERS.filter((s) => wishlist.includes(s.id));

  return (
    <AnimatePresence>
      {wishlistOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setWishlistOpen(false)}
            className="fixed inset-0 z-50 bg-[#1C1A17]/40 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Saved wishlist"
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-[390px] flex-col border-l border-[#D6CFC3] bg-[#FCFBF9] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#EBE4D9] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <Heart className="h-5 w-5 text-[#9E6B40]" />
                <h2 className="font-display text-[15px] font-extrabold tracking-[0.06em] uppercase text-[#1C1A17]">
                  Wishlist ({saved.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                aria-label="Close wishlist"
                className="flex h-9 w-9 items-center justify-center rounded-[4px] hover:bg-[#F3EFE7]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {saved.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-display text-[14px] font-bold uppercase text-[#1C1A17]">
                    No saved models yet
                  </p>
                  <p className="mt-1 text-[13px] text-[#5C5750]">
                    Tap the heart icon on any scooter to save it for later.
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {saved.map((scooter) => (
                    <div
                      key={scooter.id}
                      className="flex gap-3 rounded-[5px] border border-[#D6CFC3] bg-white p-3"
                    >
                      <img
                        src={scooter.colors[0].image}
                        alt={scooter.name}
                        className="h-20 w-24 shrink-0 rounded-[3px] bg-[#F3EFE7] object-cover"
                      />
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/scooter/${scooter.slug}`}
                            onClick={() => setWishlistOpen(false)}
                            className="font-display text-[13px] font-bold text-[#1C1A17] hover:text-[#9E6B40]"
                          >
                            {scooter.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(scooter.id)}
                            aria-label={`Remove ${scooter.name}`}
                            className="text-[#5C5750] hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between pt-2">
                          <span className="font-display text-[13px] font-bold text-[#1C1A17] tabular-nums">
                            {formatPrice(scooter.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setWishlistOpen(false);
                              addToCart(scooter, scooter.colors[0], 1, true);
                            }}
                            className="rounded-[3px] bg-[#9E6B40] px-3 py-1.5 font-display text-[10px] font-bold tracking-[0.06em] uppercase text-white hover:bg-[#855732]"
                          >
                            Move to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
