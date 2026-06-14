import React, { useEffect, useState } from 'react';
import { audio } from '../lib/audio';
import MagneticButton from './MagneticButton';

const SLIDES = [
  "8 shipped projects. 500+ real users. 0 tutorials copied.",
  "TypeScript by day. LangChain by night. Agentic systems always.",
  "Available. Chennai-based. Remote-ready. Let's build."
];

export default function HireMeOverlay() {
  const [active, setActive] = useState(false);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    let keySeq = '';
    const target = 'hireme';

    const handleKey = (e: KeyboardEvent) => {
      // Ignore if typing in input
      const targetTag = (e.target as HTMLElement).tagName.toLowerCase();
      if (targetTag === 'input' || targetTag === 'textarea') return;

      keySeq += e.key.toLowerCase();
      if (keySeq.length > target.length) {
        keySeq = keySeq.slice(-target.length);
      }

      if (keySeq === target && !active) {
        setActive(true);
        audio.playSuccess();
        keySeq = '';
      }

      if (e.key === 'Escape' && active) {
        setActive(false);
        audio.playClick();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const intv = setInterval(() => {
      setSlide(s => (s + 1) % SLIDES.length);
    }, 4000);
    return () => clearInterval(intv);
  }, [active]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex text-white overflow-hidden bg-black/50 backdrop-blur-sm animate-[fadeIn_0.5s_ease-out]">
      <div 
        className="ml-auto w-full max-w-4xl h-full bg-[#080808] border-l border-white/10 p-12 md:p-24 flex flex-col justify-between animate-[slideInRight_0.5s_ease-out] shadow-2xl relative"
      >
        <button 
          onClick={() => { setActive(false); audio.playClick(); }}
          className="absolute top-12 right-12 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/20 transition-colors font-mono"
        >
          X
        </button>

        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-cyan animate-pulse"></div>
            <span className="font-mono text-cyan text-sm tracking-widest uppercase">You found it.</span>
          </div>
          <p className="text-gray-400 font-mono">The case for hiring Biju Damian.</p>
        </div>

        <div className="flex-1 flex items-center justify-center relative my-12">
           {SLIDES.map((s, i) => (
             <div 
              key={i} 
              className={`absolute inset-0 flex items-center transition-all duration-1000 ${slide === i ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4 pointer-events-none'}`}
             >
                <h2 className="text-[3rem] md:text-[4rem] font-bold tracking-tighter leading-tight bg-gradient-to-br from-white to-gray-500 bg-clip-text text-transparent">
                  {s}
                </h2>
             </div>
           ))}
        </div>

        <div>
          <div className="flex gap-3 mb-12">
            {SLIDES.map((_, i) => (
              <button 
                key={i}
                onClick={() => setSlide(i)}
                className={`h-1.5 transition-all duration-500 rounded-full ${slide === i ? 'w-12 bg-cyan' : 'w-4 bg-white/20 hover:bg-white/40'}`}
              />
            ))}
          </div>

          <div className="flex flex-wrap gap-6 pt-8 border-t border-white/10">
            <MagneticButton as="a" href="#" className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-cyan transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              Download Resume
            </MagneticButton>
            <MagneticButton 
              as="button" 
              onClick={() => {
                setActive(false);
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-transparent text-white font-medium rounded-full border border-white/20 hover:border-cyan hover:text-cyan transition-all"
            >
              Get in Touch
            </MagneticButton>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
      `}</style>
    </div>
  );
}
