import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Gift, Calendar, Users, X, Camera } from 'lucide-react';
import { useData } from '../context/DataContext';
import { FamilyMember } from '../types';

export const FamilyAlbum: React.FC = () => {
  const { family, likeFamilyMember } = useData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeFamilyMember, setActiveFamilyMember] = useState<FamilyMember | null>(null);

  const categories = ['All', 'Parents', 'Siblings', 'Grandparents', 'Family Gatherings', 'Celebrations'];

  const filteredFamily = selectedCategory === 'All'
    ? family
    : family.filter((f) => f.category === selectedCategory);

  return (
    <section id="family" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0A0F1D] text-white">
      {/* Warm Soft Glow */}
      <div className="absolute top-1/2 left-0 h-96 w-96 rounded-full bg-[#C5A059]/10 blur-[140px]" />

      <div className="mx-auto max-w-7xl">
        {/* Section Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <div className="h-[1px] w-8 bg-[#C5A059]" />
            <span className="text-[#C5A059] uppercase tracking-[0.3em] text-[10px] font-bold">
              Family Album & Bond
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-white">
            Cherished Roots & Loved Ones
          </h2>
          <p className="mt-3 text-sm text-white/60 font-light">
            A tribute to parents, siblings, grandparents, and warm family reunions.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-5 py-2 text-[11px] font-bold uppercase tracking-wider transition-all ${
                selectedCategory === cat
                  ? 'bg-[#C5A059] text-[#0A0F1D] shadow-lg shadow-[#C5A059]/20'
                  : 'border border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredFamily.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition hover:border-[#C5A059]/50 hover:shadow-2xl hover:-translate-y-1"
            >
              {/* Avatar Image */}
              <div
                className="relative aspect-square w-full overflow-hidden rounded-2xl cursor-pointer"
                onClick={() => setActiveFamilyMember(member)}
              >
                <img
                  src={member.avatar}
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1D] via-transparent to-transparent opacity-60" />

                <span className="absolute top-3 left-3 rounded-full bg-[#C5A059] px-3 py-1 text-[10px] font-bold text-[#0A0F1D] uppercase tracking-wider shadow-md">
                  {member.relation}
                </span>
              </div>

              {/* Content */}
              <div className="mt-4 space-y-2">
                <h3 className="font-serif text-lg font-bold text-white">
                  {member.name}
                </h3>

                <p className="flex items-center gap-1.5 text-xs text-[#C5A059] font-medium">
                  <Gift className="h-3.5 w-3.5" />
                  {member.birthday}
                </p>

                <p className="text-xs text-white/70 line-clamp-2 font-light">
                  {member.shortMemory}
                </p>

                {/* Footer Buttons */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={() => likeFamilyMember(member.id)}
                    className="flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-xs font-bold text-rose-400 transition hover:bg-rose-500/20"
                  >
                    <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
                    <span>{member.likes}</span>
                  </button>

                  <button
                    onClick={() => setActiveFamilyMember(member)}
                    className="flex items-center gap-1 text-xs font-semibold text-white/60 hover:text-[#C5A059]"
                  >
                    <Camera className="h-3.5 w-3.5" />
                    <span>Photos</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Member Gallery Modal */}
      <AnimatePresence>
        {activeFamilyMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F1D]/90 p-4 backdrop-blur-2xl"
            onClick={() => setActiveFamilyMember(null)}
          >
            <div
              className="relative max-w-2xl w-full rounded-3xl border border-white/10 bg-[#0A0F1D] p-6 sm:p-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveFamilyMember(null)}
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/80 text-white border border-white/10 hover:bg-rose-600 transition"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-4">
                <img
                  src={activeFamilyMember.avatar}
                  alt={activeFamilyMember.name}
                  referrerPolicy="no-referrer"
                  className="h-16 w-16 rounded-2xl object-cover border-2 border-[#C5A059]"
                />
                <div>
                  <span className="rounded-full bg-[#C5A059]/20 px-3 py-1 text-xs font-bold text-[#F3E5AB] uppercase tracking-wider border border-[#C5A059]/30">
                    {activeFamilyMember.relation}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white mt-1">
                    {activeFamilyMember.name}
                  </h3>
                </div>
              </div>

              <div className="mt-4 rounded-r-xl border-l-2 border-[#C5A059] bg-gradient-to-r from-[#C5A059]/10 to-transparent p-4 text-xs text-white/80">
                <strong className="text-[#F3E5AB] block mb-1 uppercase tracking-wider">Heartfelt Memory:</strong>
                {activeFamilyMember.shortMemory}
              </div>

              {/* Photo Gallery Grid */}
              <div className="mt-6 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-white/50">
                  Shared Family Photos
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {activeFamilyMember.photos.map((p, i) => (
                    <div key={i} className="h-32 overflow-hidden rounded-2xl border border-white/10">
                      <img
                        src={p}
                        alt="Family Memory"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
