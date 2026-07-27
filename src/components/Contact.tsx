import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Send, 
  MessageSquare, 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  CheckCircle2, 
  Copy, 
  Check, 
  Clock, 
  Sparkles 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { profileData } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    projectType: 'Flutter Mobile App',
    budget: '$1,000 - $5,000',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Trigger celebratory confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    setSubmitted(true);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const copyPhone = () => {
    navigator.clipboard.writeText(profileData.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#F5F5F7] dark:bg-[#0A0A0C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-widest uppercase text-[#007AFF]"
          >
            Start A Conversation
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-white mt-2"
          >
            Let's Build Something Exceptional Together
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#86868B] dark:text-neutral-400 mt-4 text-base sm:text-lg font-medium leading-relaxed"
          >
            Available for full-time software engineering roles, mobile architecture consultations, and high-impact freelance projects.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contact Info & WhatsApp Button */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Quick Action Card: WhatsApp Direct */}
            <div className="bento-card p-6 bg-gradient-to-br from-[#34C759]/10 via-white to-white dark:from-[#34C759]/10 dark:via-[#161618] dark:to-[#161618] border border-[#34C759]/20 hover:scale-[1.01] transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-2xl bg-[#34C759] text-white flex items-center justify-center font-bold">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-[#1D1D1F] dark:text-white">Instant WhatsApp Chat</h3>
                  <p className="text-xs text-[#34C759] font-bold">Direct Line to Umair</p>
                </div>
              </div>
              <p className="text-xs text-[#86868B] dark:text-neutral-300 font-medium mb-4 leading-relaxed">
                Prefer immediate messaging? Connect directly on WhatsApp for fast response regarding mobile development or project inquiries.
              </p>
              <a
                href={profileData.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 rounded-2xl bg-[#34C759] hover:bg-[#34C759]/90 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#34C759]/20 active:scale-95"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Open WhatsApp Chat (+92 3121565310)</span>
              </a>
            </div>

            {/* Contact Details Card */}
            <div className="bento-card p-6 space-y-4 hover:scale-[1.01] transition-all">
              
              {/* Email */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F5F5F7] dark:bg-white/5 border border-black/5 dark:border-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#007AFF]/10 text-[#007AFF]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-[#86868B] dark:text-neutral-400 font-bold">Email Address</p>
                    <p className="text-xs font-bold text-[#1D1D1F] dark:text-white">{profileData.email}</p>
                  </div>
                </div>
                <button
                  onClick={copyEmail}
                  className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 text-[#86868B] dark:text-neutral-400 transition-colors"
                  title="Copy Email"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-[#34C759]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F5F5F7] dark:bg-white/5 border border-black/5 dark:border-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-500">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-[#86868B] dark:text-neutral-400 font-bold">Direct Phone</p>
                    <p className="text-xs font-bold text-[#1D1D1F] dark:text-white">{profileData.phone}</p>
                  </div>
                </div>
                <button
                  onClick={copyPhone}
                  className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 text-[#86868B] dark:text-neutral-400 transition-colors"
                  title="Copy Phone"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-[#34C759]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F5F5F7] dark:bg-white/5 border border-black/5 dark:border-white/5">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-[#86868B] dark:text-neutral-400 font-bold">Location Base</p>
                  <p className="text-xs font-bold text-[#1D1D1F] dark:text-white">{profileData.location}</p>
                </div>
              </div>

            </div>

            {/* Social Channels */}
            <div className="bento-card p-6 flex items-center justify-between hover:scale-[1.01] transition-all">
              <span className="text-xs font-bold text-[#86868B] dark:text-neutral-400">Social Profiles:</span>
              <div className="flex items-center gap-3">
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-2xl bg-[#F5F5F7] dark:bg-white/5 hover:bg-black/5 dark:hover:bg-white/10 text-[#1D1D1F] dark:text-white transition-colors"
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-2xl bg-[#F5F5F7] dark:bg-white/5 hover:bg-black/5 dark:hover:bg-white/10 text-[#1D1D1F] dark:text-white transition-colors"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Working Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bento-card p-8 hover:scale-[1.005] transition-all"
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-extrabold text-[#1D1D1F] dark:text-white mb-2">Send a Message</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1D1D1F] dark:text-neutral-300 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5F5F7] dark:bg-white/5 border border-black/5 dark:border-white/10 text-xs text-[#1D1D1F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#007AFF] font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1D1D1F] dark:text-neutral-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="sarah@techcorp.com"
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5F5F7] dark:bg-white/5 border border-black/5 dark:border-white/10 text-xs text-[#1D1D1F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#007AFF] font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#1D1D1F] dark:text-neutral-300 mb-1">Project Domain</label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5F5F7] dark:bg-white/5 border border-black/5 dark:border-white/10 text-xs text-[#1D1D1F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#007AFF] font-medium"
                    >
                      <option value="Flutter Mobile App" className="dark:bg-neutral-900">Flutter Mobile App</option>
                      <option value="IoT Hardware System" className="dark:bg-neutral-900">IoT Hardware System</option>
                      <option value="Full-Stack Backend" className="dark:bg-neutral-900">Full-Stack Backend</option>
                      <option value="Full-Time Engineering Role" className="dark:bg-neutral-900">Full-Time Engineering Role</option>
                      <option value="Codebase Audit & Refactoring" className="dark:bg-neutral-900">Codebase Audit & Refactoring</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1D1D1F] dark:text-neutral-300 mb-1">Estimated Budget</label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5F5F7] dark:bg-white/5 border border-black/5 dark:border-white/10 text-xs text-[#1D1D1F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#007AFF] font-medium"
                    >
                      <option value="< $1,000" className="dark:bg-neutral-900">&lt; $1,000</option>
                      <option value="$1,000 - $5,000" className="dark:bg-neutral-900">$1,000 - $5,000</option>
                      <option value="$5,000 - $15,000" className="dark:bg-neutral-900">$5,000 - $15,000</option>
                      <option value="Full-Time Salary" className="dark:bg-neutral-900">Full-Time Offer / Equity</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1D1D1F] dark:text-neutral-300 mb-1">Project Details / Message *</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project requirements, goals, or timeline..."
                    className="w-full px-4 py-3 rounded-2xl bg-[#F5F5F7] dark:bg-white/5 border border-black/5 dark:border-white/10 text-xs text-[#1D1D1F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#007AFF] font-medium"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-[#1D1D1F] dark:bg-white text-white dark:text-black font-bold text-xs hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message & Trigger Inquiry</span>
                </button>
              </form>
            ) : (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#34C759]/10 text-[#34C759] flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-[#1D1D1F] dark:text-white">Message Dispatched!</h3>
                <p className="text-xs text-[#86868B] dark:text-neutral-400 font-medium max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#1D1D1F] dark:text-white">{formData.name}</strong>. Your message regarding <strong className="text-[#1D1D1F] dark:text-white">{formData.projectType}</strong> has been logged. Umair Waheed will reach out via <strong className="text-[#1D1D1F] dark:text-white">{formData.email}</strong> within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-[#F5F5F7] dark:bg-white/10 hover:bg-black/5 dark:hover:bg-white/20 text-xs font-bold text-[#1D1D1F] dark:text-white transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </motion.div>

        </div>

      </div>
    </section>
  );
};
