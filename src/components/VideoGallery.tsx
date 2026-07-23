import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Film, Play, MapPin, Clock, X, Sparkles } from 'lucide-react';
import { useData } from '../context/DataContext';
import { VideoItem } from '../types';

export const VideoGallery: React.FC = () => {
  const { videos } = useData();
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  return (
    <section id="videos" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0A0F1D] text-white">
      {/* Background Soft Glow */}
      <div className="absolute top-1/3 left-1/4 h-96 w-96 rounded-full bg-[#C5A059]/10 blur-[150px]" />

      <div className="mx-auto max-w-7xl">
        {/* Section Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <div className="h-[1px] w-8 bg-[#C5A059]" />
            <span className="text-[#C5A059] uppercase tracking-[0.3em] text-[10px] font-bold">
              Cinematic Motion Reels
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-white">
            Video & Time-Lapse Showcase
          </h2>
          <p className="mt-3 text-sm text-white/60 font-light">
            High-definition 4K footage, aerial drone shots, and live ambient field recordings.
          </p>
        </div>

        {/* Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {videos.map((vid, idx) => (
            <motion.div
              key={vid.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl transition hover:border-[#C5A059]/50 hover:shadow-2xl hover:-translate-y-1"
            >
              {/* Video Thumbnail */}
              <div
                className="relative aspect-video w-full overflow-hidden rounded-2xl cursor-pointer"
                onClick={() => setActiveVideo(vid)}
              >
                <img
                  src={vid.thumbnail}
                  alt={vid.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#0A0F1D]/40 transition-opacity group-hover:bg-[#0A0F1D]/20" />

                {/* Duration Badge */}
                <span className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-[#0A0F1D]/80 px-2.5 py-1 text-[10px] font-bold text-[#C5A059] border border-white/10">
                  <Clock className="h-3 w-3" />
                  {vid.duration}
                </span>

                {/* Big Animated Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C5A059] text-[#0A0F1D] shadow-2xl transition duration-300 group-hover:scale-110 group-hover:bg-[#F3E5AB]">
                    <Play className="h-6 w-6 fill-[#0A0F1D] ml-1" />
                  </div>
                </div>
              </div>

              {/* Info Content */}
              <div className="mt-4 space-y-2 p-2">
                <h3 className="font-serif text-lg font-bold text-white">
                  {vid.title}
                </h3>
                <p className="flex items-center gap-1 text-xs text-[#C5A059]">
                  <MapPin className="h-3.5 w-3.5" />
                  {vid.location}
                </p>
                <p className="text-xs text-white/70 line-clamp-2 font-light">
                  {vid.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Video Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F1D]/95 p-4 backdrop-blur-2xl"
            onClick={() => setActiveVideo(null)}
          >
            <div
              className="relative max-w-4xl w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0A0F1D] p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/80 text-white border border-white/10 hover:bg-rose-600 transition"
              >
                <X className="h-5 w-5" />
              </button>

              <h3 className="font-serif text-2xl font-bold text-white pr-10">
                {activeVideo.title}
              </h3>
              <p className="text-xs text-[#C5A059] mt-0.5">{activeVideo.location} • {activeVideo.duration}</p>

              {/* Video Player Screen */}
              <div className="mt-4 aspect-video w-full overflow-hidden rounded-2xl bg-black border border-white/10">
                <video
                  src={activeVideo.videoUrl}
                  controls
                  autoPlay
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-white/80 font-light">
                <p className="font-semibold text-white mb-1">{activeVideo.description}</p>
                {activeVideo.caption && (
                  <p className="text-white/50 italic">Technical Note: {activeVideo.caption}</p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
