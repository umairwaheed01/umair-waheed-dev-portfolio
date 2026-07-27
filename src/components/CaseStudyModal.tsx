import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Github, 
  ExternalLink, 
  Layers, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  Cpu, 
  Smartphone, 
  Radio, 
  Bot, 
  ShoppingCart,
  MessageSquare
} from 'lucide-react';
import { CaseStudy } from '../types';
import { IoTInteractiveSimulator } from './IoTInteractiveSimulator';

interface CaseStudyModalProps {
  project: CaseStudy | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'problem' | 'architecture' | 'demo'>('overview');
  const [demoChatInput, setDemoChatInput] = useState('');
  const [demoChatMessages, setDemoChatMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    { sender: 'ai', text: 'Hello! I am Umair\'s Flutter AI Assistant powered by Google Gemini API. How can I assist your engineering team today?' }
  ]);

  if (!project) return null;

  const handleSimulatedChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoChatInput.trim()) return;

    const userText = demoChatInput;
    setDemoChatMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setDemoChatInput('');

    setTimeout(() => {
      setDemoChatMessages(prev => [
        ...prev,
        { sender: 'ai', text: `Simulated Gemini Streaming Stream: Received query "${userText}". Processing image tokens and executing Flutter client state updates.` }
      ]);
    }, 800);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bento-card w-full max-w-4xl max-h-[90vh] shadow-2xl overflow-hidden flex flex-col bg-white dark:bg-[#161618] text-[#1D1D1F] dark:text-white"
        >
          
          {/* Top Modal Navigation Header */}
          <div className="px-6 py-4 border-b border-black/5 dark:border-white/10 flex items-center justify-between bg-[#F5F5F7] dark:bg-white/5">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[#007AFF]/10 text-[#007AFF] font-mono text-xs font-extrabold border border-[#007AFF]/20">
                {project.category}
              </span>
              <h3 className="font-extrabold text-base sm:text-lg truncate max-w-md">{project.title}</h3>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-[#86868B] dark:text-neutral-400 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content Scrollable Area */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1">
            
            {/* Cover Image Banner */}
            <div className="relative rounded-2xl overflow-hidden aspect-[21/9] bg-neutral-900 shadow-md">
              <img
                src={project.coverImage}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                <div>
                  <h2 className="text-xl sm:text-3xl font-extrabold text-white">{project.title}</h2>
                  <p className="text-xs sm:text-sm text-neutral-300 mt-1">{project.subtitle}</p>
                </div>
              </div>
            </div>

            {/* Modal Tabs Bar */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-black/10 dark:border-white/10 no-scrollbar">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  activeTab === 'overview'
                    ? 'bg-black dark:bg-white text-white dark:text-black shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
              >
                Overview & Impact
              </button>
              <button
                onClick={() => setActiveTab('problem')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  activeTab === 'problem'
                    ? 'bg-black dark:bg-white text-white dark:text-black shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
              >
                Problem & Solution
              </button>
              <button
                onClick={() => setActiveTab('architecture')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  activeTab === 'architecture'
                    ? 'bg-black dark:bg-white text-white dark:text-black shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
                }`}
              >
                Architecture & Challenges
              </button>
              <button
                onClick={() => setActiveTab('demo')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === 'demo'
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'text-sky-600 dark:text-sky-400 hover:bg-sky-500/10'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Live Interactive Prototype</span>
              </button>
            </div>

            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-neutral-900 dark:text-white mb-2">Key Features Delivered</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.keyFeatures.map((feat, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-black/5 dark:bg-white/5 flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-xs text-neutral-700 dark:text-neutral-300 font-medium">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Results Metrics */}
                <div>
                  <h4 className="text-sm font-bold text-neutral-900 dark:text-white mb-2">Measurable Impact & Results</h4>
                  <div className="grid grid-cols-3 gap-3">
                    {project.results.map((res, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-sky-500/5 dark:bg-sky-500/10 border border-sky-500/20 text-center">
                        <p className="text-xl sm:text-2xl font-extrabold text-sky-600 dark:text-sky-400">{res.value}</p>
                        <p className="text-[11px] text-neutral-600 dark:text-neutral-400 mt-0.5 font-medium">{res.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Tags */}
                <div>
                  <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-2">Technology Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: PROBLEM & SOLUTION */}
            {activeTab === 'problem' && (
              <div className="space-y-6">
                <div className="p-5 rounded-2xl bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/20">
                  <h4 className="text-sm font-bold text-amber-700 dark:text-amber-400 flex items-center gap-2 mb-2">
                    <AlertCircle className="w-4 h-4" />
                    <span>The Problem Statement</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20">
                  <h4 className="text-sm font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>The Engineered Solution</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>
            )}

            {/* TAB 3: ARCHITECTURE */}
            {activeTab === 'architecture' && (
              <div className="space-y-6">
                <div className="p-5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10">
                  <h4 className="text-sm font-bold text-neutral-900 dark:text-white flex items-center gap-2 mb-2">
                    <Layers className="w-4 h-4 text-sky-500" />
                    <span>System & Software Architecture</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    {project.architecture}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-neutral-900 dark:text-white mb-2">Technical Challenges Overcome</h4>
                  <div className="space-y-2">
                    {project.technicalChallenges.map((chal, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-black/5 dark:bg-white/5 text-xs text-neutral-700 dark:text-neutral-300 flex items-start gap-2">
                        <Cpu className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                        <span>{chal}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: INTERACTIVE PROTOTYPE DEMO */}
            {activeTab === 'demo' && (
              <div className="space-y-4">
                {project.interactiveType === 'iot' ? (
                  <IoTInteractiveSimulator />
                ) : project.interactiveType === 'ai' ? (
                  <div className="bg-neutral-900 text-white rounded-3xl p-5 border border-neutral-800">
                    <div className="flex items-center gap-2 pb-3 border-b border-neutral-800 mb-3">
                      <Bot className="w-5 h-5 text-sky-400" />
                      <span className="font-bold text-sm">Flutter Gemini AI Stream Simulator</span>
                    </div>

                    <div className="space-y-3 max-h-56 overflow-y-auto mb-4 p-2">
                      {demoChatMessages.map((msg, idx) => (
                        <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[80%] p-3 rounded-2xl text-xs ${
                            msg.sender === 'user' 
                              ? 'bg-sky-600 text-white rounded-br-none' 
                              : 'bg-neutral-800 text-neutral-200 rounded-bl-none border border-neutral-700'
                          }`}>
                            {msg.text}
                          </div>
                        </div>
                      ))}
                    </div>

                    <form onSubmit={handleSimulatedChat} className="flex gap-2">
                      <input
                        type="text"
                        value={demoChatInput}
                        onChange={(e) => setDemoChatInput(e.target.value)}
                        placeholder="Ask the AI assistant..."
                        className="flex-1 px-4 py-2 rounded-xl bg-neutral-800 border border-neutral-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-sky-500 text-white font-bold text-xs hover:bg-sky-400 transition-colors"
                      >
                        Send
                      </button>
                    </form>
                  </div>
                ) : (
                  <div className="p-8 rounded-3xl bg-black/5 dark:bg-white/5 text-center border border-black/10 dark:border-white/10">
                    <Smartphone className="w-10 h-10 text-sky-500 mx-auto mb-3" />
                    <h4 className="font-bold text-base text-neutral-900 dark:text-white">Flutter Mobile Interactive Frame</h4>
                    <p className="text-xs text-neutral-500 mt-1 max-w-sm mx-auto">
                      Simulating mobile client rendering for {project.title}. Production source code is available in the repository below.
                    </p>
                  </div>
                )}
              </div>
            )}

          </div>

          {/* Footer Action Bar */}
          <div className="px-6 py-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between bg-neutral-50/50 dark:bg-neutral-800/50">
            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-xs font-semibold text-neutral-800 dark:text-neutral-200 flex items-center gap-1.5 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="px-5 py-2 rounded-full bg-neutral-900 dark:bg-neutral-100 text-white dark:text-black font-semibold text-xs hover:opacity-90 transition-all"
            >
              Close Case Study
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
