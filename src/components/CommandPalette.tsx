import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  FileText, 
  MessageSquare, 
  Smartphone, 
  Briefcase, 
  FolderGit2, 
  User, 
  Sun, 
  Moon, 
  ArrowRight, 
  X,
  Award
} from 'lucide-react';
import { profileData } from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenResume: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  darkMode,
  setDarkMode,
  onOpenResume
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open palette
          const ev = new CustomEvent('open-command-palette');
          window.dispatchEvent(ev);
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'resume',
      title: 'View & Download Resume / CV',
      category: 'Actions',
      icon: FileText,
      handler: () => { onOpenResume(); onClose(); }
    },
    {
      id: 'whatsapp',
      title: 'Open Instant WhatsApp Chat',
      category: 'Actions',
      icon: MessageSquare,
      handler: () => { window.open(profileData.whatsapp, '_blank'); onClose(); }
    },
    {
      id: 'theme',
      title: darkMode ? 'Switch to Apple Light Mode' : 'Switch to Dark Mode',
      category: 'Preferences',
      icon: darkMode ? Sun : Moon,
      handler: () => { setDarkMode(!darkMode); onClose(); }
    },
    {
      id: 'about',
      title: 'Jump to About Section',
      category: 'Navigation',
      icon: User,
      handler: () => { window.location.hash = 'about'; onClose(); }
    },
    {
      id: 'skills',
      title: 'Jump to Skills & Arsenal',
      category: 'Navigation',
      icon: Smartphone,
      handler: () => { window.location.hash = 'skills'; onClose(); }
    },
    {
      id: 'experience',
      title: 'Jump to Experience & Ministry of IT',
      category: 'Navigation',
      icon: Briefcase,
      handler: () => { window.location.hash = 'experience'; onClose(); }
    },
    {
      id: 'projects',
      title: 'Jump to Featured Case Studies',
      category: 'Navigation',
      icon: FolderGit2,
      handler: () => { window.location.hash = 'projects'; onClose(); }
    },
    {
      id: 'education',
      title: 'Jump to Education & Best FYP Award',
      category: 'Navigation',
      icon: Award,
      handler: () => { window.location.hash = 'education'; onClose(); }
    }
  ];

  const filtered = actions.filter(a => 
    a.title.toLowerCase().includes(query.toLowerCase()) || 
    a.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white w-full max-w-lg rounded-3xl shadow-2xl border border-black/10 dark:border-white/10 overflow-hidden"
        >
          {/* Search Input Bar */}
          <div className="p-4 border-b border-black/10 dark:border-white/10 flex items-center gap-3">
            <Search className="w-4 h-4 text-neutral-400 shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command or jump to section..."
              className="w-full bg-transparent text-sm text-neutral-900 dark:text-white focus:outline-none placeholder-neutral-400"
            />
            <button
              onClick={onClose}
              className="p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10 text-neutral-400"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Action List */}
          <div className="p-2 max-h-80 overflow-y-auto space-y-1">
            {filtered.length > 0 ? (
              filtered.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={item.handler}
                    className="w-full p-3 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 text-left flex items-center justify-between group transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-black/5 dark:bg-white/5 text-neutral-700 dark:text-neutral-300 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-neutral-900 dark:text-white">{item.title}</p>
                        <p className="text-[10px] text-neutral-400">{item.category}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                );
              })
            ) : (
              <div className="py-8 text-center text-xs text-neutral-400">
                No matching command found
              </div>
            )}
          </div>

          {/* Footer Shortcuts Info */}
          <div className="p-3 bg-neutral-50 dark:bg-neutral-800/50 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-[10px] text-neutral-400 font-mono">
            <span>Navigation Command Palette</span>
            <span>ESC to close</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
