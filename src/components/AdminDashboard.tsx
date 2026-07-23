import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Lock,
  Unlock,
  X,
  Plus,
  Trash2,
  Download,
  Upload,
  RefreshCw,
  Camera,
  Compass,
  Film,
  ListCheck,
  Check,
  Sparkles,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { Category, Photo, Trip, VideoItem, BucketListItem } from '../types';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ isOpen, onClose }) => {
  const {
    photos,
    addPhoto,
    deletePhoto,
    trips,
    addTrip,
    deleteTrip,
    videos,
    addVideo,
    deleteVideo,
    exportDataJSON,
    importDataJSON,
    resetToDefaults,
  } = useData();

  const [passcode, setPasscode] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState(false);
  const [activeTab, setActiveTab] = useState<'photos' | 'trips' | 'videos' | 'backup'>('photos');

  // New Photo Form State
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoCategory, setPhotoCategory] = useState<Category>('Travel');
  const [photoYear, setPhotoYear] = useState<number>(2026);
  const [photoDate, setPhotoDate] = useState('2026-07-22');
  const [photoLocation, setPhotoLocation] = useState('');
  const [photoCamera, setPhotoCamera] = useState('Leica Q3 • 28mm f/1.7');
  const [photoDesc, setPhotoDesc] = useState('');

  // New Trip Form State
  const [tripDest, setTripDest] = useState('');
  const [tripCountry, setTripCountry] = useState('');
  const [tripDate, setTripDate] = useState('Summer 2026');
  const [tripBudget, setTripBudget] = useState('$3,500');
  const [tripCover, setTripCover] = useState('');
  const [tripTransport, setTripTransport] = useState('Express Train & Rental SUV');
  const [tripHotel, setTripHotel] = useState('Boutique Alpine Lodge');
  const [tripFood, setTripFood] = useState('Local Specialty');
  const [tripMemory, setTripMemory] = useState('');
  const [tripTips, setTripTips] = useState('');

  // Backup Import State
  const [importJsonText, setImportJsonText] = useState('');
  const [importSuccess, setImportSuccess] = useState<boolean | null>(null);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === 'admin123' || passcode === 'admin') {
      setIsAuthenticated(true);
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  const handleCreatePhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoTitle || !photoUrl || !photoLocation) return;

    addPhoto({
      title: photoTitle,
      url: photoUrl,
      category: photoCategory,
      year: photoYear,
      date: photoDate,
      location: photoLocation,
      cameraInfo: photoCamera,
      description: photoDesc,
    });

    setPhotoTitle('');
    setPhotoUrl('');
    setPhotoLocation('');
    setPhotoDesc('');
    alert('Photo added successfully!');
  };

  const handleCreateTrip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tripDest || !tripCountry || !tripCover) return;

    addTrip({
      destination: tripDest,
      country: tripCountry,
      countryCode: 'US',
      date: tripDate,
      year: 2026,
      budget: tripBudget,
      transportation: tripTransport,
      hotel: tripHotel,
      favoriteFood: tripFood,
      bestMemories: tripMemory,
      tips: tripTips,
      coverImage: tripCover,
      photos: [tripCover],
      durationDays: 7,
      weather: 'Sunny 22°C',
    });

    setTripDest('');
    setTripCountry('');
    setTripCover('');
    setTripMemory('');
    alert('Trip added successfully!');
  };

  const handleImportJSON = () => {
    if (!importJsonText.trim()) return;
    const ok = importDataJSON(importJsonText);
    setImportSuccess(ok);
    if (ok) {
      setImportJsonText('');
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-4 backdrop-blur-2xl overflow-y-auto"
        onClick={onClose}
      >
        <div
          className="relative max-w-4xl w-full rounded-3xl border border-slate-800 bg-slate-900 p-6 sm:p-8 shadow-2xl dark:border-slate-800 dark:bg-slate-900 max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-950 text-white border border-slate-800 hover:bg-rose-600 transition"
          >
            <X className="h-5 w-5" />
          </button>

          {!isAuthenticated ? (
            /* Login Form */
            <div className="py-12 text-center max-w-md mx-auto">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 p-[1px] mb-4">
                <div className="flex h-full w-full items-center justify-center rounded-[15px] bg-slate-950 text-amber-400">
                  <Lock className="h-6 w-6" />
                </div>
              </div>

              <h3 className="font-serif text-3xl font-bold text-white">
                Admin Authentication
              </h3>
              <p className="text-xs text-slate-400 mt-1 mb-6">
                Enter default passcode <code className="text-amber-400 font-mono">admin123</code> to access content management.
              </p>

              <form onSubmit={handleLogin} className="space-y-4">
                <input
                  type="password"
                  placeholder="Enter Passcode..."
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-center text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                />

                {authError && (
                  <p className="text-xs font-semibold text-rose-400">
                    Incorrect passcode! Try "admin123".
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 py-3 text-xs font-bold text-white shadow-lg transition hover:brightness-110"
                >
                  Unlock Admin Dashboard
                </button>
              </form>
            </div>
          ) : (
            /* Main Admin Panel */
            <div>
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <Unlock className="h-5 w-5 text-emerald-400" />
                  <h3 className="font-serif text-2xl font-bold text-white">
                    Admin Content Manager
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsAuthenticated(false)}
                    className="rounded-full bg-slate-950 px-3 py-1 text-xs text-slate-400 hover:text-white"
                  >
                    Lock Panel
                  </button>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-6 overflow-x-auto">
                <button
                  onClick={() => setActiveTab('photos')}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                    activeTab === 'photos'
                      ? 'bg-amber-400 text-slate-950'
                      : 'border border-slate-800 bg-slate-950 text-slate-400'
                  }`}
                >
                  <Camera className="h-3.5 w-3.5" /> Photos ({photos.length})
                </button>

                <button
                  onClick={() => setActiveTab('trips')}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                    activeTab === 'trips'
                      ? 'bg-blue-600 text-white'
                      : 'border border-slate-800 bg-slate-950 text-slate-400'
                  }`}
                >
                  <Compass className="h-3.5 w-3.5" /> Trips ({trips.length})
                </button>

                <button
                  onClick={() => setActiveTab('backup')}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                    activeTab === 'backup'
                      ? 'bg-purple-600 text-white'
                      : 'border border-slate-800 bg-slate-950 text-slate-400'
                  }`}
                >
                  <Download className="h-3.5 w-3.5" /> Backup & Restore
                </button>
              </div>

              {/* Photos Tab */}
              {activeTab === 'photos' && (
                <div className="space-y-8">
                  {/* Add Photo Form */}
                  <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5">
                    <h4 className="font-serif text-lg font-bold text-white mb-3 flex items-center gap-2">
                      <Plus className="h-4 w-4 text-amber-400" /> Upload / Add New Photograph
                    </h4>

                    <form onSubmit={handleCreatePhoto} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="block text-slate-400 mb-1">Title</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Alpine Dawn in Banff"
                          value={photoTitle}
                          onChange={(e) => setPhotoTitle(e.target.value)}
                          className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 mb-1">Image URL</label>
                        <input
                          type="url"
                          required
                          placeholder="https://images.unsplash.com/..."
                          value={photoUrl}
                          onChange={(e) => setPhotoUrl(e.target.value)}
                          className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 mb-1">Category</label>
                        <select
                          value={photoCategory}
                          onChange={(e) => setPhotoCategory(e.target.value as Category)}
                          className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-white focus:outline-none"
                        >
                          {['Travel', 'Family', 'Friends', 'Nature', 'Food', 'Events', 'Childhood', 'Favorites'].map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-slate-400 mb-1">Location</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Banff, Canada"
                          value={photoLocation}
                          onChange={(e) => setPhotoLocation(e.target.value)}
                          className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 mb-1">Camera EXIF Info</label>
                        <input
                          type="text"
                          placeholder="Leica M11 • 35mm f/1.4"
                          value={photoCamera}
                          onChange={(e) => setPhotoCamera(e.target.value)}
                          className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 mb-1">Short Description</label>
                        <input
                          type="text"
                          placeholder="Crisp morning air..."
                          value={photoDesc}
                          onChange={(e) => setPhotoDesc(e.target.value)}
                          className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-white focus:outline-none"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <button
                          type="submit"
                          className="w-full rounded-xl bg-amber-400 py-2.5 text-xs font-bold text-slate-950 shadow hover:bg-amber-300"
                        >
                          Add Photo to Album
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Existing Photo List */}
                  <div>
                    <h4 className="font-bold text-slate-300 text-xs mb-3">
                      Manage Existing Photos
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
                      {photos.map((p) => (
                        <div
                          key={p.id}
                          className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-950 p-2.5 text-xs"
                        >
                          <img
                            src={p.url}
                            alt={p.title}
                            referrerPolicy="no-referrer"
                            className="h-10 w-10 rounded-xl object-cover"
                          />
                          <div className="flex-1 truncate">
                            <strong className="text-white block truncate">{p.title}</strong>
                            <span className="text-slate-500 text-[10px]">{p.category} • {p.location}</span>
                          </div>
                          <button
                            onClick={() => deletePhoto(p.id)}
                            className="text-rose-400 hover:text-rose-300 p-1"
                            title="Delete Photo"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Trips Tab */}
              {activeTab === 'trips' && (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5">
                    <h4 className="font-serif text-lg font-bold text-white mb-3">
                      Add New Travel Expedition
                    </h4>

                    <form onSubmit={handleCreateTrip} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <label className="block text-slate-400 mb-1">Destination Title</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Peruvian Andes Trek"
                          value={tripDest}
                          onChange={(e) => setTripDest(e.target.value)}
                          className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 mb-1">Country</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Peru"
                          value={tripCountry}
                          onChange={(e) => setTripCountry(e.target.value)}
                          className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 mb-1">Cover Image URL</label>
                        <input
                          type="url"
                          required
                          placeholder="https://..."
                          value={tripCover}
                          onChange={(e) => setTripCover(e.target.value)}
                          className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 mb-1">Best Memories Note</label>
                        <input
                          type="text"
                          placeholder="Climbing Machu Picchu..."
                          value={tripMemory}
                          onChange={(e) => setTripMemory(e.target.value)}
                          className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-white focus:outline-none"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <button
                          type="submit"
                          className="w-full rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white hover:bg-blue-500"
                        >
                          Save New Expedition
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Backup & Restore Tab */}
              {activeTab === 'backup' && (
                <div className="space-y-6 text-xs">
                  <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5">
                    <h4 className="font-serif text-lg font-bold text-white mb-2">
                      Export Data Backup
                    </h4>
                    <p className="text-slate-400 mb-4">
                      Download a full JSON backup file containing all your custom photos, travel diaries, family entries, bucket lists, and guestbook entries.
                    </p>
                    <button
                      onClick={exportDataJSON}
                      className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 font-bold text-white shadow"
                    >
                      <Download className="h-4 w-4" /> Export Backup JSON File
                    </button>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5">
                    <h4 className="font-serif text-lg font-bold text-white mb-2">
                      Restore Backup from JSON
                    </h4>
                    <p className="text-slate-400 mb-3">
                      Paste a previously exported backup JSON string below to restore content.
                    </p>
                    <textarea
                      rows={4}
                      placeholder="Paste JSON string here..."
                      value={importJsonText}
                      onChange={(e) => setImportJsonText(e.target.value)}
                      className="w-full rounded-xl border border-slate-800 bg-slate-900 p-3 text-white font-mono text-[11px] focus:outline-none"
                    />

                    {importSuccess === true && (
                      <p className="mt-2 font-bold text-emerald-400">
                        ✓ Data imported successfully!
                      </p>
                    )}
                    {importSuccess === false && (
                      <p className="mt-2 font-bold text-rose-400">
                        ✕ Invalid JSON format. Restoration failed.
                      </p>
                    )}

                    <button
                      onClick={handleImportJSON}
                      className="mt-3 flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-2.5 font-bold text-white shadow hover:bg-purple-500"
                    >
                      <Upload className="h-4 w-4" /> Import and Apply Backup
                    </button>
                  </div>

                  <div className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-5">
                    <h4 className="font-serif text-lg font-bold text-rose-300 mb-1">
                      Reset Data to Factory Initial Settings
                    </h4>
                    <p className="text-slate-400 mb-3">
                      Wipe local changes and restore pre-configured initial photos and stories.
                    </p>
                    <button
                      onClick={() => {
                        if (confirm('Are you sure you want to reset all data back to original defaults?')) {
                          resetToDefaults();
                          alert('Data reset to defaults!');
                        }
                      }}
                      className="flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 font-bold text-white shadow hover:bg-rose-500"
                    >
                      <RefreshCw className="h-4 w-4" /> Reset to Initial State
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
