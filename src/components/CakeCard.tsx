import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CakeItem } from '../data/patisserie';
import { ClickTone } from '../utils/sound';
import { BrandMark } from './BrandMark';

interface CakeCardProps {
  cake: CakeItem;
  index: number;
  onQuickView: (cake: CakeItem, startTab: 'details' | 'inquire') => void;
  onPlayClick: (tone?: ClickTone) => void;
}

export function CakeCard({
  cake,
  index,
  onQuickView,
  onPlayClick,
}: CakeCardProps) {
  const [imageError, setImageError] = useState(false);

  if (cake.isBespoke) {
    return (
      <article
        className="reveal flex flex-col justify-between bg-[#211813] text-[#FAF7F2] rounded-sm p-8 sm:p-9 min-h-[420px] transition-transform duration-300 ease-out hover:-translate-y-1 cursor-pointer group"
        style={{ transitionDelay: `${(index % 3) * 70}ms` }}
        onClick={() => {
          onPlayClick('primary');
          onQuickView(cake, 'inquire');
        }}
      >
        <div className="flex items-start justify-between">
          <BrandMark className="w-12 h-12 text-[#D9B982] transition-transform duration-500 ease-out group-hover:scale-105" />
          <span className="text-xs text-[#D9B982] tabular-nums">
            From ${cake.startingPrice}
          </span>
        </div>

        <div className="mt-10">
          <p className="text-xs tracking-[0.12em] uppercase text-[#D9B982]/90">
            {cake.kicker}
          </p>
          <h3 className="mt-2 font-serif text-3xl font-normal text-[#FAF7F2] leading-tight">
            {cake.name}
          </h3>
          <p className="mt-3 text-sm text-[#FAF7F2]/75 leading-relaxed">
            {cake.shortDescription}
          </p>
        </div>

        <div className="mt-8 pt-5 border-t border-[#D9B982]/25 flex items-center justify-between">
          <span className="text-xs font-medium tracking-[0.06em] text-[#D9B982] group-hover:text-[#FAF7F2] transition-colors">
            Request Consultation
          </span>
          <ArrowUpRight
            className="w-4 h-4 text-[#D9B982] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
      </article>
    );
  }

  return (
    <article
      className="reveal group flex flex-col bg-[#FAF7F2] transition-transform duration-300 ease-out hover:-translate-y-1"
      style={{ transitionDelay: `${(index % 3) * 70}ms` }}
    >
      {/* 4:3 Image Frame with Zero-Broken-Image Fallback */}
      <button
        type="button"
        onClick={() => {
          onPlayClick('soft');
          onQuickView(cake, 'details');
        }}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#F2ECE1] text-left cursor-pointer"
        aria-label={`Quick view ${cake.name}`}
      >
        {cake.image && !imageError ? (
          <img
            src={cake.image}
            alt={cake.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F2ECE1] to-[#E6DCCB] p-6 text-center">
            <BrandMark className="w-12 h-12 text-[#A68246] mb-3" />
            <span className="font-serif text-xl text-[#211813]">{cake.name}</span>
          </div>
        )}

        {/* Quiet hover scrim + Quick View action */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18110D]/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
        <span className="pointer-events-none absolute bottom-3.5 left-4 text-xs font-medium tracking-[0.08em] uppercase text-[#FAF7F2] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          Quick View
        </span>
      </button>

      {/* Clean unboxed editorial metadata */}
      <div className="pt-5 flex-1 flex flex-col">
        <p className="text-xs text-[#876632]">{cake.kicker}</p>

        <div className="mt-1.5 flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-2xl font-medium text-[#211813] leading-snug">
            <button
              type="button"
              onClick={() => {
                onPlayClick('soft');
                onQuickView(cake, 'details');
              }}
              className="text-left hover:text-[#A68246] transition-colors cursor-pointer"
            >
              {cake.name}
            </button>
          </h3>
          <span className="text-sm font-medium text-[#211813] tabular-nums shrink-0">
            From ${cake.startingPrice}
          </span>
        </div>

        <p className="mt-2 text-sm text-[#5B4B40] leading-relaxed flex-1">
          {cake.shortDescription}
        </p>

        <div className="mt-5 pt-4 border-t border-[#E2D9C9] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              onPlayClick('soft');
              onQuickView(cake, 'details');
            }}
            className="text-xs font-medium tracking-[0.05em] text-[#5B4B40] hover:text-[#211813] transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer"
          >
            View Sizes &amp; Notes
          </button>
          <button
            type="button"
            onClick={() => {
              onPlayClick('primary');
              onQuickView(cake, 'inquire');
            }}
            className="inline-flex items-center gap-1 text-xs font-medium tracking-[0.05em] text-[#211813] hover:text-[#A68246] transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer"
          >
            <span>Inquire</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
