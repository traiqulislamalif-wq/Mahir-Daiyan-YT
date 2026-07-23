import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Sparkles, Calendar, ChevronRight, X, Camera } from 'lucide-react';
import { useData } from '../context/DataContext';
import { TimelineEvent } from '../types';

export const MemoryTimeline: React.FC = () => {
  const { timelineEvents } = useData();
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null);

  return (
    <section id="timeline" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0A0F1D] text-white overflow-hidden">
      <div className="mx-auto max-w-5xl">
        {/* Section Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <div className="h-[1px] w-8 bg-[#C5A059]" />
            <span className="text-[#C5A059] uppercase tracking-[0.3em] text-[10px] font-bold">
              Life Milestones & Chapters
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-white">
            Memory Timeline
          </h2>
          <p className="mt-3 text-sm text-white/60 font-light">
            A chronological journey through defining moments, achievements, and discoveries.
          </p>
        </div>

        {/* Vertical Timeline Structure */}
        <div className="relative border-l border-white/10 ml-4 sm:ml-32 space-y-12">
          {timelineEvents.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="relative pl-8 sm:pl-10 group"
            >
              {/* Year Badge on Left for Desktop */}
              <div className="hidden sm:flex absolute -left-32 top-0 w-24 justify-end">
                <span className="rounded-full bg-[#0A0F1D] px-3 py-1 text-xs font-bold text-[#C5A059] border border-white/10 shadow-md">
                  {event.year}
                </span>
              </div>

              {/* Glowing Timeline Marker Node */}
              <div className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-[#C5A059] bg-[#0A0F1D] group-hover:bg-[#C5A059] group-hover:scale-125 transition-all duration-300 shadow-lg shadow-[#C5A059]/20" />

              {/* Event Glass Card */}
              <div
                onClick={() => setSelectedEvent(event)}
                className="cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition duration-300 hover:border-[#C5A059]/50 hover:shadow-2xl hover:-translate-y-1"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="sm:hidden text-xs font-bold text-[#C5A059]">
                        {event.year} •
                      </span>
                      <span className="rounded-full bg-[#C5A059]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#F3E5AB] border border-[#C5A059]/30 uppercase tracking-wider">
                        {event.category}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-bold text-white">
                      {event.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#C5A059] mt-0.5">
                      {event.subtitle}
                    </p>
                  </div>

                  <button className="flex items-center gap-1.5 text-xs font-bold text-[#C5A059] group-hover:translate-x-1 transition uppercase tracking-wider">
                    <span>Read Story</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-white/70 line-clamp-2 font-light">
                  {event.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Event Story Popup Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F1D]/90 p-4 backdrop-blur-2xl"
            onClick={() => setSelectedEvent(null)}
          >
            <div
              className="relative max-w-2xl w-full rounded-3xl border border-white/10 bg-[#0A0F1D] p-6 sm:p-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/80 text-white border border-white/10 hover:bg-rose-600 transition"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2 text-xs font-bold text-[#C5A059] uppercase tracking-widest mb-1">
                <Calendar className="h-4 w-4" /> Year {selectedEvent.year} • {selectedEvent.category}
              </div>

              <h2 className="font-serif text-3xl font-bold text-white">
                {selectedEvent.title}
              </h2>
              <p className="text-xs text-white/50 mt-0.5">{selectedEvent.subtitle}</p>

              {/* Image Preview */}
              <div className="mt-5 h-64 w-full overflow-hidden rounded-2xl border border-white/10">
                <img
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-5 rounded-r-xl border-l-2 border-[#C5A059] bg-gradient-to-r from-[#C5A059]/10 to-transparent p-4 text-xs text-white/80 leading-relaxed font-light">
                <strong className="text-[#F3E5AB] block mb-1 uppercase tracking-wider">Story Chapter:</strong>
                {selectedEvent.description}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
