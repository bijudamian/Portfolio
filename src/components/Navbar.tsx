import React, { useEffect, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [timeStr, setTimeStr] = useState('');
  const [isAvailable, setIsAvailable] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      // Convert to IST (UTC+5:30)
      const istTime = new Date(d.getTime() + (d.getTimezoneOffset() * 60000) + (330 * 60000));
      const hours = istTime.getHours();
      const mins = istTime.getMinutes();
      const secs = istTime.getSeconds();
      
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const h = hours % 12 || 12;
      const m = mins < 10 ? '0' + mins : mins;
      const s = secs < 10 ? '0' + secs : secs;
      
      setTimeStr(`${h}:${m}:${s} ${ampm} IST`);
      
      // 9am to 11pm (23:00) is green/available. Else amber/coding
      if (hours >= 9 && hours < 23) {
        setIsAvailable(true);
      } else {
        setIsAvailable(false);
      }
    };
    updateTime();
    const interv = setInterval(updateTime, 1000);
    return () => clearInterval(interv);
  }, []);

  return (
    <div className="fixed top-0 w-full z-50 p-4 md:p-6 pointer-events-none">
      <nav
        className={`pointer-events-auto max-w-7xl mx-auto px-6 py-3 flex items-center justify-between transition-all duration-300 ${scrolled ? "glass-card rounded-2xl" : "bg-transparent"}`}
      >
        <a
          href="#"
          className="font-mono text-xl font-bold tracking-tighter group relative"
        >
          <span className="text-white group-hover:text-cyan transition-colors">
            &lt;BD /&gt;
          </span>
          <span className="absolute -bottom-6 left-0 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-cyan whitespace-nowrap">
            bijuOx_buildsthefuture
          </span>
        </a>

        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <a
            href="#work"
            className="text-gray-300 hover:text-white transition-colors"
          >
            {t('nav.work')}
          </a>
          <a
            href="#skills"
            className="text-gray-300 hover:text-white transition-colors"
          >
            {t('nav.skills')}
          </a>
          <a
            href="#about"
            className="text-gray-300 hover:text-white transition-colors"
          >
            {t('nav.about')}
          </a>
          <a
            href="#certs"
            className="text-gray-300 hover:text-white transition-colors"
          >
            {t('nav.certs')}
          </a>
          <a
            href="#contact"
            className="text-gray-300 hover:text-white transition-colors"
          >
            {t('nav.contact')}
          </a>
        </div>

        <div className="group relative flex flex-col items-end">
          <div className="flex items-center space-x-3 text-xs md:text-sm font-mono bg-white/5 px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)] cursor-default">
            <div className={`w-2 h-2 rounded-full animate-blink ${isAvailable ? 'bg-[#39ff14] shadow-[0_0_8px_#39ff14]' : 'bg-yellow-500 shadow-[0_0_8px_orange]'}`} />
            <span className="text-gray-200 hidden sm:inline text-xs">
              {timeStr} <span className="opacity-40">|</span> {isAvailable ? t('nav.available') : t('nav.coding')}
            </span>
            <span className="text-gray-200 sm:hidden">
              {isAvailable ? t('nav.available') : t('nav.coding')}
            </span>
          </div>
          
          <div className="absolute top-12 right-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-black/80 backdrop-blur-md border border-white/10 rounded-md px-3 py-2 text-xs font-mono text-gray-300 whitespace-nowrap">
            Chennai, India - IST - [full time]
          </div>
        </div>
      </nav>
    </div>
  );
}
