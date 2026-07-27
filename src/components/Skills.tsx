import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Smartphone, 
  Code2, 
  Database, 
  Layers, 
  Flame, 
  Globe, 
  HardDrive, 
  Zap, 
  Radio, 
  Wifi, 
  GitBranch, 
  Figma, 
  Terminal, 
  Binary, 
  Cpu, 
  TerminalSquare, 
  Copy, 
  Check, 
  X,
  Sparkles
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import { Skill } from '../types';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const categories = [
    { id: 'all', label: 'All Strengths' },
    { id: 'mobile', label: 'Flutter & Mobile' },
    { id: 'backend', label: 'Backend & Cloud' },
    { id: 'iot', label: 'IoT & Hardware' },
    { id: 'tools', label: 'Tools & Architecture' }
  ];

  const filteredSkills = selectedCategory === 'all' 
    ? skillsData 
    : skillsData.filter(s => s.category === selectedCategory);

  const sampleFlutterCode = `// Clean Architecture - BLoC & MQTT Hardware Telemetry State
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:mqtt_client/mqtt_client.dart';

// State Definition
abstract class IoTDeviceState {}
class DeviceInitial extends IoTDeviceState {}
class DeviceConnected extends IoTDeviceState {
  final double temperature;
  final bool relayActive;
  DeviceConnected({required this.temperature, required this.relayActive});
}

// BLoC Event Handler
class IoTDeviceBloc extends Bloc<IoTEvent, IoTDeviceState> {
  final MqttServerClient client;

  IoTDeviceBloc(this.client) : super(DeviceInitial()) {
    on<ToggleRelayEvent>((event, emit) async {
      final builder = MqttClientPayloadBuilder();
      builder.addString(event.turnOn ? "RELAY_ON" : "RELAY_OFF");
      
      client.publishMessage('home/living_room/relay', 
        MqttQos.atLeastOnce, builder.payload!);
        
      emit(DeviceConnected(
        temperature: 24.5, 
        relayActive: event.turnOn
      ));
    });
  }
}`;

  const copyCodeToClipboard = () => {
    navigator.clipboard.writeText(sampleFlutterCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const getIcon = (iconName: string) => {
    switch(iconName) {
      case 'Smartphone': return Smartphone;
      case 'Code2': return Code2;
      case 'Layers': return Layers;
      case 'Cpu': return Cpu;
      case 'Flame': return Flame;
      case 'Globe': return Globe;
      case 'Database': return Database;
      case 'HardDrive': return HardDrive;
      case 'Zap': return Zap;
      case 'Radio': return Radio;
      case 'Wifi': return Wifi;
      case 'GitBranch': return GitBranch;
      case 'Figma': return Figma;
      case 'Terminal': return Terminal;
      case 'Binary': return Binary;
      default: return Code2;
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#F5F5F7] dark:bg-[#0A0A0C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs font-bold tracking-widest uppercase text-[#007AFF]"
            >
              Technical Arsenal
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-white mt-2"
            >
              Skills & Engineering Capabilities
            </motion.h2>
          </div>

          {/* Interactive Code Snippet Trigger */}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            onClick={() => setCodeModalOpen(true)}
            className="self-start md:self-auto px-5 py-3 rounded-2xl bg-white dark:bg-neutral-800 border border-black/5 dark:border-white/10 text-xs font-bold text-[#1D1D1F] dark:text-white flex items-center gap-2 transition-all shadow-sm active:scale-95 hover:bg-[#F5F5F7]"
          >
            <TerminalSquare className="w-4 h-4 text-[#007AFF]" />
            <span>Inspect Clean Dart Code</span>
          </motion.button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#1D1D1F] dark:bg-white text-white dark:text-black shadow-md'
                  : 'bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 text-[#86868B] dark:text-neutral-400 hover:text-[#1D1D1F] dark:hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skill Bento Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence>
            {filteredSkills.map((skill) => {
              const IconComponent = getIcon(skill.iconName);
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  key={skill.id}
                  className="bento-card p-6 group flex flex-col justify-between hover:scale-[1.02] transition-all"
                >
                  <div>
                    {/* Top Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-10 h-10 rounded-2xl bg-[#F5F5F7] dark:bg-white/10 text-[#1D1D1F] dark:text-white flex items-center justify-center group-hover:scale-110 group-hover:bg-[#007AFF] group-hover:text-white transition-all shadow-sm">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-[#F5F5F7] dark:bg-white/10 text-[#86868B] dark:text-neutral-300">
                        {skill.yearsOfExperience}
                      </span>
                    </div>

                    {/* Skill Title */}
                    <h3 className="font-extrabold text-base text-[#1D1D1F] dark:text-white group-hover:text-[#007AFF] transition-colors">
                      {skill.name}
                    </h3>

                    {/* Skill Desc */}
                    <p className="text-xs text-[#86868B] dark:text-neutral-400 font-medium mt-1.5 leading-relaxed">
                      {skill.description}
                    </p>
                  </div>

                  {/* Meter Bar */}
                  <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/5">
                    <div className="flex justify-between items-center text-[10px] font-bold text-[#86868B] mb-1">
                      <span>Proficiency</span>
                      <span className="text-[#1D1D1F] dark:text-white font-extrabold">{skill.proficiency}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-black/5 dark:bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.proficiency}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="h-full bg-[#007AFF] rounded-full"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Interactive Code Modal */}
        <AnimatePresence>
          {codeModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-neutral-900 text-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-neutral-800"
              >
                <div className="flex items-center justify-between pb-4 border-b border-neutral-800 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="ml-2 font-mono text-xs text-neutral-400">clean_iot_bloc.dart</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={copyCodeToClipboard}
                      className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs flex items-center gap-1 transition-colors"
                    >
                      {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                    </button>
                    <button
                      onClick={() => setCodeModalOpen(false)}
                      className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="bg-black/80 rounded-2xl p-4 overflow-x-auto max-h-[400px] text-xs font-mono text-emerald-400 border border-neutral-800">
                  <pre>{sampleFlutterCode}</pre>
                </div>

                <div className="mt-4 text-right">
                  <button
                    onClick={() => setCodeModalOpen(false)}
                    className="px-5 py-2 rounded-full bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-colors"
                  >
                    Close Drawer
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
