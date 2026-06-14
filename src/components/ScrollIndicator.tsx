import React, { useEffect, useState } from 'react';

export default function ScrollIndicator() {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      setScrollPct(Math.min(100, Math.max(0, progress)));
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const nodes = [
    { label: 'Hero', pct: 0 },
    { label: 'Work', pct: 25 },
    { label: 'Skills', pct: 50 },
    { label: 'About', pct: 75 },
    { label: 'Contact', pct: 100 },
  ];

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 h-[200px] w-8 z-40 hidden lg:block pointer-events-none">
      <div className="relative w-full h-full flex flex-col items-center justify-between pointer-events-auto">
        {/* DNA Strands background */}
        <div className="absolute inset-0 w-full h-full opacity-20 flex justify-center">
           <svg width="20" height="200" viewBox="0 0 20 200" className="animate-[pulse-soft_4s_ease-in-out_infinite]">
             <path d="M 0 0 C 20 25, 20 25, 0 50 C -20 75, -20 75, 0 100 C 20 125, 20 125, 0 150 C -20 175, -20 175, 0 200" fill="none" stroke="currentColor" strokeWidth="1" className="text-white" />
             <path d="M 20 0 C 0 25, 0 25, 20 50 C 40 75, 40 75, 20 100 C 0 125, 0 125, 20 150 C 40 175, 40 175, 20 200" fill="none" stroke="currentColor" strokeWidth="1" className="text-white" />
             {/* Lines connecting */}
             <line x1="10" y1="25" x2="10" y2="25" stroke="white" strokeWidth="8" opacity="0.3" strokeDasharray="1,6" />
             <line x1="10" y1="75" x2="10" y2="75" stroke="white" strokeWidth="8" opacity="0.3" strokeDasharray="1,6" />
             <line x1="10" y1="125" x2="10" y2="125" stroke="white" strokeWidth="8" opacity="0.3" strokeDasharray="1,6" />
             <line x1="10" y1="175" x2="10" y2="175" stroke="white" strokeWidth="8" opacity="0.3" strokeDasharray="1,6" />
           </svg>
        </div>

        {/* Foreground fill based on scroll */}
        <div className="absolute inset-0 w-full h-full flex justify-center overflow-hidden" style={{ height: `${scrollPct}%` }}>
           <svg width="20" height="200" viewBox="0 0 20 200" className="text-cyan drop-shadow-[0_0_8px_rgba(0,217,255,0.8)]">
             <path d="M 0 0 C 20 25, 20 25, 0 50 C -20 75, -20 75, 0 100 C 20 125, 20 125, 0 150 C -20 175, -20 175, 0 200" fill="none" stroke="currentColor" strokeWidth="1.5" />
             <path d="M 20 0 C 0 25, 0 25, 20 50 C 40 75, 40 75, 20 100 C 0 125, 0 125, 20 150 C 40 175, 40 175, 20 200" fill="none" stroke="currentColor" strokeWidth="1.5" />
           </svg>
        </div>

        {/* Nodes */}
        {nodes.map((node, i) => {
          const isActive = scrollPct >= node.pct - 5 && scrollPct <= node.pct + 15;
          return (
            <div 
              key={i} 
              role="button"
              tabIndex={0}
              aria-label={`Scroll to ${node.label}`}
              className="relative group cursor-pointer" 
              onClick={() => window.scrollTo({ top: (document.body.scrollHeight - window.innerHeight) * (node.pct / 100), behavior: 'smooth' })}
              onKeyDown={(e) => {
                if(e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  window.scrollTo({ top: (document.body.scrollHeight - window.innerHeight) * (node.pct / 100), behavior: 'smooth' });
                }
              }}
            >
              <div className={`w-2 h-2 rounded-full border transition-all duration-300 ${isActive ? 'bg-cyan border-cyan shadow-[0_0_10px_#00d9ff]' : 'bg-black border-white/30'}`} />
              <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-black/80 px-2 py-1 rounded text-xs font-mono border border-white/10 text-gray-300 pointer-events-none">
                {node.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
