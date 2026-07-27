import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Layers, 
  Cpu, 
  Flame, 
  Globe, 
  Radio, 
  Zap, 
  ShieldCheck, 
  Check, 
  Code2, 
  Sparkles,
  Smartphone,
  CheckCircle2
} from 'lucide-react';
import { profileData } from '../data/portfolioData';

export const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'iot' | 'philosophy'>('architecture');

  const coreFocusItems = [
    { name: "Flutter & Dart", desc: "Native-performance mobile apps with 60fps widget execution.", icon: Smartphone },
    { name: "Clean Architecture", desc: "Isolated Domain, Data, & Presentation layers for testable code.", icon: Layers },
    { name: "Firebase & Cloud", desc: "Realtime DB, FCM, Auth, and Cloud Storage setup.", icon: Flame },
    { name: "REST APIs & JSON", desc: "Interceptors, JWT refresh tokens, dynamic deserialization.", icon: Globe },
    { name: "IoT & Hardware Control", desc: "ESP32 WiFi microcontrollers with MQTT over HiveMQ Cloud.", icon: Zap },
    { name: "State Management", desc: "BLoC, Provider, and Riverpod reactive state models.", icon: Cpu },
    { name: "UI/UX & Performance", desc: "Zero memory leaks, optimized widget trees, pixel-perfect Figma translation.", icon: Sparkles }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#F5F5F7] dark:bg-[#0A0A0C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-widest uppercase text-[#007AFF]"
          >
            Engineering Background & Discipline
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-white mt-2"
          >
            Crafting Scalable Mobile & Hardware Ecosystems
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#86868B] dark:text-neutral-400 mt-4 text-base sm:text-lg leading-relaxed font-medium"
          >
            Combining rigorous software engineering standards with rapid Flutter cross-platform development and real-time IoT hardware telemetry.
          </motion.p>
        </div>

        {/* Narrative & Feature Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-8">
          
          {/* Main Story Bento Tile */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bento-card p-8 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-[#007AFF]/10 text-[#007AFF] flex items-center justify-center font-bold">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-[#1D1D1F] dark:text-white">Software Engineer Narrative</h3>
                  <p className="text-xs text-[#86868B] dark:text-neutral-400 font-semibold">Ministry of IT & National Projects</p>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#86868B] dark:text-neutral-300 font-medium leading-relaxed">
                <p>
                  I am a dedicated Software Engineer with a passion for building clean, maintainable, and high-performance cross-platform applications. Currently contributing to national technology and startup initiatives at <strong className="text-[#1D1D1F] dark:text-white font-bold">Ignite Islamabad (Ministry of IT)</strong>, I focus on engineering mission-driven digital solutions that solve real-world challenges.
                </p>
                <p>
                  My specialization spans the full mobile software lifecycle: from architecting testable <strong className="text-[#1D1D1F] dark:text-white font-bold">Clean Architecture</strong> codebases with reactive state management (BLoC/Provider) to integrating complex RESTful APIs, Firebase backend services, and IoT hardware streams using <strong className="text-[#1D1D1F] dark:text-white font-bold">ESP32 microcontrollers and MQTT via HiveMQ Cloud</strong>.
                </p>
                <p>
                  I believe that exceptional mobile software requires equal mastery over code structure, memory performance, and visual polish. Every app I build is crafted to deliver smooth 60fps animations and resilient offline-first data caching.
                </p>
              </div>
            </div>

            {/* Core Badges */}
            <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/10 flex flex-wrap gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-[#F5F5F7] dark:bg-white/5 text-xs font-bold text-[#1D1D1F] dark:text-neutral-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#34C759]" /> BLoC & Riverpod State
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#F5F5F7] dark:bg-white/5 text-xs font-bold text-[#1D1D1F] dark:text-neutral-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#34C759]" /> HiveMQ Cloud & MQTT
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#F5F5F7] dark:bg-white/5 text-xs font-bold text-[#1D1D1F] dark:text-neutral-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#34C759]" /> Firebase & REST APIs
              </span>
            </div>
          </motion.div>

          {/* Technical Specialization Bento Tile */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 bento-card p-8 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-lg font-extrabold text-[#1D1D1F] dark:text-white mb-4 flex items-center justify-between">
                <span>Technical Specialization</span>
                <span className="text-xs text-[#007AFF] font-mono font-bold">7 Key Pillars</span>
              </h3>

              <div className="space-y-3">
                {coreFocusItems.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div 
                      key={idx}
                      className="p-3.5 rounded-2xl bg-[#F5F5F7] dark:bg-white/5 hover:bg-black/5 dark:hover:bg-white/10 transition-colors flex items-start gap-3"
                    >
                      <div className="p-2 rounded-xl bg-white dark:bg-neutral-800 text-[#1D1D1F] dark:text-white shrink-0 shadow-sm mt-0.5">
                        <Icon className="w-4 h-4 text-[#007AFF]" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#1D1D1F] dark:text-white">{item.name}</p>
                        <p className="text-[11px] text-[#86868B] dark:text-neutral-400 font-medium leading-tight mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

        </div>

        {/* Blueprint Flow Visualizer Bento Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bento-card p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-black/5 dark:border-white/10">
            <div>
              <h3 className="text-lg font-bold text-[#1D1D1F] dark:text-white">Architectural Blueprint & Flow</h3>
              <p className="text-xs text-[#86868B] dark:text-neutral-400 font-medium">Inspect software layers and hardware message pipelines</p>
            </div>

            {/* Tabs Selector */}
            <div className="flex items-center gap-1 bg-[#F5F5F7] dark:bg-white/5 p-1 rounded-2xl">
              <button
                onClick={() => setActiveTab('architecture')}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'architecture'
                    ? 'bg-white dark:bg-neutral-800 text-[#1D1D1F] dark:text-white shadow-sm'
                    : 'text-[#86868B] hover:text-[#1D1D1F] dark:hover:text-white'
                }`}
              >
                Clean Architecture
              </button>
              <button
                onClick={() => setActiveTab('iot')}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'iot'
                    ? 'bg-white dark:bg-neutral-800 text-[#1D1D1F] dark:text-white shadow-sm'
                    : 'text-[#86868B] hover:text-[#1D1D1F] dark:hover:text-white'
                }`}
              >
                IoT Hardware Pipeline
              </button>
              <button
                onClick={() => setActiveTab('philosophy')}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'philosophy'
                    ? 'bg-white dark:bg-neutral-800 text-[#1D1D1F] dark:text-white shadow-sm'
                    : 'text-[#86868B] hover:text-[#1D1D1F] dark:hover:text-white'
                }`}
              >
                Engineering Philosophy
              </button>
            </div>
          </div>

          {/* Tab 1: Clean Architecture */}
          {activeTab === 'architecture' && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-[#007AFF]/5 border border-[#007AFF]/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-[#007AFF]">LAYER 1</span>
                  <Layers className="w-4 h-4 text-[#007AFF]" />
                </div>
                <h4 className="font-bold text-sm text-[#1D1D1F] dark:text-white">Presentation Layer</h4>
                <p className="text-xs text-[#86868B] dark:text-neutral-300 mt-1">Flutter Widgets, Custom Painter, BLoC State Consumers, Screen Views, Micro-animations.</p>
              </div>

              <div className="p-5 rounded-2xl bg-purple-500/5 border border-purple-500/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400">LAYER 2</span>
                  <Cpu className="w-4 h-4 text-purple-500" />
                </div>
                <h4 className="font-bold text-sm text-[#1D1D1F] dark:text-white">Domain Layer</h4>
                <p className="text-xs text-[#86868B] dark:text-neutral-300 mt-1">Business Entities, Abstract Repository Contracts, Pure Use Cases with zero Flutter dependencies.</p>
              </div>

              <div className="p-5 rounded-2xl bg-[#34C759]/5 border border-[#34C759]/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-[#34C759]">LAYER 3</span>
                  <Globe className="w-4 h-4 text-[#34C759]" />
                </div>
                <h4 className="font-bold text-sm text-[#1D1D1F] dark:text-white">Data Layer</h4>
                <p className="text-xs text-[#86868B] dark:text-neutral-300 mt-1">Remote REST/GraphQL Data Sources, Local Hive & SQLite Databases, Cache Strategies, Models.</p>
              </div>
            </div>
          )}

          {/* Tab 2: IoT Pipeline */}
          {activeTab === 'iot' && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              <div className="p-4 rounded-2xl bg-[#1D1D1F] text-white text-center">
                <Zap className="w-6 h-6 text-amber-400 mx-auto mb-2" />
                <p className="font-bold text-xs">ESP32 Hardware</p>
                <p className="text-[10px] text-neutral-400 mt-0.5">GPIO Relays & Sensors</p>
              </div>
              <div className="text-center font-mono text-xs text-[#86868B] flex items-center justify-center gap-1">
                <span>MQTT Pub/Sub</span> &rarr;
              </div>
              <div className="p-4 rounded-2xl bg-[#007AFF]/20 text-white text-center border border-[#007AFF]/30">
                <Radio className="w-6 h-6 text-[#007AFF] mx-auto mb-2" />
                <p className="font-bold text-xs text-[#1D1D1F] dark:text-white">HiveMQ Cloud Broker</p>
                <p className="text-[10px] text-[#86868B] dark:text-neutral-400 mt-0.5">TLS Encrypted Socket</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#34C759]/20 text-white text-center border border-[#34C759]/30">
                <Smartphone className="w-6 h-6 text-[#34C759] mx-auto mb-2" />
                <p className="font-bold text-xs text-[#1D1D1F] dark:text-white">Flutter Mobile Client</p>
                <p className="text-[10px] text-[#86868B] dark:text-neutral-400 mt-0.5">&lt;50ms Response Telemetry</p>
              </div>
            </div>
          )}

          {/* Tab 3: Philosophy */}
          {activeTab === 'philosophy' && (
            <div className="mt-6 space-y-3 text-sm text-[#86868B] dark:text-neutral-300 font-medium leading-relaxed">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F5F5F7] dark:bg-white/5">
                <ShieldCheck className="w-5 h-5 text-[#007AFF] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#1D1D1F] dark:text-white font-bold">Zero Compromise on Code Health:</strong> Every class adheres to Single Responsibility Principles (SOLID). Business logic is always decoupled from view components.
                </div>
              </div>
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F5F5F7] dark:bg-white/5">
                <ShieldCheck className="w-5 h-5 text-[#34C759] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#1D1D1F] dark:text-white font-bold">Human-Centered UI/UX:</strong> Mobile apps should feel effortless, responsive, and immediate. Micro-interactions and touch haptics elevate utility into delight.
                </div>
              </div>
            </div>
          )}

        </motion.div>

      </div>
    </section>
  );
};
