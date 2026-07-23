import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { DataProvider } from './context/DataContext';
import { MouseGlow } from './components/MouseGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutMe } from './components/AboutMe';
import { PhotoGallery } from './components/PhotoGallery';
import { TravelDiary } from './components/TravelDiary';
import { WorldMap } from './components/WorldMap';
import { FamilyAlbum } from './components/FamilyAlbum';
import { FriendsSection } from './components/FriendsSection';
import { MemoryTimeline } from './components/MemoryTimeline';
import { VideoGallery } from './components/VideoGallery';
import { BucketList } from './components/BucketList';
import { FavoritesSection } from './components/FavoritesSection';
import { Guestbook } from './components/Guestbook';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { AdminDashboard } from './components/AdminDashboard';

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <ThemeProvider>
      <DataProvider>
        <div className="relative min-h-screen bg-[#0A0F1D] text-white font-sans selection:bg-[#C5A059] selection:text-[#0A0F1D] transition-colors duration-500 overflow-hidden">
          {/* Background Aurora Effects from Elegant Dark theme */}
          <div className="pointer-events-none fixed top-[-100px] left-[-100px] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] z-0" />
          <div className="pointer-events-none fixed bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] z-0" />
          <div className="pointer-events-none fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] rotate-12 z-0" />
          {/* Radial Mouse Glow Tracker */}
          <MouseGlow />

          {/* Glass Top Navbar */}
          <Navbar
            onOpenAdmin={() => setIsAdminOpen(true)}
            onOpenSearch={() => setIsSearchOpen(true)}
          />

          {/* Main Sections */}
          <main>
            <Hero />
            <AboutMe />
            <PhotoGallery />
            <TravelDiary />
            <WorldMap />
            <FamilyAlbum />
            <FriendsSection />
            <MemoryTimeline />
            <VideoGallery />
            <BucketList />
            <FavoritesSection />
            <Guestbook />
            <ContactSection />
          </main>

          {/* Footer */}
          <Footer />

          {/* Search Modal */}
          <SearchModal
            isOpen={isSearchOpen}
            onClose={() => setIsSearchOpen(false)}
          />

          {/* Admin Dashboard Drawer */}
          <AdminDashboard
            isOpen={isAdminOpen}
            onClose={() => setIsAdminOpen(false)}
          />
        </div>
      </DataProvider>
    </ThemeProvider>
  );
}
