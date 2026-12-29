import React from 'react';

export default function SkeletonCard() {
  return (
    <div className="rounded-[6px] border border-[#EBE4D9] bg-[#FCFBF9] p-4 animate-pulse">
      <div className="aspect-[4/3] w-full rounded-[4px] bg-[#EBE4D9]" />
      <div className="mt-4 flex justify-between">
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
  );
}
