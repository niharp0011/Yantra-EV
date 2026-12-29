import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeftRight, Heart, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { VARIANT_FILTERS, formatPrice } from '../data/scooters';
import SmartImage from './SmartImage';

export default function ScooterCard({ scooter, index = 0 }) {
  const { wishlist, compare, toggleWishlist, toggleCompare, addToCart } = useStore();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const activeColor = scooter.colors[selectedColorIdx] || scooter.colors[0];
  const isWishlisted = wishlist.includes(scooter.id);
  const isCompared = compare.includes(scooter.id);
  const imgFilter = VARIANT_FILTERS[activeColor.name] || 'none';

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col rounded-[6px] border border-[#D6CFC3] bg-[#FCFBF9] p-4 transition-all duration-300 hover:border-[#9E6B40]/70 hover:shadow-[0_14px_30px_rgba(28,26,23,0.06)]"
    >
      {/* Studio Image Inset */}
      <div className="relative overflow-hidden rounded-[4px] bg-[#F3EFE7] aspect-[4/3]">
        <Link to={`/scooter/${scooter.slug}`} className="block h-full w-full">
          <SmartImage
            src={activeColor.image}
            alt={`${scooter.name} in ${activeColor.name}`}
            loading="lazy"
            style={{ filter: imgFilter }}
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        </Link>

        {/* Top-left subtle badge */}
        <span className="absolute left-3 top-3 rounded-[2px] border border-[#D6CFC3] bg-[#FCFBF9]/90 px-2 py-0.5 font-display text-[9px] font-bold tracking-[0.1em] uppercase text-[#1C1A17] backdrop-blur-sm">
          {scooter.badge}
        </span>

        {/* Top-right Quick Actions */}
        <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(scooter.id)}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
              isWishlisted
                ? 'border-[#9E6B40] bg-[#9E6B40] text-white'
                : 'border-[#D6CFC3] bg-[#FCFBF9]/90 text-[#1C1A17] hover:border-[#1C1A17]'
            }`}
          >
            <Heart className="h-3.5 w-3.5" fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(scooter.id)}
            aria-label={isCompared ? 'Remove from compare' : 'Add to compare'}
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
              isCompared
                ? 'border-[#1C1A17] bg-[#1C1A17] text-white'
                : 'border-[#D6CFC3] bg-[#FCFBF9]/90 text-[#1C1A17] hover:border-[#1C1A17]'
            }`}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Info Block matching reference layout */}
      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-baseline justify-between gap-2">
          <Link
            to={`/scooter/${scooter.slug}`}
            className="font-display text-[17px] font-extrabold tracking-[0.02em] text-[#1C1A17] transition-colors hover:text-[#9E6B40]"
          >
            {scooter.name}
          </Link>
          <div className="text-right tabular-nums">
            <span className="font-display text-[15px] font-bold text-[#1C1A17]">
              {formatPrice(scooter.price)}
            </span>
          </div>
        </div>

        <p className="mt-1 text-[13px] text-[#5C5750]">{scooter.tagline}</p>

        <div className="mt-1.5 flex items-center gap-2 text-[12px] text-[#5C5750] tabular-nums">
          <span className="inline-flex items-center gap-1 font-medium text-[#1C1A17]">
            <Star className="h-3.5 w-3.5 fill-[#9E6B40] text-[#9E6B40]" />
            {scooter.rating.toFixed(1)}
          </span>
          <span>({scooter.reviewCount})</span>
          <span>·</span>
          <span>{scooter.specs.topSpeedKmh} km/h</span>
        </div>

        {/* Swatches */}
        <div className="mt-3.5 flex items-center gap-2">
          {scooter.colors.map((color, idx) => (
            <button
              key={color.name}
              type="button"
              onClick={() => setSelectedColorIdx(idx)}
              title={color.name}
              aria-label={`Select color ${color.name}`}
              className={`h-6 w-6 rounded-full border transition-all ${
                idx === selectedColorIdx
                  ? 'border-[#1C1A17] ring-2 ring-[#9E6B40] ring-offset-2 ring-offset-[#FCFBF9]'
                  : 'border-[#CFC8BC] hover:scale-110'
              }`}
              style={{ backgroundColor: color.hex }}
            />
          ))}
          <span className="ml-1 truncate text-[11px] text-[#5C5750]">{activeColor.name}</span>
        </div>

        {/* Actions */}
        <div className="mt-5 flex items-center gap-2 pt-1">
          <Link
            to={`/scooter/${scooter.slug}`}
            className="flex h-10 flex-1 items-center justify-center rounded-[3px] border border-[#1C1A17] bg-transparent px-4 font-display text-[11px] font-bold tracking-[0.08em] uppercase text-[#1C1A17] transition hover:bg-[#1C1A17] hover:text-[#FCFBF9]"
          >
            LEARN MORE
          </Link>
          <button
            type="button"
            onClick={() => addToCart(scooter, activeColor, 1, true)}
            className="flex h-10 items-center justify-center rounded-[3px] bg-[#9E6B40] px-3.5 font-display text-[11px] font-bold tracking-[0.08em] uppercase text-white transition hover:bg-[#855732]"
          >
            ADD
          </button>
        </div>
      </div>
    </motion.article>
  );
}
