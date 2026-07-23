import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Camera,
  Heart,
  Share2,
  Download,
  Search,
  Filter,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Info,
  MapPin,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { Category, Photo } from '../types';

export const PhotoGallery: React.FC = () => {
  const { photos, likePhoto } = useData();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Lightbox State
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const [slideshowPlaying, setSlideshowPlaying] = useState(false);
  const [showMetadata, setShowMetadata] = useState(true);

  const categories: string[] = [
    'All',
    'Travel',
    'Family',
    'Friends',
    'Nature',
    'Food',
    'Events',
    'Childhood',
    'Favorites',
  ];

  const availableYears = useMemo(() => {
    const years = Array.from(new Set(photos.map((p) => Number(p.year)))).sort((a: number, b: number) => b - a);
    return ['All', ...years.map(String)];
  }, [photos]);

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) => {
      const matchesCategory =
        selectedCategory === 'All'
          ? true
          : selectedCategory === 'Favorites'
          ? photo.isFavorite
          : photo.category === selectedCategory;

      const matchesYear =
        selectedYear === 'All' ? true : photo.year === Number(selectedYear);

      const matchesSearch =
        searchQuery.trim() === '' ||
        photo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        photo.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        photo.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesYear && matchesSearch;
    });
  }, [photos, selectedCategory, selectedYear, searchQuery]);

  // Slideshow Timer
  React.useEffect(() => {
    let timer: NodeJS.Timeout;
    if (slideshowPlaying && activeLightboxIndex !== null && filteredPhotos.length > 0) {
      timer = setInterval(() => {
        setActiveLightboxIndex((prev) =>
          prev !== null ? (prev + 1) % filteredPhotos.length : 0
        );
      }, 3500);
    }
    return () => clearInterval(timer);
  }, [slideshowPlaying, activeLightboxIndex, filteredPhotos.length]);

  const handleShare = (photo: Photo) => {
    if (navigator.share) {
      navigator.share({
        title: photo.title,
        text: `${photo.title} - ${photo.location}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Photo link copied to clipboard!');
    }
  };

  const handleDownload = (photo: Photo) => {
    const link = document.createElement('a');
    link.href = photo.url;
    link.download = `${photo.title.toLowerCase().replace(/\s+/g, '_')}.jpg`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="gallery" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0A0F1D] text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <div className="h-[1px] w-8 bg-[#C5A059]" />
            <span className="text-[#C5A059] uppercase tracking-[0.3em] text-[10px] font-bold">
              Masonry Fine Art Gallery
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-white">
            Captured Moments
          </h2>
          <p className="mt-3 text-sm text-white/60 font-light">
            A curated collection of travels, emotions, natural wonders, and family memories.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="mb-10 space-y-4">
          {/* Top Bar: Search & Year Select */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                placeholder="Search location, title, camera..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-black/40 pl-10 pr-4 py-2 text-xs text-white placeholder-white/40 focus:border-[#C5A059] focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-white/40 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Filter Stats & Year Dropdown */}
            <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
              <span className="text-xs text-white/60">
                Showing <strong className="text-[#C5A059]">{filteredPhotos.length}</strong> photos
              </span>

              <div className="flex items-center gap-2">
                <Filter className="h-3.5 w-3.5 text-white/40" />
                <label className="text-xs font-semibold text-white/60">Year:</label>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="rounded-xl border border-white/10 bg-[#0A0F1D] px-3 py-1.5 text-xs text-white focus:border-[#C5A059] focus:outline-none"
                >
                  {availableYears.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr === 'All' ? 'All Years' : yr}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap rounded-full px-5 py-2 text-[11px] font-bold uppercase tracking-wider transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#C5A059] text-[#0A0F1D] shadow-lg shadow-[#C5A059]/20'
                    : 'border border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat === 'Favorites' ? '★ Favorites' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Photo Grid */}
        {filteredPhotos.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/10 p-16 text-center text-white/60">
            <Camera className="mx-auto h-12 w-12 text-white/30 mb-3" />
            <h3 className="font-serif text-lg font-bold text-white">No photos found</h3>
            <p className="text-xs mt-1 text-white/40">Try adjusting your search query or filter settings.</p>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {filteredPhotos.map((photo, index) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 break-inside-avoid backdrop-blur-md transition-all duration-300 hover:border-[#C5A059]/50 hover:shadow-2xl hover:-translate-y-1 cursor-pointer"
              >
                {/* Photo Image */}
                <div
                  className="relative overflow-hidden"
                  onClick={() => setActiveLightboxIndex(index)}
                >
                  <img
                    src={photo.url}
                    alt={photo.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1D] via-[#0A0F1D]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Top Category Badge */}
                  <div className="absolute top-3 left-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="rounded-full bg-[#0A0F1D]/80 px-2.5 py-1 text-[10px] font-bold text-[#F3E5AB] border border-white/10 backdrop-blur-md">
                      {photo.category}
                    </span>
                  </div>

                  {/* Hover Overlay Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <h3 className="font-serif text-base font-bold text-white drop-shadow">
                      {photo.title}
                    </h3>
                    <p className="flex items-center gap-1 text-[11px] text-white/70 mt-0.5">
                      <MapPin className="h-3 w-3 text-[#C5A059]" />
                      {photo.location}
                    </p>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="flex items-center justify-between p-3 border-t border-white/10 bg-black/20">
                  <span className="text-[10px] font-medium text-white/50">
                    {photo.date}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        likePhoto(photo.id);
                      }}
                      className="flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-rose-400 transition hover:bg-rose-500/20"
                    >
                      <Heart className="h-3 w-3 fill-rose-500 text-rose-500" />
                      <span>{photo.likes}</span>
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleShare(photo);
                      }}
                      className="rounded-full bg-white/5 p-1.5 text-white/60 hover:text-[#C5A059]"
                      title="Share"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxIndex !== null && filteredPhotos[activeLightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F1D]/95 p-4 backdrop-blur-2xl"
            onClick={() => {
              setActiveLightboxIndex(null);
              setSlideshowPlaying(false);
            }}
          >
            {/* Modal Box */}
            <div
              className="relative flex max-h-[92vh] max-w-6xl w-full flex-col lg:flex-row overflow-hidden rounded-3xl border border-white/10 bg-[#0A0F1D] shadow-2xl backdrop-blur-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  setActiveLightboxIndex(null);
                  setSlideshowPlaying(false);
                }}
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/80 text-white border border-white/20 hover:bg-rose-600 transition"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Main Image View Container */}
              <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden min-h-[350px] lg:min-h-[550px]">
                <img
                  src={filteredPhotos[activeLightboxIndex].url}
                  alt={filteredPhotos[activeLightboxIndex].title}
                  referrerPolicy="no-referrer"
                  className="max-h-[80vh] w-auto max-w-full object-contain"
                />

                {/* Left / Right Nav Arrows */}
                <button
                  onClick={() =>
                    setActiveLightboxIndex(
                      (prev) => (prev! - 1 + filteredPhotos.length) % filteredPhotos.length
                    )
                  }
                  className="absolute left-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white border border-white/10 hover:bg-[#C5A059] hover:text-[#0A0F1D] transition"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>

                <button
                  onClick={() =>
                    setActiveLightboxIndex(
                      (prev) => (prev! + 1) % filteredPhotos.length
                    )
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white border border-white/10 hover:bg-[#C5A059] hover:text-[#0A0F1D] transition"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>

                {/* Bottom Overlay Controls */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-[#0A0F1D]/80 px-4 py-2 border border-white/10 backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSlideshowPlaying(!slideshowPlaying)}
                      className="flex items-center gap-1.5 rounded-xl bg-[#C5A059] px-3 py-1 text-xs font-bold text-[#0A0F1D] transition hover:bg-[#F3E5AB]"
                    >
                      {slideshowPlaying ? (
                        <>
                          <Pause className="h-3.5 w-3.5" /> Pause
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" /> Slideshow
                        </>
                      )}
                    </button>
                    <span className="text-xs text-white/60">
                      {activeLightboxIndex + 1} / {filteredPhotos.length}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => likePhoto(filteredPhotos[activeLightboxIndex].id)}
                      className="flex items-center gap-1 text-xs font-semibold text-rose-400 hover:text-rose-300"
                    >
                      <Heart className="h-4 w-4 fill-rose-500" />
                      <span>{filteredPhotos[activeLightboxIndex].likes}</span>
                    </button>

                    <button
                      onClick={() => handleDownload(filteredPhotos[activeLightboxIndex])}
                      className="flex items-center gap-1 text-xs text-white/70 hover:text-[#C5A059]"
                      title="Download Photo"
                    >
                      <Download className="h-4 w-4" />
                    </button>

                    <button
                      onClick={() => handleShare(filteredPhotos[activeLightboxIndex])}
                      className="flex items-center gap-1 text-xs text-white/70 hover:text-[#C5A059]"
                      title="Share Photo"
                    >
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Sidebar Metadata Box */}
              <div className="w-full lg:w-96 p-6 border-t lg:border-t-0 lg:border-l border-white/10 bg-[#0A0F1D] overflow-y-auto flex flex-col justify-between">
                <div>
                  <span className="inline-block rounded-full bg-[#C5A059]/20 px-3 py-1 text-[10px] font-bold text-[#F3E5AB] border border-[#C5A059]/30 uppercase tracking-wider mb-2">
                    {filteredPhotos[activeLightboxIndex].category}
                  </span>

                  <h3 className="font-serif text-2xl font-bold text-white">
                    {filteredPhotos[activeLightboxIndex].title}
                  </h3>

                  <div className="mt-2 flex flex-col gap-1.5 text-xs text-white/60">
                    <p className="flex items-center gap-1.5 text-white/80">
                      <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
                      {filteredPhotos[activeLightboxIndex].location}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#C5A059]" />
                      {filteredPhotos[activeLightboxIndex].date}
                    </p>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-white/70 border-t border-white/10 pt-4 font-light">
                    {filteredPhotos[activeLightboxIndex].description}
                  </p>

                  {/* Camera EXIF Details */}
                  {filteredPhotos[activeLightboxIndex].cameraInfo && (
                    <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#C5A059] mb-2">
                        <Info className="h-4 w-4" />
                        <span>Camera & EXIF Data</span>
                      </div>
                      <p className="font-mono text-[11px] text-white/80">
                        {filteredPhotos[activeLightboxIndex].cameraInfo}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 text-center">
                  <p className="text-[10px] text-white/40">
                    Captured with passion by Alex Rivera
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
