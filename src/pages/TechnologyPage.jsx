import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BatteryCharging,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react';
import TechPhoneMockup from '../components/TechPhoneMockup';
import AccessoryVisual from '../components/AccessoryVisual';

const APP_TABS = [
  { id: 'battery', label: 'Battery & Health', icon: BatteryCharging, desc: 'Real-time cell temperature, charge level, and remaining IDC range.' },
  { id: 'gps', label: 'Live GPS & Swap Map', icon: MapPin, desc: 'Pinpoint scooter location and route straight to the nearest swap hub.' },
  { id: 'modes', label: 'Riding Modes', icon: Sparkles, desc: 'Switch effortlessly between Eco Glide, City Calm, Sport Pulse, and Warp.' },
  { id: 'alerts', label: 'Safety & OTA Alerts', icon: Wrench, desc: 'Geofence anti-theft protection, service reminders, and wireless updates.' },
];

export default function TechnologyPage() {
  const [activeTab, setActiveTab] = useState('battery');

  return (
    <div>
      {/* Dark Slate Hero Showcase matching reference screenshot */}
      <section className="bg-[#1E2429] text-[#F4F3EF]">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <span className="font-display text-[10px] font-bold tracking-[0.16em] uppercase text-[#2FB39B]">
              VOLT Intelligence
            </span>
            <h1 className="mt-2 font-display text-[34px] sm:text-[46px] font-extrabold leading-[1.06] uppercase text-white">
              Technology &amp; Smart App
            </h1>
            <p className="mt-4 max-w-[500px] text-[15px] leading-relaxed text-[#C2C9D0]">
              Precision LFP and Lithium-ion energy storage paired with an intuitive dark-mode companion app
              for live telemetry, geofencing, and wireless firmware upgrades.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/12 pt-6 tabular-nums">
              <div>
                <div className="font-display text-[22px] font-extrabold text-[#2FB39B]">IP67</div>
                <div className="text-[11px] uppercase tracking-[0.06em] text-[#9AA4AE]">Battery Seal</div>
              </div>
              <div>
                <div className="font-display text-[22px] font-extrabold text-white">1,500+</div>
                <div className="text-[11px] uppercase tracking-[0.06em] text-[#9AA4AE]">Charge Cycles</div>
              </div>
              <div>
                <div className="font-display text-[22px] font-extrabold text-[#D4A373]">1,200+</div>
                <div className="text-[11px] uppercase tracking-[0.06em] text-[#9AA4AE]">Swap Hubs</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <TechPhoneMockup activeTab={activeTab} />
          </div>
        </div>
      </section>

      {/* Interactive App Feature Tabs */}
      <section className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-display text-[10px] font-bold tracking-[0.14em] uppercase text-[#9E6B40]">
              Interactive Preview
            </span>
            <h2 className="mt-1 font-display text-[24px] sm:text-[28px] font-extrabold uppercase text-[#1C1A17]">
              Control Every Ride From Your Pocket
            </h2>
          </div>
          <p className="text-[13px] text-[#5C5750]">Select a feature below to update the live app screen above.</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {APP_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex flex-col rounded-[6px] border p-5 text-left transition ${
                  active
                    ? 'border-[#1E2429] bg-[#1E2429] text-white'
                    : 'border-[#D6CFC3] bg-[#FCFBF9] text-[#1C1A17] hover:border-[#9E6B40]'
                }`}
              >
                <tab.icon className={`h-5 w-5 ${active ? 'text-[#2FB39B]' : 'text-[#9E6B40]'}`} />
                <h3 className="mt-3 font-display text-[14px] font-bold uppercase">{tab.label}</h3>
                <p className={`mt-1.5 text-[12px] leading-relaxed ${active ? 'text-[#C2C9D0]' : 'text-[#5C5750]'}`}>
                  {tab.desc}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Hardware Cutaway Showcase */}
      <section className="border-y border-[#EBE4D9] bg-[#F3EFE7] py-16">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <AccessoryVisual type="battery" className="rounded-[6px] border border-[#2D353C]" />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <span className="font-display text-[10px] font-bold tracking-[0.14em] uppercase text-[#9E6B40]">
              Energy Architecture
            </span>
            <h2 className="font-display text-[26px] sm:text-[30px] font-extrabold uppercase text-[#1C1A17]">
              Thermally Stabilized Lithium-ion &amp; LFP Packs
            </h2>
            <p className="text-[14px] leading-relaxed text-[#5C5750]">
              Engineered specifically for Indian summers up to 48°C and heavy monsoon streets. Every cell module is
              potted in fire-retardant aluminum housing with 16-point smart BMS monitoring.
            </p>
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
              {[
                { icon: Zap, label: '0–80% Fast Charge', val: '3.2 – 3.9 hrs' },
                { icon: ShieldCheck, label: 'Safety Standard', val: 'AIS-156 Phase 2' },
                { icon: Smartphone, label: 'Diagnostics', val: '24/7 Cloud BMS' },
              ].map((s) => (
                <div key={s.label} className="rounded-[5px] border border-[#D6CFC3] bg-[#FCFBF9] p-4">
                  <s.icon className="h-4 w-4 text-[#9E6B40]" />
                  <div className="mt-2 text-[11px] uppercase tracking-[0.06em] text-[#5C5750]">{s.label}</div>
                  <div className="font-display text-[14px] font-bold text-[#1C1A17]">{s.val}</div>
                </div>
              ))}
            </div>
            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                to="/scooters"
                className="inline-flex h-11 items-center rounded-[3px] bg-[#1C1A17] px-6 font-display text-[12px] font-bold tracking-[0.08em] uppercase text-white hover:bg-[#33302B]"
              >
                Explore Models
              </Link>
              <Link
                to="/accessories"
                className="inline-flex h-11 items-center rounded-[3px] border border-[#1C1A17] px-6 font-display text-[12px] font-bold tracking-[0.08em] uppercase text-[#1C1A17] hover:bg-[#FCFBF9]"
              >
                Shop Chargers &amp; Parts
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
