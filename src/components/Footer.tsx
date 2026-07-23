import React from 'react';
import { Camera, Heart, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#0A0F1D] py-12 px-4 sm:px-6 lg:px-8 text-white/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5">
            <Camera className="h-4 w-4 text-[#C5A059]" />
          </div>
          <div>
            <span className="font-serif text-base font-bold text-white tracking-widest">ALEX RIVERA</span>
            <p className="text-[10px] text-[#C5A059] uppercase tracking-wider">Life Journey & Visual Archive</p>
          </div>
        </div>

        {/* Heart quote requirement */}
        <p className="flex items-center gap-1.5 text-xs text-white/80 font-light text-center">
          Made with <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500 inline animate-pulse" /> to preserve life's beautiful memories.
        </p>

        {/* Copyright & Scroll Top */}
        <div className="flex items-center gap-4 text-xs font-light">
          <span>© {currentYear} Alex Rivera. All rights reserved.</span>
          <button
            onClick={scrollToTop}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#C5A059] hover:border-[#C5A059] hover:bg-[#C5A059] hover:text-[#0A0F1D] transition"
            title="Back to Top"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
