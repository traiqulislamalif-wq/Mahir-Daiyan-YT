import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Camera, MapPin, Calendar, Heart, ArrowRight } from 'lucide-react';
import { useData } from '../context/DataContext';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const { photos, trips, timelineEvents } = useData();
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const matchedPhotos = photos.filter(
    (p) =>
      query.trim() !== '' &&
      (p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.location.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()))
  );

  const matchedTrips = trips.filter(
    (t) =>
      query.trim() !== '' &&
      (t.destination.toLowerCase().includes(query.toLowerCase()) ||
        t.country.toLowerCase().includes(query.toLowerCase()) ||
        t.bestMemories.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/90 pt-20 px-4 backdrop-blur-2xl"
        onClick={onClose}
      >
        <div
          className="relative max-w-2xl w-full rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Bar */}
          <div className="relative flex items-center gap-3 border-b border-slate-800 pb-4">
            <Search className="h-5 w-5 text-amber-400" />
            <input
              type="text"
              autoFocus
              placeholder="Search photos, trips, locations, EXIF gear..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
            />
            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Results List */}
          <div className="mt-4 max-h-[60vh] overflow-y-auto space-y-4 pr-1">
            {query.trim() === '' ? (
              <p className="text-center text-xs text-slate-500 py-8">
                Type keywords like "Kyoto", "Patagonia", "Leica", or "Family"
              </p>
            ) : matchedPhotos.length === 0 && matchedTrips.length === 0 ? (
              <p className="text-center text-xs text-slate-500 py-8">
                No matching results found for "{query}".
              </p>
            ) : (
              <>
                {matchedPhotos.length > 0 && (
                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-amber-400 mb-2">
                      Matching Photos ({matchedPhotos.length})
                    </h4>
                    <div className="space-y-2">
                      {matchedPhotos.map((photo) => (
                        <a
                          key={photo.id}
                          href="#gallery"
                          onClick={onClose}
                          className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950 p-2.5 transition hover:border-amber-400/50"
                        >
                          <img
                            src={photo.url}
                            alt={photo.title}
                            referrerPolicy="no-referrer"
                            className="h-12 w-12 rounded-xl object-cover"
                          />
                          <div className="flex-1 min-w-0">
                            <h5 className="font-serif text-sm font-bold text-white truncate">
                              {photo.title}
                            </h5>
                            <p className="text-[11px] text-slate-400 truncate">
                              {photo.location} • {photo.date}
                            </p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-slate-500 mr-2" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {matchedTrips.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-blue-400 mb-2">
                      Matching Travel Trips ({matchedTrips.length})
                    </h4>
                    <div className="space-y-2">
                      {matchedTrips.map((trip) => (
                        <a
                          key={trip.id}
                          href="#travel"
                          onClick={onClose}
                          className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950 p-2.5 transition hover:border-blue-400/50"
                        >
                          <img
                            src={trip.coverImage}
                            alt={trip.destination}
                            referrerPolicy="no-referrer"
                            className="h-12 w-12 rounded-xl object-cover"
                          />
                          <div className="flex-1 min-w-0">
                            <h5 className="font-serif text-sm font-bold text-white truncate">
                              {trip.destination}
                            </h5>
                            <p className="text-[11px] text-slate-400 truncate">
                              {trip.country} • {trip.date}
                            </p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-slate-500 mr-2" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
