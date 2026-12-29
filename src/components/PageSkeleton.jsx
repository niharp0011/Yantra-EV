import React from 'react';

export default function PageSkeleton() {
  return (
    <div
      aria-label="Loading page"
      className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8 animate-pulse"
    >
      <div className="h-4 w-28 rounded bg-[#EBE4D9]" />
      <div className="mt-3 h-10 w-64 max-w-full rounded bg-[#EBE4D9]" />
      <div className="mt-2 h-4 w-96 max-w-full rounded bg-[#F3EFE7]" />

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-[6px] border border-[#EBE4D9] bg-[#FCFBF9] p-4"
          >
            <div className="aspect-[4/3] w-full rounded-[4px] bg-[#EBE4D9]" />
            <div className="mt-4 flex items-center justify-between gap-2">
              <div className="h-4 w-28 rounded bg-[#EBE4D9]" />
              <div className="h-4 w-16 rounded bg-[#EBE4D9]" />
            </div>
            <div className="mt-2 h-3 w-3/4 rounded bg-[#F3EFE7]" />
            <div className="mt-4 flex gap-2">
              <div className="h-6 w-6 rounded-full bg-[#EBE4D9]" />
              <div className="h-6 w-6 rounded-full bg-[#EBE4D9]" />
              <div className="h-6 w-6 rounded-full bg-[#EBE4D9]" />
            </div>
            <div className="mt-5 h-10 w-full rounded-[3px] bg-[#EBE4D9]" />
          </div>
        ))}
      </div>
    </div>
  );
}
