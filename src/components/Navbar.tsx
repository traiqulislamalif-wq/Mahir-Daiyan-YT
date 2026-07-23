import React, { useState, useEffect } from 'react';
import {
  Sun,
  Moon,
  Camera,
  MapPin,
  Lock,
  Search,
  Sparkles,
  Menu,
  X,
  Compass,
  Heart,
  Users,
  Film,
  ListCheck,
  BookOpen,
  MessageSquareQuote,
  Mail,
  SlidersHorizontal,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { AmbientAudio } from './AmbientAudio';

interface NavbarProps {
  onOpenAdmin: () => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAdmin, onOpenSearch }) => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', icon: Compass },
    { name: 'Gallery', href: '#gallery', icon: Camera },
    { name: 'Travel', href: '#travel', icon: MapPin },
    { name: 'Map', href: '#world-map', icon: Sparkles },
    { name: 'Family', href: '#family', icon: Heart },
    { name: 'Friends', href: '#friends', icon: Users },
    { name: 'Timeline', href: '#timeline', icon: BookOpen },
    { name: 'Videos', href: '#videos', icon: Film },
    { name: 'Bucket List', href: '#bucketlist', icon: ListCheck },
    { name: 'Favorites', href: '#favorites', icon: SlidersHorizontal },
    { name: 'Guestbook', href: '#guestbook', icon: MessageSquareQuote },
    { name: 'Contact', href: '#contact', icon: Mail },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0A0F1D]/90 backdrop-blur-md border-b border-white/10 shadow-2xl py-3'
          : 'bg-gradient-to-b from-[#0A0F1D]/90 to-transparent py-5 border-b border-white/5 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-12">
        {/* Brand Logo */}
        <a href="#" className="group flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#C5A059] to-[#F3E5AB] flex items-center justify-center text-[#0A0F1D] font-bold text-xs shadow-lg transition-transform group-hover:scale-105">
            A
          </div>
          <div className="flex flex-col">
            <span className="text-lg sm:text-xl tracking-[0.2em] font-light uppercase text-[#C5A059] group-hover:text-[#F3E5AB] transition-colors">
              Aurelius
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center space-x-8 text-[11px] uppercase tracking-widest font-medium text-white/60">
          {navLinks.slice(0, 8).map((link, idx) => (
            <a
              key={link.name}
              href={link.href}
              className={`transition-colors hover:text-white ${
                idx === 0 ? 'text-white border-b border-[#C5A059] pb-1' : ''
              }`}
            >
              {link.name}
            </a>
          ))}
          <div className="relative group">
            <button className="text-[11px] uppercase tracking-widest font-medium text-white/60 hover:text-white transition-colors">
              More ▾
            </button>
            <div className="absolute right-0 top-full mt-2 hidden w-48 rounded-2xl border border-white/10 bg-[#0A0F1D]/95 p-2 shadow-2xl backdrop-blur-xl group-hover:block">
              {navLinks.slice(8).map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-[11px] uppercase tracking-widest text-white/70 hover:bg-white/10 hover:text-white transition"
                >
                  <link.icon className="h-3.5 w-3.5 text-[#C5A059]" />
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </nav>

        {/* Right Action Tools */}
        <div className="flex items-center gap-2.5">
          {/* Ambient Soundscape */}
          <AmbientAudio />

          {/* Search Button */}
          <button
            onClick={onOpenSearch}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition hover:bg-white/10 hover:text-white hover:border-[#C5A059]/50"
            title="Search Photos & Memory Stories"
          >
            <Search className="h-4 w-4" />
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#C5A059] transition hover:bg-white/10 hover:border-[#C5A059]/50"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Admin Lock Button */}
          <button
            onClick={onOpenAdmin}
            className="px-5 py-2 border border-white/10 rounded-full text-[10px] uppercase tracking-widest font-bold bg-white/5 hover:bg-white/10 text-white transition-all flex items-center gap-1.5"
            title="Admin Dashboard"
          >
            <Lock className="h-3 w-3 text-[#C5A059]" />
            <span className="hidden sm:inline">Admin</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white xl:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="mt-3 border-b border-slate-800 bg-slate-950/95 px-6 py-4 backdrop-blur-2xl xl:hidden dark:bg-slate-950 light:bg-white light:border-slate-200">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl p-2.5 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-amber-300 dark:text-slate-300 light:text-slate-700 light:hover:bg-slate-100"
              >
                <link.icon className="h-4 w-4 text-amber-400" />
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
