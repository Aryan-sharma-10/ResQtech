import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Check, ChevronUp } from 'lucide-react';
import { useTranslation, LANGUAGES } from '../i18n/i18n';

const LanguageSwitcher = () => {
  const { language, changeLanguage, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentLang = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];

  return (
    <div ref={panelRef} className="fixed bottom-6 right-6 z-[9999]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute bottom-16 right-0 w-56 mb-2"
          >
            <div className="bg-[#12121a]/95 backdrop-blur-xl border border-white/15 rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.6)] overflow-hidden">
              {/* Header */}
              <div className="px-4 py-3 border-b border-white/10">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
                  {t('langSwitcher.title')}
                </p>
              </div>

              {/* Language Options */}
              <div className="p-2">
                {LANGUAGES.map((lang) => {
                  const isActive = language === lang.code;
                  return (
                    <button
                      key={lang.code}
                      onClick={() => {
                        changeLanguage(lang.code);
                        setIsOpen(false);
                      }}
                      className={`
                        w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200
                        ${isActive
                          ? 'bg-gradient-to-r from-resq-blue/20 to-blue-600/10 border border-resq-blue/30 text-white'
                          : 'hover:bg-white/5 text-slate-300 border border-transparent'
                        }
                      `}
                    >
                      <span className="text-lg">{lang.flag}</span>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold truncate">{lang.native}</div>
                        <div className="text-[10px] text-slate-500 font-medium">{lang.label}</div>
                      </div>
                      {isActive && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-5 h-5 rounded-full bg-resq-blue flex items-center justify-center flex-shrink-0"
                        >
                          <Check className="w-3 h-3 text-white" strokeWidth={3} />
                        </motion.div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Globe Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`
          w-14 h-14 rounded-2xl flex items-center justify-center
          shadow-[0_4px_20px_rgba(49,130,206,0.4)]
          transition-all duration-300 relative overflow-hidden
          ${isOpen
            ? 'bg-resq-blue border border-blue-400/40'
            : 'bg-gradient-to-br from-[#1a1a2e] to-[#12121a] border border-white/15 hover:border-white/30'
          }
        `}
        title="Change Language"
      >
        {/* Shimmer effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative z-10 flex flex-col items-center">
          <Globe className={`w-5 h-5 ${isOpen ? 'text-white' : 'text-resq-blue'}`} />
          <span className={`text-[8px] font-bold mt-0.5 uppercase tracking-wider ${isOpen ? 'text-white/80' : 'text-slate-400'}`}>
            {currentLang.code}
          </span>
        </div>

        {/* Active indicator dot */}
        {!isOpen && (
          <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-resq-blue shadow-[0_0_6px_rgba(49,130,206,0.8)]" />
        )}
      </motion.button>
    </div>
  );
};

export default LanguageSwitcher;
