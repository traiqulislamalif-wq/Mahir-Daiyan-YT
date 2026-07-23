import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ListCheck, CheckCircle2, Circle, Sparkles, MapPin, Plus } from 'lucide-react';
import { useData } from '../context/DataContext';

export const BucketList: React.FC = () => {
  const { bucketList, toggleBucketListItem } = useData();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Travel', 'Adventure', 'Personal', 'Skill'];

  const filteredItems = activeCategory === 'All'
    ? bucketList
    : bucketList.filter((item) => item.category === activeCategory);

  const completedCount = bucketList.filter((b) => b.completed).length;
  const progressPercent = Math.round((completedCount / bucketList.length) * 100) || 0;

  return (
    <section id="bucketlist" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0A0F1D] text-white">
      <div className="mx-auto max-w-5xl">
        {/* Section Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <div className="h-[1px] w-8 bg-[#C5A059]" />
            <span className="text-[#C5A059] uppercase tracking-[0.3em] text-[10px] font-bold">
              Life Goals & Bucket List
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-white">
            Dreams & Endeavors
          </h2>
          <p className="mt-3 text-sm text-white/60 font-light">
            Destinations to explore, skills to master, and achievements to unlock.
          </p>
        </div>

        {/* Progress Bar Card */}
        <div className="mb-10 overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-2xl">
          <div className="flex items-center justify-between text-xs font-bold mb-3">
            <span className="flex items-center gap-1.5 text-[#C5A059] uppercase tracking-wider">
              <Sparkles className="h-4 w-4" /> Lifetime Completion Progress
            </span>
            <span className="text-[#F3E5AB] font-serif text-lg">
              {completedCount} / {bucketList.length} ({progressPercent}%)
            </span>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-[#0A0F1D] p-0.5 border border-white/10">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 1 }}
              className="h-full rounded-full bg-[#C5A059] shadow-md"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-5 py-2 text-[11px] font-bold uppercase tracking-wider transition-all ${
                activeCategory === cat
                  ? 'bg-[#C5A059] text-[#0A0F1D] shadow-lg shadow-[#C5A059]/20'
                  : 'border border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Checklist Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              onClick={() => toggleBucketListItem(item.id)}
              className={`group cursor-pointer overflow-hidden rounded-2xl border p-5 transition-all duration-300 backdrop-blur-xl ${
                item.completed
                  ? 'border-[#C5A059]/40 bg-[#C5A059]/10 shadow-lg'
                  : 'border-white/10 bg-white/5 hover:border-[#C5A059]/40'
              }`}
            >
              <div className="flex items-start gap-4">
                <button className="mt-1 text-[#C5A059] transition transform group-hover:scale-125">
                  {item.completed ? (
                    <CheckCircle2 className="h-6 w-6 text-[#C5A059]" />
                  ) : (
                    <Circle className="h-6 w-6 text-white/30" />
                  )}
                </button>

                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`font-serif text-lg font-bold transition ${
                        item.completed
                          ? 'line-through text-white/40'
                          : 'text-white'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <span className="rounded-full bg-[#0A0F1D] px-2.5 py-0.5 text-[10px] font-bold text-[#C5A059] border border-white/10 uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>

                  {item.location && (
                    <p className="flex items-center gap-1 text-xs text-[#C5A059] mt-1 font-medium">
                      <MapPin className="h-3 w-3" />
                      {item.location}
                    </p>
                  )}

                  <p className="mt-2 text-xs text-white/70 font-light">
                    {item.notes}
                  </p>

                  {item.completed && item.completedDate && (
                    <p className="mt-2 text-[10px] font-bold text-[#C5A059] uppercase tracking-wider">
                      ✓ Completed in {item.completedDate}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
