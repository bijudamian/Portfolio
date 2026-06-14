import React, { useEffect, useState } from 'react';
import { audio } from '../lib/audio';

interface Props {
  children: React.ReactNode;
}

export default function BootLoader({ children }: Props) {
  const [booted, setBooted] = useState(true);
  const [lines, setLines] = useState<string[]>([]);
  const [complete, setComplete] = useState(false);

  const BOOT_LINES = [
    "> initializing biju0x.tech...",
    "> loading: [AI] [SaaS] [Design] [Code]",
    "> decrypting portfolio...",
    "> welcome, visitor."
  ];

  useEffect(() => {
    const isBooted = sessionStorage.getItem('booted');
    if (isBooted) {
      setBooted(true);
      return;
    }

    setBooted(false);
    
    // Attempt to unmute audio automatically (browsers often block this without interaction)
    audio.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    let currentLine = 0;
    const interval = setInterval(() => {
      setLines(prev => [...prev, BOOT_LINES[currentLine]]);
      audio.playClick();
      currentLine++;
      
      if (currentLine >= BOOT_LINES.length) {
        clearInterval(interval);
        setTimeout(() => {
          setComplete(true);
          sessionStorage.setItem('booted', 'true');
          setTimeout(() => {
            setBooted(true);
          }, 800); // Wait for explosion animation to finish
        }, 600);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {!booted && (
        <div className={`fixed inset-0 z-[9999999] bg-[#080808] flex items-center justify-center font-mono text-cyan transition-all duration-[800ms] ease-[cubic-bezier(0.87,0,0.13,1)] overflow-hidden ${complete ? 'opacity-0 scale-[20] filter blur-xl pointer-events-none' : 'opacity-100 scale-100'}`}>
          <div className="w-full max-w-2xl p-8 flex flex-col gap-4 text-sm sm:text-base md:text-xl">
            {lines.map((line, idx) => (
              <div key={idx} className="animate-[fadeIn_0.1s_ease-out]">
                {line}
              </div>
            ))}
            {!complete && (
              <div className="w-3 h-[1em] bg-cyan animate-blink mt-1" />
            )}
          </div>
        </div>
      )}
      {children}
    </>
  );
}
