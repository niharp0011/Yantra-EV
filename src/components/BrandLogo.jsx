import React from 'react';

export default function BrandLogo({ compact = false }) {
  return (
    <div className="flex items-center gap-2 sm:gap-2.5 select-none">
      <svg
        width="26"
        height="26"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 text-[#855732] sm:h-[30px] sm:w-[30px]"
      >
        <path
          d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path d="M18 3V18M18 18L31 10.5M18 18L5 10.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M18 18V33" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M18 9L25.5 13.3V22.7L18 27L10.5 22.7V13.3L18 9Z"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.7"
        />
      </svg>
      <div className="leading-[1.05]">
        <div className="font-display text-[11px] sm:text-[14px] font-bold tracking-[0.05em] text-[#1C1A17]">
          YANTRASHREE
        </div>
        {!compact && (
          <div className="hidden min-[380px]:block font-display text-[8px] sm:text-[10px] font-semibold tracking-[0.15em] text-[#5C5750]">
            TECHNOLOGIES
          </div>
        )}
      </div>
    </div>
  );
}
