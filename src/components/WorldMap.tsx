import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, MapPin, Sun, Utensils, Calendar, X, Sparkles, Navigation } from 'lucide-react';
import { useData } from '../context/DataContext';
import { VisitedCountry } from '../types';

export const WorldMap: React.FC = () => {
  const { visitedCountries } = useData();
  const [activeCountry, setActiveCountry] = useState<VisitedCountry | null>(null);

  return (
    <section id="world-map" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0A0F1D] text-white overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-gradient-to-tr from-blue-600/10 via-purple-600/10 to-[#C5A059]/10 blur-[150px] pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        {/* Section Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <div className="h-[1px] w-8 bg-[#C5A059]" />
            <span className="text-[#C5A059] uppercase tracking-[0.3em] text-[10px] font-bold">
              Interactive Global Map
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-white">
            Visited Countries & Footprints
          </h2>
          <p className="mt-3 text-sm text-white/60 font-light">
            Click any glowing destination marker to explore local food, weather, stories, and photography.
          </p>
        </div>

        {/* Interactive World Map Canvas Container */}
        <div className="relative rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-10 backdrop-blur-2xl shadow-2xl overflow-hidden min-h-[450px] sm:min-h-[550px] flex items-center justify-center">
          {/* Decorative Grid Lines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

          {/* SVG World Map Illustration */}
          <svg
            viewBox="0 0 1000 500"
            className="w-full h-auto opacity-70 filter drop-shadow-lg"
          >
            {/* World Landmass Silhouettes (Simplified Vector paths) */}
            {/* North America */}
            <path
              d="M 150 120 Q 220 80 280 110 T 320 200 Q 220 260 160 220 Z"
              fill="#1e293b"
            />
            {/* South America */}
            <path
              d="M 280 280 Q 340 300 320 420 Q 260 440 250 340 Z"
              fill="#1e293b"
            />
            {/* Europe */}
            <path
              d="M 460 100 Q 540 80 580 140 Q 520 180 460 140 Z"
              fill="#1e293b"
            />
            {/* Africa */}
            <path
              d="M 480 180 Q 580 180 580 320 Q 520 380 460 280 Z"
              fill="#1e293b"
            />
            {/* Asia */}
            <path
              d="M 600 80 Q 820 60 880 200 Q 720 280 600 200 Z"
              fill="#1e293b"
            />
            {/* Australia & Oceania */}
            <path
              d="M 780 320 Q 880 310 870 410 Q 780 420 780 320 Z"
              fill="#1e293b"
            />

            {/* Glowing Map Pins for Visited Countries */}
            {visitedCountries.map((country) => {
              const x = ((country.lng + 180) / 360) * 920 + 40;
              const y = ((90 - country.lat) / 180) * 440 + 30;

              const isSelected = activeCountry?.code === country.code;

              return (
                <g key={country.code} className="cursor-pointer group" onClick={() => setActiveCountry(country)}>
                  {/* Glowing Pulse Ring */}
                  <circle
                    cx={x}
                    cy={y}
                    r={isSelected ? 16 : 10}
                    className={`${
                      isSelected ? 'fill-[#C5A059]/30 stroke-[#C5A059]' : 'fill-[#C5A059]/20 stroke-[#C5A059]/50'
                    } animate-ping stroke-1`}
                  />

                  {/* Core Pin Dot */}
                  <circle
                    cx={x}
                    cy={y}
                    r={isSelected ? 7 : 5}
                    className={`${
                      isSelected ? 'fill-[#F3E5AB]' : 'fill-[#C5A059] group-hover:fill-[#F3E5AB]'
                    } transition-all duration-300 shadow-lg`}
                  />

                  {/* Country Flag Label */}
                  <text
                    x={x + 10}
                    y={y + 4}
                    fill="#e2e8f0"
                    fontSize="11"
                    fontWeight="bold"
                    className="pointer-events-none drop-shadow"
                  >
                    {country.flag} {country.name}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Quick Select Buttons below Map */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-2 overflow-x-auto py-2">
            {visitedCountries.map((c) => (
              <button
                key={c.code}
                onClick={() => setActiveCountry(c)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all ${
                  activeCountry?.code === c.code
                    ? 'bg-[#C5A059] text-[#0A0F1D] shadow-lg'
                    : 'border border-white/10 bg-[#0A0F1D]/80 text-white/80 hover:border-white/20'
                }`}
              >
                <span>{c.flag}</span>
                <span>{c.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Country Detail Drawer Modal */}
      <AnimatePresence>
        {activeCountry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F1D]/90 p-4 backdrop-blur-2xl"
            onClick={() => setActiveCountry(null)}
          >
            <div
              className="relative max-w-xl w-full rounded-3xl border border-white/10 bg-[#0A0F1D] p-6 sm:p-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveCountry(null)}
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/80 text-white border border-white/10 hover:bg-rose-600 transition"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-3">
                <span className="text-4xl">{activeCountry.flag}</span>
                <div>
                  <h3 className="font-serif text-3xl font-bold text-white">
                    {activeCountry.name}
                  </h3>
                  <p className="text-xs text-[#C5A059] font-semibold mt-0.5 uppercase tracking-wider">
                    Visited in {activeCountry.visitYear} • Duration: {activeCountry.duration}
                  </p>
                </div>
              </div>

              {/* Photo Banner */}
              {activeCountry.photos[0] && (
                <div className="mt-5 h-48 w-full overflow-hidden rounded-2xl border border-white/10">
                  <img
                    src={activeCountry.photos[0]}
                    alt={activeCountry.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              {/* Weather & Local Food Info */}
              <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <span className="flex items-center gap-1.5 font-bold text-[#C5A059] mb-1">
                    <Sun className="h-4 w-4" /> Local Climate
                  </span>
                  <p className="text-white/80 font-medium">{activeCountry.weather}</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <span className="flex items-center gap-1.5 font-bold text-[#C5A059] mb-1">
                    <Utensils className="h-4 w-4" /> Local Delicacies
                  </span>
                  <p className="text-white/80 font-medium">{activeCountry.localFood}</p>
                </div>
              </div>

              {/* Travel Story */}
              <div className="mt-5 rounded-r-xl border-l-2 border-[#C5A059] bg-gradient-to-r from-[#C5A059]/10 to-transparent p-4 text-xs">
                <h4 className="font-bold text-[#F3E5AB] mb-1 flex items-center gap-1.5 uppercase tracking-wider">
                  <Sparkles className="h-4 w-4 text-[#C5A059]" /> Footprint Story
                </h4>
                <p className="text-white/80 leading-relaxed font-light">{activeCountry.story}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
