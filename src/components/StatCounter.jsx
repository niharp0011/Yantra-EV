import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

export default function StatCounter({ value, suffix = '', label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf;
    const duration = 1100;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <div ref={ref} className="rounded-[5px] border border-[#D6CFC3] bg-[#FCFBF9] p-6 text-center">
      <div className="font-display text-[32px] sm:text-[38px] font-extrabold tracking-[-0.02em] text-[#1C1A17] tabular-nums">
        {display.toLocaleString()}
        <span className="text-[#9E6B40]">{suffix}</span>
      </div>
      <div className="mt-1.5 text-[12px] font-medium tracking-[0.06em] uppercase text-[#5C5750]">
        {label}
      </div>
    </div>
  );
}
