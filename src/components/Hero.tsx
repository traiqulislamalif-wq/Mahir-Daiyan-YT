import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, MapPin, ArrowDown, Sparkles, Play, Compass, Heart } from 'lucide-react';
import { initialHeroSlides } from '../data/initialData';

export const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % initialHeroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#0A0F1D] pt-20 px-6 sm:px-12">
      {/* Background Slideshow with subtle Ken Burns zoom */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 0.35, scale: 1.05 }}
          exit={{ opacity: 0, scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="absolute inset-0 z-0"
        >
          <img
            src={initialHeroSlides[currentSlide]}
            alt="Hero Cinematic Slideshow"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover filter brightness-[0.4] contrast-[1.1]"
          />
        </motion.div>
      </AnimatePresence>

      {/* Luxury Dark Overlays */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0A0F1D] via-[#0A0F1D]/60 to-[#0A0F1D]/80" />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,15,29,0.85)_100%)]" />

      {/* Background Aurora Effects */}
      <div className="pointer-events-none absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] z-10" />
      <div className="pointer-events-none absolute bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] z-10" />

      {/* Main Grid Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 py-12 items-center">
        {/* Hero Section: Left Side */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center space-x-3 mb-6"
          >
            <div className="h-[1px] w-12 bg-[#C5A059]" />
            <span className="text-[#C5A059] uppercase tracking-[0.3em] text-[10px] font-bold">
              Life's Cinematic Journey
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-[52px] sm:text-[76px] lg:text-[84px] leading-[0.92] font-light mb-6 font-serif italic tracking-tight text-white"
          >
            Welcome to<br />
            <span className="font-sans not-italic font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-white/90 to-white/40 uppercase tracking-tighter">
              My World
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="text-white/60 text-base sm:text-lg max-w-lg leading-relaxed mb-10 font-light"
          >
            Every picture tells a story. Every journey creates a memory. Experience over a decade of exploration and emotion through my lens.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#about"
              className="px-8 py-4 bg-white text-[#0A0F1D] rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-[#F3E5AB] transition-colors shadow-2xl flex items-center gap-2"
            >
              <Compass className="h-4 w-4" />
              <span>Explore My Story</span>
            </a>

            <a
              href="#gallery"
              className="px-8 py-4 border border-white/20 backdrop-blur-lg rounded-lg font-bold text-xs uppercase tracking-widest text-white hover:bg-white/5 transition-colors flex items-center gap-2"
            >
              <Camera className="h-4 w-4 text-[#C5A059]" />
              <span>View Gallery</span>
            </a>
          </motion.div>
        </div>

        {/* Glassmorphism Cards: Right Side */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
          {/* Top Feature Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl relative overflow-hidden group shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-2xl" />
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-[#C5A059] mb-1 font-bold">
                  Latest Expedition
                </p>
                <h3 className="text-xl font-bold italic font-serif text-white">Nordic Silence</h3>
              </div>
              <span className="text-[10px] font-mono text-white/40 uppercase">JULY 2026</span>
            </div>

            <div className="relative w-full h-36 rounded-xl overflow-hidden border border-white/10 mb-4 group cursor-pointer">
              <img
                src={initialHeroSlides[0]}
                alt="Nordic Silence Preview"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-75"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <div className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center bg-black/40 backdrop-blur-md">
                  <Play className="w-4 h-4 fill-white text-white ml-0.5" />
                </div>
              </div>
            </div>

            <div className="flex justify-between text-[11px] text-white/60">
              <span>Icelandic Highlands & Fjords</span>
              <a href="#travel" className="text-[#C5A059] font-medium hover:underline">
                View Album →
              </a>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="p-5 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl">
              <p className="text-3xl font-light text-[#C5A059] font-serif">38</p>
              <p className="text-[10px] uppercase tracking-widest text-white/40 mt-1">Countries Visited</p>
            </div>
            <div className="p-5 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl">
              <p className="text-3xl font-light text-[#C5A059] font-serif">12.8k</p>
              <p className="text-[10px] uppercase tracking-widest text-white/40 mt-1">Photos Captured</p>
            </div>
          </motion.div>

          {/* Interactive Teaser Quote */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="p-4 bg-gradient-to-r from-[#C5A059]/10 to-transparent border-l-2 border-[#C5A059] rounded-r-xl"
          >
            <p className="text-[11px] italic text-white/80 font-serif">
              "Adventure is worthwhile in itself." — Amelia Earhart
            </p>
          </motion.div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex space-x-1.5">
        {initialHeroSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-[2px] transition-all duration-500 ${
              currentSlide === idx ? 'w-8 bg-[#C5A059]' : 'w-4 bg-white/20 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
