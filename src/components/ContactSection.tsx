import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  Instagram,
  Facebook,
  Github,
  Linkedin,
  MessageCircle,
  Send,
  MapPin,
  Sparkles,
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const socialLinks = [
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com', color: 'hover:text-pink-400 hover:border-pink-500/50' },
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com', color: 'hover:text-blue-400 hover:border-blue-500/50' },
    { name: 'GitHub', icon: Github, href: 'https://github.com', color: 'hover:text-purple-400 hover:border-purple-500/50' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com', color: 'hover:text-sky-400 hover:border-sky-500/50' },
    { name: 'WhatsApp', icon: MessageCircle, href: 'https://whatsapp.com', color: 'hover:text-emerald-400 hover:border-emerald-500/50' },
    { name: 'Email', icon: Mail, href: 'mailto:alex.rivera@example.com', color: 'hover:text-amber-400 hover:border-amber-500/50' },
  ];

  return (
    <section id="contact" className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0A0F1D] text-white overflow-hidden">
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <div className="h-[1px] w-8 bg-[#C5A059]" />
            <span className="text-[#C5A059] uppercase tracking-[0.3em] text-[10px] font-bold">
              Get In Touch
            </span>
            <div className="h-[1px] w-8 bg-[#C5A059]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-white">
            Connect & Collaborate
          </h2>
          <p className="mt-3 text-sm text-white/60 font-light">
            For print acquisitions, exhibition inquiries, or creative travel collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Contact Details & Social Links */}
          <div className="md:col-span-5 space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-2xl shadow-xl">
              <h3 className="font-serif text-2xl font-bold text-white mb-2">
                Alex Rivera
              </h3>
              <p className="flex items-center gap-1.5 text-xs text-[#C5A059] mb-4 font-medium">
                <MapPin className="h-4 w-4" />
                San Francisco, CA & Travelling Worldwide
              </p>
              <p className="text-xs text-white/70 font-light leading-relaxed">
                Always eager to connect with fellow photographers, art collectors, and adventurers.
              </p>
            </div>

            {/* Social Buttons Grid */}
            <div className="grid grid-cols-2 gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 p-3.5 text-xs font-semibold text-white/80 transition duration-300 hover:border-[#C5A059] hover:text-[#C5A059] hover:-translate-y-0.5"
                >
                  <s.icon className="h-4 w-4 text-[#C5A059]" />
                  <span>{s.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-7 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl">
            {submitted ? (
              <div className="py-12 text-center text-white">
                <Sparkles className="mx-auto h-12 w-12 text-[#C5A059] mb-3 animate-bounce" />
                <h3 className="font-serif text-2xl font-bold text-white">Message Sent!</h3>
                <p className="text-xs text-white/60 mt-2 font-light">
                  Thank you for reaching out. I'll get back to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-lg bg-[#C5A059] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0A0F1D] hover:bg-[#F3E5AB]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#C5A059] uppercase tracking-wider mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-white/30 focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#C5A059] uppercase tracking-wider mb-1">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-white/30 focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#C5A059] uppercase tracking-wider mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Print purchase, gallery exhibition, etc."
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-white/30 focus:border-[#C5A059] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#C5A059] uppercase tracking-wider mb-1">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Your message details..."
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-white placeholder-white/30 focus:border-[#C5A059] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#C5A059] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0A0F1D] shadow-xl transition hover:bg-[#F3E5AB]"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Direct Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
