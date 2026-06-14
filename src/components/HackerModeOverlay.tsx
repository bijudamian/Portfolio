import React, { useEffect, useState } from 'react';
import { audio } from '../lib/audio';

export default function HackerModeOverlay() {
  const [active, setActive] = useState(false);
  const [text, setText] = useState('');
  
  const SEQUENCE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  const fullText = `ACCESS GRANTED...
Decrypting classified files...
Loading: Project GHOST [REDACTED stealth scraper]...
Loading: WebNet - India's first delivery relay network...

> WARNING: Unidentified connection detected.
> Initiating countermeasures...`;

  useEffect(() => {
    let currentIdx = 0;

    const handleKey = (e: KeyboardEvent) => {
      // ignore in inputs
      if ((e.target as HTMLElement).tagName.toLowerCase() === 'input' || (e.target as HTMLElement).tagName.toLowerCase() === 'textarea') return;

      if (e.key === SEQUENCE[currentIdx]) {
        currentIdx++;
        if (currentIdx === SEQUENCE.length && !active) {
          setActive(true);
          audio.playKonami();
          currentIdx = 0;
        }
      } else {
        currentIdx = 0;
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    setText('');
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, i + 1));
      i++;
      if (i % 3 === 0) audio.playClick();
      if (i >= fullText.length) clearInterval(interval);
    }, 30);
    
    return () => clearInterval(interval);
  }, [active]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 z-[999999] bg-black text-[#39ff14] font-mono overflow-hidden">
      {/* Scanlines */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          background: 'repeating-linear-gradient(to bottom, transparent, transparent 2px, #39ff14 2px, #39ff14 4px)'
        }}
      />
      
      {/* Glitch Overlay */}
      <div className="absolute inset-0 bg-[#39ff14] mix-blend-overlay opacity-10 animate-pulse pointer-events-none" />

      <div className="absolute top-8 left-8 text-6xl font-black tracking-tighter animate-[glitch_0.5s_infinite]">
        HACKER MODE
      </div>

      <div className="h-full w-full flex items-center justify-center p-8">
        <div className="max-w-3xl w-full border border-[#39ff14] p-8 relative bg-black/80 backdrop-blur-sm shadow-[0_0_50px_rgba(57,255,20,0.2)]">
          <div className="absolute top-0 left-0 w-full h-8 border-b border-[#39ff14] flex items-center px-4 bg-[#39ff14]/10">
            <div className="text-xs tracking-widest uppercase">bijuOx_terminal_v2.4.1</div>
          </div>
          
          <div className="mt-8 whitespace-pre-wrap leading-relaxed text-lg sm:text-xl">
            {text}
            <span className="animate-blink inline-block w-3 h-[1em] bg-[#39ff14] align-middle ml-1" />
          </div>

          {text.length === fullText.length && (
            <div className="mt-12 flex flex-col sm:flex-row gap-6 animate-[fadeIn_1s_ease-out]">
              <div className="border border-[#39ff14]/30 p-4 flex-1 hover:border-[#39ff14] transition-colors cursor-pointer group">
                <div className="text-xs mb-2 opacity-50">SECRET_PROJ_01</div>
                <div className="font-bold text-xl mb-1 group-hover:text-white transition-colors">Project GHOST</div>
                <div className="text-sm opacity-80">Autonomous data extraction network avoiding fingerprinting.</div>
              </div>
              <div className="border border-[#39ff14]/30 p-4 flex-1 hover:border-[#39ff14] transition-colors cursor-pointer group">
                <div className="text-xs mb-2 opacity-50">SECRET_PROJ_02</div>
                <div className="font-bold text-xl mb-1 group-hover:text-white transition-colors">WebNet</div>
                <div className="text-sm opacity-80">Decentralized logistics routing for hyper-local Indian delivery.</div>
              </div>
            </div>
          )}

          <button 
            onClick={() => {
              document.body.style.animation = 'glitchOut 0.3s forwards';
              audio.playClick();
              setTimeout(() => {
                setActive(false);
                document.body.style.animation = '';
              }, 300);
            }}
            className="absolute -bottom-16 left-1/2 -translate-x-1/2 border border-[#39ff14] px-6 py-2 uppercase tracking-widest text-sm hover:bg-[#39ff14] hover:text-black transition-colors"
          >
            Exit Hacker Mode
          </button>
        </div>
      </div>

      <style>{`
        @keyframes glitch {
          0% { transform: translate(0) }
          20% { transform: translate(-2px, 2px) }
          40% { transform: translate(-2px, -2px) }
          60% { transform: translate(2px, 2px) }
          80% { transform: translate(2px, -2px) }
          100% { transform: translate(0) }
        }
        @keyframes glitchOut {
          0% { filter: contrast(1) brightness(1) invert(0); transform: scale(1); opacity: 1; }
          50% { filter: contrast(5) brightness(2) invert(1); transform: scale(1.05) skew(10deg); opacity: 0.8; }
          100% { filter: contrast(1) brightness(0) invert(0); transform: scale(0.9); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
