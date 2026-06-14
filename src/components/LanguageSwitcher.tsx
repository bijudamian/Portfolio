import React, { useState, useRef, useEffect } from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { LANGUAGES, LangCode } from '../lib/i18n';
import { audio } from '../lib/audio';

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentLang = LANGUAGES.find(l => l.code === lang) || LANGUAGES[0];

  const toggleOpen = () => {
    audio.playClick();
    setIsOpen(!isOpen);
  };

  const selectLang = (code: LangCode) => {
    audio.playClick();
    setLang(code);
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9000]" ref={dropdownRef}>
      {isOpen && (
        <div className="absolute bottom-full right-0 mb-4 bg-black/90 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col py-2 w-48 animate-[fadeIn_0.2s_ease-out]">
          <div className="px-4 py-2 text-xs font-mono text-gray-500 uppercase tracking-widest border-b border-white/5 mb-1">
            Language
          </div>
          <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                onClick={() => selectLang(l.code)}
                className={`w-full text-left px-4 py-2 text-sm flex items-center justify-between transition-colors ${
                  lang === l.code ? 'bg-cyan/10 text-cyan' : 'text-gray-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span>{l.native}</span>
                <span className="text-xs font-mono opacity-50">{l.code.toUpperCase()}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={toggleOpen}
        aria-label="Switch language"
        onMouseEnter={() => audio.playHover()}
        className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/80 backdrop-blur-md border border-white/10 hover:border-cyan hover:shadow-[0_0_15px_rgba(0,217,255,0.2)] transition-all group"
      >
        <Globe className="w-4 h-4 text-gray-400 group-hover:text-cyan transition-colors" />
        <span className="text-sm font-bold text-gray-300 group-hover:text-white transition-colors">
          {currentLang.short}
        </span>
      </button>
    </div>
  );
}
