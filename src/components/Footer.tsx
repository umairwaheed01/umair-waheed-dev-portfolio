import React from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Github, Linkedin, Mail, MessageSquare, Heart } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-16 relative overflow-hidden border-t border-black/5 dark:border-white/10 bg-[#F5F5F7] dark:bg-[#0A0A0C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-black/10 dark:border-white/10 items-start">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#1D1D1F] dark:bg-white text-white dark:text-black flex items-center justify-center font-extrabold text-xs">
                UW
              </div>
              <span className="font-extrabold text-base text-[#1D1D1F] dark:text-white">Umair Waheed</span>
            </div>
            <p className="text-xs text-[#86868B] dark:text-neutral-400 max-w-sm leading-relaxed font-medium">
              Software Engineer specializing in Flutter mobile app architecture, Clean Architecture design, REST APIs, and real-time IoT systems. Currently contributing to Ignite Islamabad (Ministry of IT).
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#34C759]/10 text-[#34C759] text-[10px] font-extrabold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34C759] animate-pulse" />
              Available for Freelance & Senior Engineering Roles
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4 text-xs">
            <div>
              <p className="font-extrabold text-[#1D1D1F] dark:text-white mb-3 uppercase tracking-wider text-[10px]">Navigation</p>
              <ul className="space-y-2 text-[#86868B] dark:text-neutral-400 font-semibold">
                <li><a href="#hero" className="hover:text-[#007AFF] dark:hover:text-white transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-[#007AFF] dark:hover:text-white transition-colors">About</a></li>
                <li><a href="#skills" className="hover:text-[#007AFF] dark:hover:text-white transition-colors">Skills</a></li>
                <li><a href="#services" className="hover:text-[#007AFF] dark:hover:text-white transition-colors">Services</a></li>
              </ul>
            </div>
            <div>
              <p className="font-extrabold text-[#1D1D1F] dark:text-white mb-3 uppercase tracking-wider text-[10px]">Portfolio</p>
              <ul className="space-y-2 text-[#86868B] dark:text-neutral-400 font-semibold">
                <li><a href="#experience" className="hover:text-[#007AFF] dark:hover:text-white transition-colors">Experience</a></li>
                <li><a href="#projects" className="hover:text-[#007AFF] dark:hover:text-white transition-colors">Case Studies</a></li>
                <li><a href="#education" className="hover:text-[#007AFF] dark:hover:text-white transition-colors">Education & FYP</a></li>
                <li><a href="#contact" className="hover:text-[#007AFF] dark:hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>

          {/* Social Channels */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-extrabold text-[#1D1D1F] dark:text-white uppercase tracking-wider text-[10px]">Connect Directly</p>
            <div className="flex items-center gap-2">
              <a
                href={profileData.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-white/5 border border-black/5 dark:border-white/5 hover:bg-black/5 dark:hover:bg-white/10 text-[#1D1D1F] dark:text-neutral-300 transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-white/5 border border-black/5 dark:border-white/5 hover:bg-black/5 dark:hover:bg-white/10 text-[#1D1D1F] dark:text-neutral-300 transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profileData.email}`}
                className="p-2.5 rounded-xl bg-white dark:bg-white/5 border border-black/5 dark:border-white/5 hover:bg-black/5 dark:hover:bg-white/10 text-[#1D1D1F] dark:text-neutral-300 transition-colors"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={profileData.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-[#34C759]/10 hover:bg-[#34C759]/20 text-[#34C759] transition-colors"
                title="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Rights & Back To Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#86868B] dark:text-neutral-500 font-medium">
          <p>© {new Date().getFullYear()} Umair Waheed. All rights reserved.</p>

          <button
            onClick={scrollToTop}
            className="p-2.5 px-4 rounded-full bg-white dark:bg-white/5 border border-black/5 dark:border-white/5 hover:bg-black/5 dark:hover:bg-white/10 text-[#1D1D1F] dark:text-neutral-200 transition-colors flex items-center gap-1.5 font-bold"
          >
            <span>Back To Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
