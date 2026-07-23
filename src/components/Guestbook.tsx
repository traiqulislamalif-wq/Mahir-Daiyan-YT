import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageSquareQuote, Send, Sparkles, Globe, Heart } from 'lucide-react';
import { useData } from '../context/DataContext';

export const Guestbook: React.FC = () => {
  const { guestbook, addGuestbookEntry } = useData();

  const [name, setName] = useState('');
  const [country, setCountry] = useState('United States');
  const [flag, setFlag] = useState('🇺🇸');
  const [emoji, setEmoji] = useState('✨');
  const [message, setMessage] = useState('');

  const countryFlags = [
    { country: 'United States', flag: '🇺🇸' },
    { country: 'Switzerland', flag: '🇨🇭' },
    { country: 'Japan', flag: '🇯🇵' },
    { country: 'United Kingdom', flag: '🇬🇧' },
    { country: 'Canada', flag: '🇨🇦' },
    { country: 'Germany', flag: '🇩🇪' },
    { country: 'France', flag: '🇫🇷' },
    { country: 'Italy', flag: '🇮🇹' },
    { country: 'Australia', flag: '🇦🇺' },
    { country: 'Brazil', flag: '🇧🇷' },
  ];

  const emojiOptions = ['✨', '🌸', '⛰️', '❤️', '🚀', '☕', '📸', '🌊'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    addGuestbookEntry({
      name,
      country,
      flag,
      message,
      emoji,
    });

    setName('');
    setMessage('');
  };

  return (
    <section id="guestbook" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0A0F1D] text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <div className="h-[1px] w-8 bg-[#C5A059]" />
            <span className="text-[#C5A059] uppercase tracking-[0.3em] text-[10px] font-bold">
              Visitor Guestbook
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-white">
            Leave a Memory Note
          </h2>
          <p className="mt-3 text-sm text-white/60 font-light">
            Say hello, share a memory, or leave a warm greeting for the world.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Column */}
          <div className="lg:col-span-5 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
            <h3 className="font-serif text-2xl font-bold text-white mb-4">
              Sign the Guestbook
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#C5A059] uppercase tracking-wider mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-white/30 focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#C5A059] uppercase tracking-wider mb-1">
                  Your Country
                </label>
                <select
                  value={country}
                  onChange={(e) => {
                    const sel = countryFlags.find((c) => c.country === e.target.value);
                    if (sel) {
                      setCountry(sel.country);
                      setFlag(sel.flag);
                    }
                  }}
                  className="w-full rounded-lg border border-white/10 bg-[#0A0F1D] px-4 py-2.5 text-xs text-white focus:border-[#C5A059] focus:outline-none"
                >
                  {countryFlags.map((c) => (
                    <option key={c.country} value={c.country} className="bg-[#0A0F1D] text-white">
                      {c.flag} {c.country}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#C5A059] uppercase tracking-wider mb-1">
                  Choose Reaction Emoji
                </label>
                <div className="flex gap-2">
                  {emojiOptions.map((em) => (
                    <button
                      key={em}
                      type="button"
                      onClick={() => setEmoji(em)}
                      className={`h-9 w-9 rounded-lg text-base transition ${
                        emoji === em
                          ? 'bg-[#C5A059] text-[#0A0F1D] border-2 border-[#C5A059] scale-110 shadow-md'
                          : 'bg-white/5 border border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {em}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#C5A059] uppercase tracking-wider mb-1">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Share your thoughts or greetings..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-white/30 focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#C5A059] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0A0F1D] shadow-xl transition hover:bg-[#F3E5AB]"
              >
                <Send className="h-4 w-4" />
                <span>Publish Guestbook Note</span>
              </button>
            </form>
          </div>

          {/* Existing Messages Column */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-serif text-xl font-bold text-white mb-4">
              Recent Visitor Notes ({guestbook.length})
            </h3>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 scrollbar-none">
              {guestbook.map((entry) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl shadow-lg"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{entry.flag}</span>
                      <div>
                        <h4 className="font-serif text-base font-bold text-white">
                          {entry.name}
                        </h4>
                        <span className="text-[10px] text-[#C5A059] font-medium uppercase tracking-wider">{entry.country}</span>
                      </div>
                    </div>
                    <span className="text-xl">{entry.emoji}</span>
                  </div>

                  <p className="text-xs text-white/80 leading-relaxed font-light">
                    "{entry.message}"
                  </p>

                  <span className="mt-3 block text-[10px] text-white/40 text-right">
                    {entry.timestamp}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
