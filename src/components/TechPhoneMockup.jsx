import React from 'react';
import { motion } from 'framer-motion';
import {
  BatteryCharging,
  MapPin,
  ShieldCheck,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react';

export default function TechPhoneMockup({ activeTab = 'battery' }) {
  return (
    <div className="relative mx-auto w-[268px] rounded-[34px] border-[6px] border-[#111518] bg-[#161B20] p-3.5 text-[#F4F3EF] shadow-[0_30px_60px_rgba(0,0,0,0.45)]">
      {/* Notch */}
      <div className="mx-auto mb-3 h-4 w-20 rounded-full bg-[#0C0F12]" />

      {/* App Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div>
          <div className="font-display text-[10px] font-bold tracking-[0.14em] text-[#2FB39B] uppercase">
            VOLT Live
          </div>
          <div className="text-[12px] font-semibold text-white">Model S · Connected</div>
        </div>
        <span className="h-2.5 w-2.5 rounded-full bg-[#2FB39B] shadow-[0_0_8px_#2FB39B]" />
      </div>

      {/* Dynamic Screen Content */}
      <div className="mt-4 min-h-[300px]">
        {activeTab === 'battery' && (
          <motion.div
            key="battery"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative flex h-36 w-36 items-center justify-center rounded-full border-[6px] border-white/10">
              <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#2FB39B"
                  strokeWidth="6"
                  strokeDasharray="326"
                  strokeDashoffset="46"
                  strokeLinecap="round"
                />
              </svg>
              <div>
                <div className="font-display text-[32px] font-extrabold text-white tabular-nums">86%</div>
                <div className="text-[10px] tracking-[0.1em] uppercase text-[#9AA4AE]">121 km left</div>
              </div>
            </div>
            <div className="mt-5 grid w-full grid-cols-2 gap-2 text-left">
              <div className="rounded-[8px] bg-white/6 p-2.5">
                <BatteryCharging className="h-3.5 w-3.5 text-[#2FB39B]" />
                <div className="mt-1 text-[10px] text-[#9AA4AE]">Cell Temp</div>
                <div className="text-[12px] font-bold tabular-nums">29°C Optimal</div>
              </div>
              <div className="rounded-[8px] bg-white/6 p-2.5">
                <Zap className="h-3.5 w-3.5 text-[#D4A373]" />
                <div className="mt-1 text-[10px] text-[#9AA4AE]">Fast Charge</div>
                <div className="text-[12px] font-bold tabular-nums">42 min → 80%</div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'gps' && (
          <motion.div
            key="gps"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="space-y-3"
          >
            <div className="relative h-44 overflow-hidden rounded-[12px] border border-white/10 bg-[#1F272E]">
              <div
                className="h-full w-full opacity-35"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 220 170">
                <path
                  d="M25 140 Q70 90 115 95 T195 35"
                  fill="none"
                  stroke="#2FB39B"
                  strokeWidth="3"
                  strokeDasharray="6 5"
                />
                <circle cx="25" cy="140" r="6" fill="#D4A373" />
                <circle cx="195" cy="35" r="7" fill="#2FB39B" />
              </svg>
              <div className="absolute bottom-2 left-2 right-2 rounded-[6px] bg-[#111518]/90 px-3 py-2 text-[11px]">
                <span className="font-semibold text-[#2FB39B]">Live Location:</span> Indiranagar 100ft Rd
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-[8px] bg-white/6 p-3 text-[11px]">
              <MapPin className="h-4 w-4 text-[#2FB39B]" />
              <div>
                <div className="font-semibold text-white">Nearest Swap Hub: 1.2 km</div>
                <div className="text-[#9AA4AE]">4 charged packs available</div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'modes' && (
          <motion.div
            key="modes"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="space-y-2.5"
          >
            {[
              { name: 'Eco Glide', range: '140 km IDC', active: false },
              { name: 'City Calm', range: '122 km IDC', active: true },
              { name: 'Sport Pulse', range: '95 km/h max', active: false },
              { name: 'Warp Boost', range: '0–40 in 2.6s', active: false },
            ].map((m) => (
              <div
                key={m.name}
                className={`flex items-center justify-between rounded-[10px] border p-3 ${
                  m.active
                    ? 'border-[#2FB39B] bg-[#2FB39B]/12'
                    : 'border-white/10 bg-white/5'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className={`h-4 w-4 ${m.active ? 'text-[#2FB39B]' : 'text-[#9AA4AE]'}`} />
                  <div>
                    <div className="text-[12px] font-bold text-white">{m.name}</div>
                    <div className="text-[10px] text-[#9AA4AE] tabular-nums">{m.range}</div>
                  </div>
                </div>
                {m.active && (
                  <span className="rounded-full bg-[#2FB39B] px-2 py-0.5 text-[9px] font-bold text-[#0E1316]">
                    ACTIVE
                  </span>
                )}
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === 'alerts' && (
          <motion.div
            key="alerts"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="space-y-2.5"
          >
            {[
              { icon: ShieldCheck, title: 'Anti-Theft Armed', sub: 'Geofence radius 200 m', color: 'text-[#2FB39B]' },
              { icon: Wrench, title: 'Next Service Check', sub: 'In 2,400 km · Free inspection', color: 'text-[#D4A373]' },
              { icon: Zap, title: 'OTA v4.2 Ready', sub: 'Smoother regen braking curve', color: 'text-[#2FB39B]' },
            ].map((a) => (
              <div key={a.title} className="flex items-start gap-2.5 rounded-[10px] border border-white/10 bg-white/5 p-3">
                <a.icon className={`mt-0.5 h-4 w-4 shrink-0 ${a.color}`} />
                <div>
                  <div className="text-[12px] font-bold text-white">{a.title}</div>
                  <div className="text-[10px] text-[#9AA4AE]">{a.sub}</div>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Bottom Home Indicator */}
      <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-white/25" />
    </div>
  );
}
