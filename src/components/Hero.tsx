import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  FileText, 
  Send, 
  Sparkles, 
  Smartphone, 
  Layers, 
  Zap, 
  MapPin, 
  Award,
  CheckCircle2,
  Github,
  Linkedin,
  MessageSquare
} from 'lucide-react';
import { profileData } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profileData.roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative pt-28 pb-16 overflow-hidden bg-[#F5F5F7] dark:bg-[#0A0A0C]">
      {/* Background Subtle Accent Gradients */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#007AFF]/10 dark:bg-[#007AFF]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 w-full">
        
        {/* Bento Grid Layout Container */}
        <div className="grid grid-cols-12 gap-5">
          
          {/* Bento Tile 1: Identity & Primary CTA (7 Cols) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="col-span-12 lg:col-span-7 bento-card p-8 sm:p-10 flex flex-col justify-between"
          >
            <div>
              {/* Status Pill Badge */}
              <div className="inline-flex items-center gap-2 bg-[#F5F5F7] dark:bg-white/10 px-3.5 py-1.5 rounded-full mb-6 border border-black/5 dark:border-white/10">
                <span className="w-2 h-2 rounded-full bg-[#34C759] animate-pulse" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#86868B] dark:text-neutral-300">
                  Software Engineer @ Ignite (Ministry of IT)
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-white leading-[1.05]">
                {profileData.name}
              </h1>

              {/* Dynamic Role Subtitle */}
              <div className="h-9 mt-2 flex items-center">
                <span className="text-lg sm:text-2xl font-semibold text-[#007AFF] dark:text-[#2997FF]">
                  {profileData.roles[roleIndex]}
                </span>
              </div>

              {/* Summary Description */}
              <p className="mt-4 text-sm sm:text-base text-[#86868B] dark:text-neutral-400 font-medium leading-relaxed max-w-xl">
                Senior Flutter Developer & Mobile Systems Architect. Building high-performance cross-platform applications, Clean Architecture backends, and ESP32/MQTT IoT telemetry ecosystems.
              </p>
            </div>

            {/* CTA Action Buttons */}
            <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/10 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="bg-[#1D1D1F] dark:bg-white text-white dark:text-black px-6 py-3 rounded-2xl font-bold text-xs hover:opacity-90 transition-all flex items-center gap-2 shadow-md"
              >
                <span>Hire Me</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={onOpenResume}
                className="bg-white dark:bg-neutral-800 border border-[#D2D2D7] dark:border-neutral-700 text-[#1D1D1F] dark:text-white px-5 py-3 rounded-2xl font-bold text-xs hover:bg-[#F5F5F7] dark:hover:bg-neutral-700 transition-all flex items-center gap-2"
              >
                <FileText className="w-3.5 h-3.5 text-[#007AFF]" />
                <span>View Resume</span>
              </button>

              <a
                href="#projects"
                className="bg-[#F5F5F7] dark:bg-white/5 border border-black/5 dark:border-white/10 text-[#1D1D1F] dark:text-neutral-200 px-5 py-3 rounded-2xl font-bold text-xs hover:bg-black/5 transition-all flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Case Studies</span>
              </a>

              <a
                href={profileData.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 px-4 py-3 rounded-2xl font-bold text-xs hover:bg-emerald-500/20 transition-all flex items-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Chat</span>
              </a>
            </div>
          </motion.div>

          {/* Bento Tile 2: Spotlight Image & Badges (5 Cols) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="col-span-12 lg:col-span-5 bento-card p-6 flex flex-col justify-between relative overflow-hidden"
          >
            {/* Spotlight Image Box */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-900 shadow-md">
              <img 
                src={profileData.profileImage} 
                alt={profileData.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="font-bold text-base leading-tight">{profileData.name}</p>
                <p className="text-xs text-neutral-300 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-[#007AFF]" />
                  <span>{profileData.location}</span>
                </p>
              </div>
            </div>

            {/* Quick Micro Badge Cards */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="p-3.5 rounded-2xl bg-[#F5F5F7] dark:bg-white/5 border border-black/5 dark:border-white/10 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-[#1D1D1F] dark:text-white leading-tight">Best Thesis</p>
                  <p className="text-[9px] text-[#86868B] dark:text-neutral-400">IoT & Smart Home</p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F5F5F7] dark:bg-white/5 border border-black/5 dark:border-white/10 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-[#1D1D1F] dark:text-white leading-tight">Ignite SEED</p>
                  <p className="text-[9px] text-emerald-600 dark:text-emerald-400">Verified Engineer</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bento Tile Row 2: Stats Cards (12 Cols) */}
          <div className="col-span-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {profileData.stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + idx * 0.05 }}
                className="bento-card p-6 flex flex-col justify-between hover:scale-[1.02] transition-transform"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#86868B] dark:text-neutral-400">
                    {stat.label}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-[#F5F5F7] dark:bg-white/10 flex items-center justify-center">
                    <Zap className="w-3.5 h-3.5 text-[#007AFF]" />
                  </div>
                </div>
                <div>
                  <h4 className="text-3xl font-extrabold text-[#1D1D1F] dark:text-white tracking-tight">
                    {stat.value}
                  </h4>
                  <p className="text-[11px] text-[#86868B] dark:text-neutral-400 font-medium mt-1">
                    {stat.subtext}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
