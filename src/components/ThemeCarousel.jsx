import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { HOME_THEMES } from '../data/scooters';

export default function ThemeCarousel() {
  // Duplicate array for seamless infinite CSS marquee loop
  const track = [...HOME_THEMES, ...HOME_THEMES];

  return (
    <section className="overflow-hidden border-y border-[#EBE4D9] bg-[#F3EFE7]/60 py-10">
      <div className="mx-auto mb-6 flex max-w-[1320px] items-end justify-between px-4 sm:px-6 lg:px-8">
        <div>
          <span className="font-display text-[10px] font-bold tracking-[0.14em] uppercase text-[#9E6B40]">
            Curated Themes
          </span>
          <h2 className="mt-1 font-display text-[20px] sm:text-[22px] font-extrabold tracking-[0.03em] uppercase text-[#1C1A17]">
            Built for Every Street
          </h2>
        </div>
        <span className="hidden text-[12px] text-[#5C5750] sm:inline">
          Hover any card to pause
        </span>
      </div>

      <div className="marquee-wrapper w-full overflow-hidden">
        <div className="marquee-track gap-5 px-2.5">
          {track.map((item, idx) => (
            <Link
              key={`${item.title}-${idx}`}
              to={`/scooter/${item.slug}`}
              className="group relative flex w-[236px] sm:w-[270px] lg:w-[300px] shrink-0 flex-col overflow-hidden rounded-[6px] border border-[#D6CFC3] bg-[#FCFBF9] p-3 transition hover:border-[#9E6B40] hover:shadow-[0_10px_24px_rgba(28,26,23,0.08)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-[#F3EFE7]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-2.5 top-2.5 rounded-[2px] bg-[#1C1A17]/85 px-2 py-0.5 font-display text-[9px] font-bold tracking-[0.12em] uppercase text-[#FCFBF9]">
                  {item.tag}
                </span>
              </div>
              <div className="mt-3 flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-[13px] font-bold uppercase tracking-[0.03em] text-[#1C1A17] group-hover:text-[#9E6B40]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[12px] text-[#5C5750]">{item.subtitle}</p>
                </div>
                <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#5C5750] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#9E6B40]" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
