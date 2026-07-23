import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  MapPin,
  Calendar,
  DollarSign,
  Bus,
  Hotel,
  Utensils,
  Lightbulb,
  Heart,
  X,
  ChevronRight,
  Sun,
  Sparkles,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { Trip } from '../types';

export const TravelDiary: React.FC = () => {
  const { trips } = useData();
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

  return (
    <section id="travel" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0A0F1D] text-white">
      {/* Background Glow */}
      <div className="absolute top-1/3 right-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="mx-auto max-w-7xl">
        {/* Section Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <div className="h-[1px] w-8 bg-[#C5A059]" />
            <span className="text-[#C5A059] uppercase tracking-[0.3em] text-[10px] font-bold">
              Travel Expeditions & Logs
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-white">
            The Explorer’s Diary
          </h2>
          <p className="mt-3 text-sm text-white/60 font-light">
            Comprehensive itineraries, budgets, transport options, local culinary highlights, and personal notes.
          </p>
        </div>

        {/* Trips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {trips.map((trip, idx) => (
            <motion.div
              key={trip.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl transition hover:border-[#C5A059]/40 hover:-translate-y-1"
            >
              {/* Cover Image */}
              <div className="relative h-64 w-full overflow-hidden">
                <img
                  src={trip.coverImage}
                  alt={trip.destination}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1D] via-[#0A0F1D]/30 to-transparent" />

                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="rounded-full bg-[#C5A059] px-3 py-1 text-[10px] font-bold text-[#0A0F1D] uppercase tracking-wider shadow-lg">
                    {trip.country}
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold text-white border border-white/20 backdrop-blur-md uppercase tracking-wider">
                    {trip.durationDays} Days
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-serif text-2xl font-bold text-white">
                    {trip.destination}
                  </h3>
                  <p className="flex items-center gap-1.5 text-xs text-white/70 mt-1 font-light">
                    <Calendar className="h-3.5 w-3.5 text-[#C5A059]" />
                    {trip.date} • {trip.weather}
                  </p>
                </div>
              </div>

              {/* Trip Quick Info Content */}
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-2.5">
                    <DollarSign className="h-4 w-4 text-[#C5A059] shrink-0" />
                    <div>
                      <span className="text-[10px] text-white/40 block">Budget</span>
                      <strong className="text-white font-medium">{trip.budget}</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-2.5">
                    <Bus className="h-4 w-4 text-[#C5A059] shrink-0" />
                    <div>
                      <span className="text-[10px] text-white/40 block">Transport</span>
                      <strong className="text-white font-medium truncate block max-w-[120px]">
                        {trip.transportation}
                      </strong>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-white/70 line-clamp-2 font-light">
                  <strong className="text-[#C5A059]">Best Memory:</strong> {trip.bestMemories}
                </p>

                <button
                  onClick={() => setSelectedTrip(trip)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-xs font-bold uppercase tracking-widest text-[#0A0F1D] shadow-lg transition hover:bg-[#F3E5AB]"
                >
                  <span>Open Full Travel Log</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Trip Detailed Popup Modal */}
      <AnimatePresence>
        {selectedTrip && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F1D]/90 p-4 backdrop-blur-2xl"
            onClick={() => setSelectedTrip(null)}
          >
            <div
              className="relative max-h-[90vh] max-w-4xl w-full overflow-y-auto rounded-3xl border border-white/10 bg-[#0A0F1D] p-6 sm:p-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedTrip(null)}
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/80 text-white border border-white/10 hover:bg-rose-600 transition"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2 text-xs font-bold text-[#C5A059] uppercase tracking-widest mb-2">
                <MapPin className="h-4 w-4" />
                {selectedTrip.country}
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                {selectedTrip.destination}
              </h2>
              <p className="text-xs text-white/50 mt-1">
                {selectedTrip.date} • Duration: {selectedTrip.durationDays} Days • Weather: {selectedTrip.weather}
              </p>

              {/* Trip Photo Carousel */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selectedTrip.photos.map((img, i) => (
                  <div key={i} className="h-40 overflow-hidden rounded-2xl border border-white/10">
                    <img
                      src={img}
                      alt={selectedTrip.destination}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Detail Grid Breakdown */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-2 text-[#C5A059] font-bold mb-1">
                    <DollarSign className="h-4 w-4" /> Total Expense Budget
                  </div>
                  <p className="text-white/80 font-medium">{selectedTrip.budget}</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-2 text-[#C5A059] font-bold mb-1">
                    <Bus className="h-4 w-4" /> Primary Transportation
                  </div>
                  <p className="text-white/80 font-medium">{selectedTrip.transportation}</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-2 text-[#C5A059] font-bold mb-1">
                    <Hotel className="h-4 w-4" /> Hotel & Accommodation
                  </div>
                  <p className="text-white/80 font-medium">{selectedTrip.hotel}</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-2 text-[#C5A059] font-bold mb-1">
                    <Utensils className="h-4 w-4" /> Favorite Local Food
                  </div>
                  <p className="text-white/80 font-medium">{selectedTrip.favoriteFood}</p>
                </div>
              </div>

              {/* Best Memories & Tips */}
              <div className="mt-6 space-y-4 text-xs">
                <div className="rounded-r-xl border-l-2 border-[#C5A059] bg-gradient-to-r from-[#C5A059]/10 to-transparent p-4">
                  <h4 className="font-bold text-[#F3E5AB] mb-1 flex items-center gap-1.5 uppercase tracking-wider">
                    <Sparkles className="h-4 w-4 text-[#C5A059]" /> Unforgettable Highlights
                  </h4>
                  <p className="text-white/80 leading-relaxed font-light">{selectedTrip.bestMemories}</p>
                </div>

                <div className="rounded-r-xl border-l-2 border-white/20 bg-white/5 p-4">
                  <h4 className="font-bold text-white mb-1 flex items-center gap-1.5 uppercase tracking-wider">
                    <Lightbulb className="h-4 w-4 text-[#C5A059]" /> Pro Traveler Tips
                  </h4>
                  <p className="text-white/80 leading-relaxed font-light">{selectedTrip.tips}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
