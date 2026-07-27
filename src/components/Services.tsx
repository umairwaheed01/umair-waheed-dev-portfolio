import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Smartphone, 
  Layout, 
  Flame, 
  Globe, 
  Zap, 
  Palette, 
  Activity, 
  UploadCloud, 
  ArrowUpRight, 
  CheckCircle2, 
  X, 
  Send,
  MessageSquare
} from 'lucide-react';
import { servicesData } from '../data/portfolioData';
import { Service } from '../types';

export const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({ name: '', email: '', notes: '' });

  const getIcon = (iconName: string) => {
    switch(iconName) {
      case 'Smartphone': return Smartphone;
      case 'Layout': return Layout;
      case 'Flame': return Flame;
      case 'Globe': return Globe;
      case 'Zap': return Zap;
      case 'Palette': return Palette;
      case 'Activity': return Activity;
      case 'UploadCloud': return UploadCloud;
      default: return Smartphone;
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySubmitted(true);
    setTimeout(() => {
      setInquirySubmitted(false);
      setSelectedService(null);
      setInquiryForm({ name: '', email: '', notes: '' });
    }, 2500);
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-[#F5F5F7] dark:bg-[#0A0A0C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-widest uppercase text-[#007AFF]"
          >
            Engineering Solutions
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-white mt-2"
          >
            Services & Technical Capabilities
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#86868B] dark:text-neutral-400 mt-4 text-base sm:text-lg font-medium leading-relaxed"
          >
            From concept architecture to app store publishing, I deliver end-to-end mobile and IoT systems tailored for performance and scale.
          </motion.p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {servicesData.map((service, idx) => {
            const IconComponent = getIcon(service.icon);
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                key={service.id}
                className="bento-card p-6 flex flex-col justify-between relative hover:scale-[1.02] transition-all"
              >
                {service.popular && (
                  <span className="absolute top-4 right-4 text-[9px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#007AFF]/10 text-[#007AFF] border border-[#007AFF]/20">
                    High Demand
                  </span>
                )}

                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#F5F5F7] dark:bg-white/10 text-[#1D1D1F] dark:text-white flex items-center justify-center mb-5 group-hover:bg-[#007AFF] group-hover:text-white transition-all shadow-sm">
                    <IconComponent className="w-6 h-6 text-[#007AFF]" />
                  </div>

                  <h3 className="text-lg font-extrabold text-[#1D1D1F] dark:text-white">
                    {service.title}
                  </h3>

                  <p className="text-xs text-[#86868B] dark:text-neutral-400 font-medium mt-2 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {service.deliverables.map((item, i) => (
                      <li key={i} className="text-[11px] text-[#86868B] dark:text-neutral-400 font-medium flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#34C759] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/5">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="w-full py-2.5 rounded-xl bg-[#F5F5F7] dark:bg-white/5 hover:bg-[#1D1D1F] dark:hover:bg-white hover:text-white dark:hover:text-black text-[#1D1D1F] dark:text-neutral-200 font-bold text-xs transition-all flex items-center justify-center gap-1"
                  >
                    <span>Request Proposal</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Inquiry Drawer / Modal */}
        <AnimatePresence>
          {selectedService && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-panel p-6 sm:p-8 rounded-3xl max-w-lg w-full shadow-2xl border border-black/10 dark:border-white/10 relative text-left"
              >
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-5 right-5 p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 text-neutral-500"
                >
                  <X className="w-5 h-5" />
                </button>

                {!inquirySubmitted ? (
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-2xl bg-sky-500/10 text-sky-500 flex items-center justify-center font-bold">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-neutral-900 dark:text-white">{selectedService.title}</h3>
                        <p className="text-xs text-neutral-500">Service Estimate & Inquiry</p>
                      </div>
                    </div>

                    <p className="text-xs text-neutral-600 dark:text-neutral-300 mb-6 leading-relaxed">
                      {selectedService.fullDesc}
                    </p>

                    <form onSubmit={handleInquirySubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">Your Name</label>
                        <input
                          type="text"
                          required
                          value={inquiryForm.name}
                          onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                          placeholder="e.g. Alex Johnson"
                          className="w-full px-4 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">Work Email</label>
                        <input
                          type="email"
                          required
                          value={inquiryForm.email}
                          onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                          placeholder="alex@company.com"
                          className="w-full px-4 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">Project Scope & Requirements</label>
                        <textarea
                          rows={3}
                          value={inquiryForm.notes}
                          onChange={(e) => setInquiryForm({ ...inquiryForm, notes: e.target.value })}
                          placeholder="Briefly describe your project, timeline, or tech stack..."
                          className="w-full px-4 py-2.5 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                      </div>

                      <div className="pt-2 flex items-center justify-between gap-3">
                        <a
                          href="https://wa.me/923121565310"
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-semibold text-xs flex items-center gap-1.5 transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>WhatsApp Direct</span>
                        </a>

                        <button
                          type="submit"
                          className="px-6 py-2.5 rounded-xl bg-black dark:bg-white text-white dark:text-black font-semibold text-xs hover:opacity-90 transition-all flex items-center gap-1.5 shadow-md"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Submit Proposal Request</span>
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <div className="py-8 text-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto mb-3">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-neutral-900 dark:text-white">Proposal Request Received</h4>
                    <p className="text-xs text-neutral-500 mt-1 max-w-xs mx-auto">
                      Thank you! Umair Waheed will review your requirements and respond via email shortly.
                    </p>
                  </div>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
