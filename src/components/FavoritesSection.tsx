import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SlidersHorizontal, Star, MapPin, Utensils, Music, Film, Book, Sparkles } from 'lucide-react';
import { useData } from '../context/DataContext';

export const FavoritesSection: React.FC = () => {
  const { favorites } = useData();
  const [activeTab, setActiveTab] = useState<'All' | 'Places' | 'Foods' | 'Songs' | 'Movies' | 'Books'>('All');

  const tabs = [
    { label: 'All', icon: Sparkles },
    { label: 'Places', icon: MapPin },
    { label: 'Foods', icon: Utensils },
    { label: 'Songs', icon: Music },
    { label: 'Movies', icon: Film },
    { label: 'Books', icon: Book },
  ];

  const filteredFavorites = activeTab === 'All'
    ? favorites
    : favorites.filter((f) => f.type === activeTab);

  return (
    <section id="favorites" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0A0F1D] text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <div className="h-[1px] w-8 bg-[#C5A059]" />
            <span className="text-[#C5A059] uppercase tracking-[0.3em] text-[10px] font-bold">
              Personal Top Curation
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-white">
            Favorite Picks
          </h2>
          <p className="mt-3 text-sm text-white/60 font-light">
            Handpicked places, culinary delicacies, inspirational songs, films, and books that leave a mark.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {tabs.map((tab) => (
            <button
              key={tab.label}
              onClick={() => setActiveTab(tab.label as any)}
              className={`flex items-center gap-1.5 rounded-full px-5 py-2 text-[11px] font-bold uppercase tracking-wider transition-all ${
                activeTab === tab.label
                  ? 'bg-[#C5A059] text-[#0A0F1D] shadow-lg shadow-[#C5A059]/20'
                  : 'border border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              <tab.icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Favorite Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFavorites.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition hover:border-[#C5A059]/50 hover:shadow-2xl"
            >
              {/* Photo Header */}
              <div className="relative h-48 w-full overflow-hidden rounded-2xl">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1D] via-transparent to-transparent opacity-60" />

                <span className="absolute top-3 left-3 rounded-full bg-[#C5A059] px-3 py-1 text-[10px] font-bold text-[#0A0F1D] uppercase tracking-wider shadow">
                  {item.type}
                </span>

                {/* Rating Stars */}
                <div className="absolute bottom-3 right-3 flex items-center gap-0.5 rounded-full bg-[#0A0F1D]/80 px-2.5 py-1 backdrop-blur-md border border-white/10">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3 w-3 ${
                        i < item.rating ? 'text-[#C5A059] fill-[#C5A059]' : 'text-white/20'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Text Info */}
              <div className="mt-4 space-y-2">
                <h3 className="font-serif text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-xs font-semibold text-[#C5A059]">
                  {item.creatorOrLocation}
                </p>
                <p className="text-xs text-white/70 leading-relaxed font-light">
                  {item.description}
                </p>

                {item.quoteOrLink && (
                  <p className="text-[11px] font-serif italic text-[#F3E5AB] pt-2 border-t border-white/10">
                    "{item.quoteOrLink}"
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
