import React from 'react';
import { Link } from 'react-router-dom';
import { BatteryCharging, Compass, Leaf, ShieldCheck } from 'lucide-react';
import { IMG } from '../data/scooters';

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-[#EBE4D9] bg-[#F3EFE7] py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="font-display text-[10px] font-bold tracking-[0.14em] uppercase text-[#9E6B40]">
              Our Philosophy
            </span>
            <h1 className="mt-2 font-display text-[34px] sm:text-[44px] font-extrabold leading-[1.08] uppercase text-[#1C1A17]">
              Quiet Machines. Timeless Form.
            </h1>
            <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-[#5C5750]">
              Founded between Bengaluru&apos;s engineering labs and Stockholm&apos;s industrial design studios,
              Yantrashree Technologies builds electric scooters stripped of noise, clutter, and disposable trends.
            </p>
            <div className="mt-7 flex gap-4">
              <Link
                to="/scooters"
                className="inline-flex h-11 items-center rounded-[3px] bg-[#1C1A17] px-6 font-display text-[12px] font-bold tracking-[0.08em] uppercase text-white hover:bg-[#33302B]"
              >
                Explore Lineup
              </Link>
              <Link
                to="/test-ride"
                className="inline-flex h-11 items-center rounded-[3px] border border-[#1C1A17] px-6 font-display text-[12px] font-bold tracking-[0.08em] uppercase text-[#1C1A17] hover:bg-[#FCFBF9]"
              >
                Book Test Ride
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <img
              src={IMG.aurora}
              alt="Yantrashree Aurora Edition craftsmanship"
              className="aspect-[4/3] w-full rounded-[6px] border border-[#D6CFC3] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: BatteryCharging,
              title: '1,200+ Charge Hubs',
              desc: 'Dense fast-charging and battery-swap coverage across 18 major metro corridors.',
            },
            {
              icon: Compass,
              title: 'Scandinavian Restraint',
              desc: 'Every curve reduces drag, minimizes part count, and ages gracefully over a decade.',
            },
            {
              icon: Leaf,
              title: 'Recycled Alloy Frames',
              desc: 'Over 64% reclaimed aluminum in our chassis and modular repairable body panels.',
            },
            {
              icon: ShieldCheck,
              title: '5-Year Assurance',
              desc: 'IP67/IP68 sealed battery enclosures tested through monsoons and 48°C summers.',
            },
          ].map((item) => (
            <div key={item.title} className="rounded-[6px] border border-[#D6CFC3] bg-[#FCFBF9] p-6">
              <item.icon className="h-6 w-6 text-[#9E6B40]" strokeWidth={1.7} />
              <h3 className="mt-4 font-display text-[15px] font-bold uppercase text-[#1C1A17]">
                {item.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#5C5750]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
