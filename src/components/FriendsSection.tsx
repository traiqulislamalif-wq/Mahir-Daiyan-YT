import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Sparkles, Heart, Camera, X } from 'lucide-react';
import { useData } from '../context/DataContext';
import { Friend } from '../types';

export const FriendsSection: React.FC = () => {
  const { friends } = useData();
  const [selectedFriend, setSelectedFriend] = useState<Friend | null>(null);

  return (
    <section id="friends" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0A0F1D] text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <div className="h-[1px] w-8 bg-[#C5A059]" />
            <span className="text-[#C5A059] uppercase tracking-[0.3em] text-[10px] font-bold">
              Friendships & Companions
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-white">
            Lifelong Companions
          </h2>
          <p className="mt-3 text-sm text-white/60 font-light">
            The extraordinary people who share late-night talks, summits, and road trip laughs.
          </p>
        </div>

        {/* Friends Cards Carousel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {friends.map((friend, idx) => (
            <motion.div
              key={friend.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:border-[#C5A059]/50 hover:shadow-2xl hover:-translate-y-1"
            >
              {/* Photo Header */}
              <div
                className="relative aspect-square w-full overflow-hidden rounded-2xl cursor-pointer"
                onClick={() => setSelectedFriend(friend)}
              >
                <img
                  src={friend.photo}
                  alt={friend.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1D] via-transparent to-transparent opacity-60" />

                <span className="absolute bottom-3 left-3 rounded-full bg-[#C5A059] px-3 py-1 text-[10px] font-bold text-[#0A0F1D] uppercase tracking-wider backdrop-blur-md shadow-md">
                  "{friend.nickname}"
                </span>
              </div>

              {/* Info */}
              <div className="mt-5 space-y-3">
                <h3 className="font-serif text-2xl font-bold text-white">
                  {friend.name}
                </h3>

                <p className="text-xs text-white/70 font-light">
                  <strong className="text-[#C5A059]">How we met:</strong> {friend.howWeMet}
                </p>

                <p className="text-xs text-white/60 font-light line-clamp-2">
                  <strong className="text-[#C5A059]">Favorite memory:</strong> {friend.favoriteMemory}
                </p>

                <button
                  onClick={() => setSelectedFriend(friend)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#C5A059] hover:text-[#C5A059]"
                >
                  <Camera className="h-3.5 w-3.5 text-[#C5A059]" />
                  <span>View Memory Gallery</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Friend Detail Gallery Modal */}
      <AnimatePresence>
        {selectedFriend && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F1D]/90 p-4 backdrop-blur-2xl"
            onClick={() => setSelectedFriend(null)}
          >
            <div
              className="relative max-w-xl w-full rounded-3xl border border-white/10 bg-[#0A0F1D] p-6 sm:p-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedFriend(null)}
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/80 text-white border border-white/10 hover:bg-rose-600 transition"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-4">
                <img
                  src={selectedFriend.photo}
                  alt={selectedFriend.name}
                  referrerPolicy="no-referrer"
                  className="h-16 w-16 rounded-2xl object-cover border-2 border-[#C5A059]"
                />
                <div>
                  <h3 className="font-serif text-2xl font-bold text-white">
                    {selectedFriend.name}
                  </h3>
                  <p className="text-xs text-[#C5A059] font-semibold uppercase tracking-wider">
                    Known as "{selectedFriend.nickname}"
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3 text-xs">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                  <strong className="text-[#C5A059] block mb-0.5 uppercase tracking-wider">Origin Story:</strong>
                  <p className="text-white/80 font-light">{selectedFriend.howWeMet}</p>
                </div>

                <div className="rounded-r-xl border-l-2 border-[#C5A059] bg-gradient-to-r from-[#C5A059]/10 to-transparent p-3.5">
                  <strong className="text-[#F3E5AB] block mb-0.5 uppercase tracking-wider">Best Adventure Memory:</strong>
                  <p className="text-white/80 font-light">{selectedFriend.favoriteMemory}</p>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-white/50">
                  Adventures Together
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {selectedFriend.gallery.map((img, i) => (
                    <div key={i} className="h-32 overflow-hidden rounded-2xl border border-white/10">
                      <img
                        src={img}
                        alt="Friend Memory"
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
