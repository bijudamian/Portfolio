import React, { useEffect, useState, useRef } from 'react';

// Hardcode 52 cols x 7 rows
const COLS = 52;
const ROWS = 7;

// Generate realistic data
const generateData = () => {
  const data = [];
  for (let c = 0; c < COLS; c++) {
    const col = [];
    for (let r = 0; r < ROWS; r++) {
      // Density: mostly 2-4 levels on weekdays (rows 1-5), fewer on weekends (0, 6)
      // Denser toward the end (right side, represent 2024-2025)
      let level = 0;
      const isWeekend = r === 0 || r === 6;
      const recencyBoost = c > 30 ? 1 : 0; // right half denser 
      
      const rand = Math.random();
      if (isWeekend) {
        if (rand > 0.8) level = Math.floor(Math.random() * 3) + recencyBoost;
      } else {
        if (rand > 0.3) {
          level = Math.floor(Math.random() * 4) + recencyBoost + 1;
        }
      }
      col.push(Math.min(4, level)); 
    }
    data.push(col);
  }
  return data;
};

const heatColors = ['bg-[#111111]', 'bg-[#0a3a3a]', 'bg-[#006666]', 'bg-[#00aaaa]', 'bg-[#00d9ff]'];

const TEXTS = [
  'Last commit: 2h ago',
  'Current streak: 47 days',
  'Most active: 11pm-2am IST',
  'Favourite: TypeScript'
];

export default function GithubHeatmap() {
  const [data] = useState(generateData());
  const [revealed, setRevealed] = useState(false);
  const [textIndex, setTextIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRevealed(true);
      }
    }, { threshold: 0.2 });

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const intv = setInterval(() => {
      setTextIndex(v => (v + 1) % TEXTS.length);
    }, 2500);
    return () => clearInterval(intv);
  }, []);

  return (
    <div className="mt-8 pt-8 border-t border-white/10" ref={containerRef}>
      <div className="flex justify-between items-center mb-4">
        <h4 className="text-sm font-mono text-gray-400">Contributions_</h4>
        <a href="https://github.com/bijudamian" target="_blank" rel="noreferrer" className="text-xs font-mono text-cyan hover:underline">
          github.com/bijudamian
        </a>
      </div>
      
      <div className="flex gap-[1px] overflow-hidden">
        {data.map((col, cIdx) => (
          <div key={cIdx} className="flex flex-col gap-[1px]">
            {col.map((level, rIdx) => {
              const delay = cIdx * 10 + rIdx * 5; // Left-to-right + top-to-bottom stagger
              return (
                <div 
                  key={rIdx}
                  className={`w-[6px] h-[6px] rounded-sm transition-all duration-300 ease-out ${revealed ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
                  style={{ 
                    transitionDelay: `${delay}ms`,
                    backgroundColor: level === 0 ? '#111' : 
                                     level === 1 ? '#0a3a3a' : 
                                     level === 2 ? '#006666' : 
                                     level === 3 ? '#00aaaa' : '#00d9ff'
                  }}
                  title={`Level ${level} contribution`}
                />
              )
            })}
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between font-mono text-xs text-gray-500">
        <div className="relative h-4 overflow-hidden w-full max-w-[200px]">
          {TEXTS.map((t, idx) => (
            <div 
              key={idx} 
              className={`absolute top-0 left-0 transition-transform duration-500 ${idx === textIndex ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}
            >
              &gt; {t}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-1">
          Less
          <div className="flex gap-[1px] mx-1">
            {heatColors.map((c, i) => (
              <div key={i} className={`w-[6px] h-[6px] rounded-sm ${c}`} />
            ))}
          </div>
          More
        </div>
      </div>
    </div>
  );
}
