import React from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Briefcase,
  Quote,
  Sparkles,
  Globe,
  Building,
  Camera,
  Calendar,
  Heart,
  Award,
} from 'lucide-react';
import { useData } from '../context/DataContext';

export const AboutMe: React.FC = () => {
  const { profile, stats } = useData();

  const statItems = [
    {
      label: 'Countries Visited',
      value: stats.countriesVisited,
      icon: Globe,
      color: 'from-blue-500 to-cyan-400',
    },
    {
      label: 'Cities Explored',
      value: stats.citiesExplored,
      icon: Building,
      color: 'from-purple-500 to-indigo-400',
    },
    {
      label: 'Photos Captured',
      value: `${(stats.photosCaptured / 1000).toFixed(1)}k+`,
      icon: Camera,
      color: 'from-amber-500 to-orange-400',
    },
    {
      label: 'Years of Memories',
      value: `${stats.yearsOfMemories}+`,
      icon: Calendar,
      color: 'from-pink-500 to-rose-400',
    },
  ];

  return (
    <section id="about" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0A0F1D] text-white overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-0 h-96 w-96 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[140px]" />
      <div className="absolute bottom-10 right-0 h-96 w-96 rounded-full bg-purple-600/10 blur-[140px]" />

      <div className="mx-auto max-w-7xl">
        {/* Section Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <div className="h-[1px] w-8 bg-[#C5A059]" />
            <span className="text-[#C5A059] uppercase tracking-[0.3em] text-[10px] font-bold">
              About The Explorer
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-white">
            Capturing the Essence of Life
          </h2>
          <p className="mt-3 text-sm text-white/60 font-light">
            A look behind the lens, the philosophy, and the wanderlust that drives every frame.
          </p>
        </div>

        {/* Profile Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Large Profile Picture Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative group"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3 backdrop-blur-2xl shadow-2xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
                <img
                  src={profile.profilePicture}
                  alt={profile.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1D] via-transparent to-transparent opacity-80" />
                
                {/* Overlay Name & Location */}
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="inline-block rounded-full bg-[#C5A059]/20 px-3 py-1 text-[10px] font-bold text-[#F3E5AB] border border-[#C5A059]/30 backdrop-blur-md mb-2 uppercase tracking-wider">
                    {profile.title}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white">{profile.name}</h3>
                  <p className="flex items-center gap-1.5 text-xs text-white/70 mt-1 font-light">
                    <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
                    {profile.location}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio and Info Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col justify-center gap-6"
          >
            {/* Occupation & Location Box */}
            <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
              <div className="flex items-center gap-2 text-xs font-medium text-white/80">
                <Briefcase className="h-4 w-4 text-[#C5A059]" />
                <span>{profile.occupation}</span>
              </div>
              <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />
              <div className="flex items-center gap-2 text-xs font-medium text-white/80">
                <MapPin className="h-4 w-4 text-[#C5A059]" />
                <span>{profile.location}</span>
              </div>
            </div>

            {/* Short Biography */}
            <div className="space-y-4 text-white/70 leading-relaxed font-light">
              <p className="text-base">
                {profile.bio}
              </p>
            </div>

            {/* Hobbies Tags */}
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A059] mb-3">
                Passions & Creative Pursuits
              </h4>
              <div className="flex flex-wrap gap-2">
                {profile.hobbies.map((hobby, idx) => (
                  <span
                    key={idx}
                    className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80 transition hover:border-[#C5A059]/50 hover:text-[#F3E5AB]"
                  >
                    ✦ {hobby}
                  </span>
                ))}
              </div>
            </div>

            {/* Favorite Quote Box */}
            <div className="relative rounded-r-xl border-l-2 border-[#C5A059] bg-gradient-to-r from-[#C5A059]/10 to-transparent p-5 backdrop-blur-xl">
              <Quote className="absolute top-4 right-4 h-8 w-8 text-[#C5A059]/20" />
              <p className="font-serif italic text-sm text-white/90 leading-relaxed pr-8">
                "{profile.favoriteQuote}"
              </p>
              <p className="mt-2 text-[10px] font-bold text-[#C5A059] uppercase tracking-[0.2em]">
                — Life Philosophy
              </p>
            </div>
          </motion.div>
        </div>

        {/* Animated Statistics Banner */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
          {statItems.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-xl shadow-xl transition hover:border-[#C5A059]/40 hover:bg-white/10"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-[#C5A059] mb-3 group-hover:scale-110 transition border border-white/10">
                <stat.icon className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#C5A059]">
                {stat.value}
              </h3>
              <p className="mt-1 text-[11px] uppercase tracking-wider font-medium text-white/50">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
