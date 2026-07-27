import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Printer, Download, Award, Briefcase, GraduationCap, Mail, Phone, MapPin, Globe, CheckCircle2 } from 'lucide-react';
import { profileData, experienceData, educationData, certificationsData, skillsData } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto print:p-0 print:bg-white print:static">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white text-neutral-900 w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-neutral-200 print:max-h-none print:shadow-none print:border-none print:rounded-none"
        >
          {/* Top Bar */}
          <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between bg-neutral-50 print:hidden">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-neutral-900">Curriculum Vitae</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-medium">Verified Resume</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="px-4 py-2 rounded-xl bg-neutral-900 text-white font-semibold text-xs flex items-center gap-1.5 hover:bg-neutral-800 transition-colors shadow-sm"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Save as PDF</span>
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-neutral-200 text-neutral-500 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Document Body */}
          <div className="p-8 sm:p-12 overflow-y-auto space-y-8 print:p-0 font-sans leading-relaxed text-sm">
            
            {/* Resume Header */}
            <div className="pb-6 border-b border-neutral-200 flex flex-col sm:flex-row justify-between sm:items-end gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">{profileData.name}</h1>
                <p className="text-base font-semibold text-sky-700 mt-1">{profileData.headline}</p>
                <p className="text-xs text-neutral-600 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                  {profileData.location}
                </p>
              </div>

              <div className="text-xs space-y-1 text-neutral-600 sm:text-right font-medium">
                <p className="flex items-center sm:justify-end gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-neutral-400" />
                  <span>{profileData.email}</span>
                </p>
                <p className="flex items-center sm:justify-end gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-neutral-400" />
                  <span>{profileData.phone}</span>
                </p>
                <p className="flex items-center sm:justify-end gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-neutral-400" />
                  <span>linkedin.com/in/umair-waheed-70051a24a</span>
                </p>
              </div>
            </div>

            {/* Profile Summary */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-sky-800 mb-2">Profile Summary</h2>
              <p className="text-xs text-neutral-700 leading-relaxed">
                Dedicated Software Engineer with hands-on experience in Flutter mobile application development, IoT system integration, and cross-platform UI/UX design. Skilled in building clean, maintainable mobile applications with efficient backend connectivity using Firebase, REST APIs, and MQTT protocol. Currently contributing to national digital innovation programs at Ignite Islamabad under the Ministry of IT.
              </p>
            </div>

            {/* Core Technical Strengths */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-sky-800 mb-2">Technical Skills & Strengths</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-neutral-800 font-medium">
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Flutter & Dart</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> UI/UX Design & State Mgmt</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Firebase & MySQL</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> MQTT Protocol & HiveMQ Cloud</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> REST API Development</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> WiFi-Based Device Control</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> IoT & ESP32 Integration</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Android Studio & VS Code</div>
                <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Git & Agile Development</div>
              </div>
            </div>

            {/* Experience */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-sky-800 mb-3">Work Experience</h2>
              <div className="space-y-4">
                {experienceData.map((exp) => (
                  <div key={exp.id} className="p-4 rounded-xl bg-neutral-50 border border-neutral-200">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-sm text-neutral-900">{exp.role}</h3>
                        <p className="text-xs font-semibold text-sky-700">{exp.company} — {exp.location}</p>
                      </div>
                      <span className="text-xs font-mono text-neutral-500 font-medium">{exp.period}</span>
                    </div>
                    <ul className="mt-2 space-y-1">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-xs text-neutral-600 list-disc list-inside">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Best Thesis Award */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-sky-800 mb-3">Education & Qualification</h2>
              {educationData.map((edu, i) => (
                <div key={i} className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-sm text-neutral-900">{edu.degree}</h3>
                      <p className="text-xs font-semibold text-sky-700">{edu.institution} — {edu.location}</p>
                    </div>
                    <span className="text-xs font-mono text-neutral-500 font-medium">{edu.period}</span>
                  </div>
                  {edu.distinction && (
                    <p className="text-xs font-bold text-amber-700 mt-1 flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-amber-600" />
                      Distinction: {edu.distinction}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-sky-800 mb-2">Certifications</h2>
              <div className="grid grid-cols-2 gap-3 text-xs">
                {certificationsData.map((cert, i) => (
                  <div key={i} className="p-3 rounded-lg bg-neutral-50 border border-neutral-200">
                    <p className="font-bold text-neutral-900">{cert.title}</p>
                    <p className="text-neutral-500">{cert.issuer} ({cert.year})</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Footer Bar */}
          <div className="px-6 py-4 border-t border-neutral-200 flex justify-end bg-neutral-50 print:hidden">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-full bg-neutral-900 text-white font-semibold text-xs hover:bg-neutral-800 transition-colors"
            >
              Close Resume View
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
