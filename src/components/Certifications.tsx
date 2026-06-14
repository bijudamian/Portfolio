import React, { useEffect, useState, useRef } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Cloud, Cpu, MessageSquareCode, Boxes, Smartphone, Terminal, Network } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const CERTS = [
  {
    title: "IBM Cloud Essentials V3",
    issuer: "Cognitive Class (IBM)",
    date: "Issued Dec 2024",
    skills: [],
    certLink: "https://courses.cognitiveclass.ai/certificates/fed0fda1676b42c58bb3da328a0f6e00",
    url: "https://image.thum.io/get/https://courses.cognitiveclass.ai/certificates/fed0fda1676b42c58bb3da328a0f6e00",
    Icon: Cloud,
    color: "text-cyan-400",
    glow: "rgba(34, 211, 238, 0.6)",
    hoverClass: "hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]",
    textHover: "group-hover:text-cyan-400",
    btnHover: "group-hover:bg-cyan-400 group-hover:border-cyan-400",
    dotColor: "bg-cyan-400"
  },
  {
    title: "Introduction to Quantum Computing",
    issuer: "Cognitive Class (IBM)",
    date: "Issued Dec 2024",
    skills: [],
    certLink: "https://courses.cognitiveclass.ai/certificates/74e5b6b128544f14830304fd8c12aa6e",
    url: "https://image.thum.io/get/https://courses.cognitiveclass.ai/certificates/74e5b6b128544f14830304fd8c12aa6e",
    Icon: Cpu,
    color: "text-violet-400",
    glow: "rgba(167, 139, 250, 0.6)",
    hoverClass: "hover:border-violet-400 hover:shadow-[0_0_30px_rgba(167,139,250,0.25)]",
    textHover: "group-hover:text-violet-400",
    btnHover: "group-hover:bg-violet-400 group-hover:border-violet-400",
    dotColor: "bg-violet-400"
  },
  {
    title: "Build Your Own Chatbot",
    issuer: "Cognitive Class (IBM)",
    date: "Issued Dec 2024",
    skills: ["Advanced Automation", "AI-Driven Full-Stack"],
    certLink: "https://courses.cognitiveclass.ai/certificates/ceb4ee41371745fb889b5ec21bb601da",
    url: "https://image.thum.io/get/https://courses.cognitiveclass.ai/certificates/ceb4ee41371745fb889b5ec21bb601da",
    Icon: MessageSquareCode,
    color: "text-green-400",
    glow: "rgba(74, 222, 128, 0.6)",
    hoverClass: "hover:border-green-400 hover:shadow-[0_0_30px_rgba(74,222,128,0.25)]",
    textHover: "group-hover:text-green-400",
    btnHover: "group-hover:bg-green-400 group-hover:border-green-400",
    dotColor: "bg-green-400"
  },
  {
    title: "Getting started with Microservices with Istio",
    issuer: "Cognitive Class (IBM)",
    date: "Issued Dec 2024",
    skills: [],
    certLink: "https://courses.cognitiveclass.ai/certificates/310e1f89aeac467884cf07e38e911793",
    url: "https://image.thum.io/get/https://courses.cognitiveclass.ai/certificates/310e1f89aeac467884cf07e38e911793",
    Icon: Boxes,
    color: "text-orange-400",
    glow: "rgba(251, 146, 60, 0.6)",
    hoverClass: "hover:border-orange-400 hover:shadow-[0_0_30px_rgba(251,146,60,0.25)]",
    textHover: "group-hover:text-orange-400",
    btnHover: "group-hover:bg-orange-400 group-hover:border-orange-400",
    dotColor: "bg-orange-400"
  },
  {
    title: "Build Swift Mobile Apps with Watson AI",
    issuer: "Cognitive Class (IBM)",
    date: "Issued Dec 2024",
    skills: ["Mobile Application Development"],
    certLink: "https://courses.cognitiveclass.ai/certificates/7cab5706744d4397a5a5c3a205d0cc45",
    url: "https://image.thum.io/get/https://courses.cognitiveclass.ai/certificates/7cab5706744d4397a5a5c3a205d0cc45",
    Icon: Smartphone,
    color: "text-pink-400",
    glow: "rgba(244, 114, 182, 0.6)",
    hoverClass: "hover:border-pink-400 hover:shadow-[0_0_30px_rgba(244,114,182,0.25)]",
    textHover: "group-hover:text-pink-400",
    btnHover: "group-hover:bg-pink-400 group-hover:border-pink-400",
    dotColor: "bg-pink-400"
  },
  {
    title: "Python (Basic)",
    issuer: "HackerRank",
    date: "Verified",
    skills: ["Python"],
    certLink: "https://www.hackerrank.com/certificates/d7dd408832a9",
    url: "https://image.thum.io/get/https://www.hackerrank.com/certificates/d7dd408832a9",
    Icon: Terminal,
    color: "text-yellow-400",
    glow: "rgba(250, 204, 21, 0.6)",
    hoverClass: "hover:border-yellow-400 hover:shadow-[0_0_30px_rgba(250,204,21,0.25)]",
    textHover: "group-hover:text-yellow-400",
    btnHover: "group-hover:bg-yellow-400 group-hover:border-yellow-400",
    dotColor: "bg-yellow-400"
  },
  {
    title: "REST API (Intermediate)",
    issuer: "HackerRank",
    date: "Verified",
    skills: ["REST API"],
    certLink: "https://www.hackerrank.com/certificates/8016b34a7b36",
    url: "https://image.thum.io/get/https://www.hackerrank.com/certificates/8016b34a7b36",
    Icon: Network,
    color: "text-blue-400",
    glow: "rgba(96, 165, 250, 0.6)",
    hoverClass: "hover:border-blue-400 hover:shadow-[0_0_30px_rgba(96,165,250,0.25)]",
    textHover: "group-hover:text-blue-400",
    btnHover: "group-hover:bg-blue-400 group-hover:border-blue-400",
    dotColor: "bg-blue-400"
  }
];

export default function Certifications() {
  const { t } = useLanguage();
  const [revealed, setRevealed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const [hoveredCert, setHoveredCert] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRevealed(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    // Prevent the tooltip from going off-screen
    const tooltipWidth = 320;
    const tooltipHeight = 200;
    const offset = 20;

    let x = e.clientX + offset;
    let y = e.clientY + offset;

    if (x + tooltipWidth > window.innerWidth) {
      x = e.clientX - tooltipWidth - offset;
    }
    
    if (y + tooltipHeight > window.innerHeight) {
      y = e.clientY - tooltipHeight - offset;
    }

    setMousePos({ x, y });
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="certs" className="py-32 relative bg-black">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none mix-blend-screen" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-cyan/5 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />

      {/* Floating Hover Preview */}
      {hoveredCert !== null && (
        <div 
          className="fixed z-[9999] pointer-events-none rounded-xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-white/20 bg-[#050505] flex flex-col justify-center items-center text-center transition-opacity duration-200"
          style={{ 
            left: mousePos.x, 
            top: mousePos.y,
            width: '320px',
            height: '240px',
            background: 'linear-gradient(135deg, rgba(20,20,20,0.9) 0%, rgba(5,5,5,0.95) 100%)'
          }}
        >
          <div className="absolute inset-0 bg-dot-pattern opacity-10 mix-blend-screen" />
          <img 
            src={CERTS[hoveredCert].url} 
            alt="Certificate Preview" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain filter drop-shadow-2xl relative z-10 p-2 rounded-lg" 
            onError={(e) => {
              // If it fails, at least show the text fallback again but keep trying
              e.currentTarget.style.display = 'none';
              const nextSibling = e.currentTarget.nextElementSibling as HTMLElement;
              if (nextSibling) {
                nextSibling.style.opacity = '1';
                nextSibling.className = nextSibling.className.replace('opacity-0 hover:opacity-100', 'opacity-100');
              }
            }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center relative z-10 w-full h-full p-6 opacity-0 hover:opacity-100 transition-opacity bg-black/60 rounded-xl backdrop-blur-sm">
            <h4 className="text-xl font-bold text-white mb-2">{CERTS[hoveredCert].title}</h4>
            <p className="text-sm text-gray-400 font-mono tracking-widest uppercase">{CERTS[hoveredCert].issuer}</p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10" ref={ref}>
        <div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 transition-all duration-1000 ease-out ${revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div>
            <div className="text-cyan font-mono text-sm tracking-widest uppercase mb-4" style={{ fontVariant: 'small-caps' }}>
              {t('section.certsLabel')}
            </div>
            <h2 className="text-[3rem] md:text-[4rem] lg:text-[5rem] font-bold tracking-tighter leading-none mb-4 text-white">
              {t('section.certsTitle')}
            </h2>
            <p className="text-lg md:text-xl font-mono text-gray-400 max-w-2xl">
              {t('section.certsSub')}
            </p>
          </div>
          
          {/* Navigation Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <button 
              onClick={() => scroll('left')}
              aria-label="Scroll left"
              className="w-12 h-12 rounded-full border border-white/10 glass flex items-center justify-center text-white hover:border-cyan hover:text-cyan transition-colors group"
            >
              <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <button 
              onClick={() => scroll('right')}
              aria-label="Scroll right"
              className="w-12 h-12 rounded-full border border-white/10 glass flex items-center justify-center text-white hover:border-cyan hover:text-cyan transition-colors group"
            >
              <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div 
          ref={scrollRef}
          className={`flex overflow-x-auto gap-6 sm:gap-8 pb-16 pt-8 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-6 px-6 md:-mx-12 md:px-12 transition-all duration-1000 ease-out delay-200 ${revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
        >
          {CERTS.map((cert, i) => (
            <a 
              href={cert.certLink} 
              target="_blank" 
              rel="noreferrer"
              key={i}
              onMouseEnter={() => setHoveredCert(i)}
              onMouseLeave={() => setHoveredCert(null)}
              onMouseMove={handleMouseMove}
              className={`group relative flex-shrink-0 w-[280px] sm:w-[360px] md:w-[400px] snap-center rounded-3xl overflow-hidden glass bg-[#050505] border border-white/10 transition-all duration-500 hover:-translate-y-4 hover:scale-[1.02] flex flex-col cursor-pointer ${cert.hoverClass}`}
            >
              {/* Abstract Visual Section */}
              <div className="h-[200px] sm:h-[240px] w-full relative overflow-hidden bg-[#030303] border-b border-white/10 flex items-center justify-center transition-colors duration-500 group-hover:bg-[#0a0a0f]">
                {/* Tech grid background */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
                
                {/* Glowing Icon */}
                <div className="relative z-10 p-6 rounded-2xl bg-white/[0.02] border border-white/5 shadow-2xl group-hover:scale-110 transition-transform duration-700 ease-out">
                  <cert.Icon 
                    className={`w-16 h-16 ${cert.color}`} 
                    style={{ filter: `drop-shadow(0 0 20px ${cert.glow})` }}
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none" />
                
                {/* Issuer Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/10 text-xs font-mono text-gray-300 flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full animate-pulse-soft ${cert.dotColor}`} />
                  {cert.issuer}
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 md:p-8 flex flex-col flex-1 relative z-10 bg-[#080808]">
                <h3 className={`text-white font-bold text-xl mb-2 line-clamp-2 leading-tight transition-colors ${cert.textHover}`}>
                  {cert.title}
                </h3>
                <div className="text-gray-500 font-mono text-sm mb-6 flex items-center gap-2">
                  <span>{cert.date}</span>
                </div>
                
                <div className="flex flex-wrap items-center gap-2 mt-auto pt-4 border-t border-white/5">
                  {cert.skills.length > 0 ? (
                    cert.skills.map((s, sIdx) => (
                      <span key={sIdx} className="px-2.5 py-1 bg-white/5 border border-white/10 text-gray-300 text-xs font-mono rounded-md whitespace-nowrap">
                        {s}
                      </span>
                    ))
                  ) : (
                    <span className="px-2.5 py-1 bg-transparent text-gray-600 text-xs font-mono rounded-md whitespace-nowrap flex items-center gap-1">
                      Verified Credential
                    </span>
                  )}
                  <div className={`ml-auto w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-500 group-hover:text-black transition-all ${cert.btnHover}`}>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className={`mt-8 text-center text-sm font-mono text-gray-500 transition-all duration-1000 ease-out ${revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '400ms' }}>
          {t('certs.footer')} · <a href="https://linkedin.com/in/bijudamian" target="_blank" rel="noreferrer" className="text-cyan hover:underline hover:text-white transition-colors">linkedin.com/in/bijudamian</a>
        </div>
      </div>
    </section>
  );
}
