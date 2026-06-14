import React, { useEffect, useState } from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import Work from './components/Work';
import TechDNA from './components/TechDNA';
import About from './components/About';
import Timeline from './components/Timeline';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BootLoader from './components/BootLoader';
import HackerModeOverlay from './components/HackerModeOverlay';
import HireMeOverlay from './components/HireMeOverlay';
import ScrollIndicator from './components/ScrollIndicator';
import LanguageSwitcher from './components/LanguageSwitcher';
import NeonRoot from './components/NeonRoot';
import { audio } from './lib/audio';
import { Volume2, VolumeX } from 'lucide-react';
import { LanguageProvider } from './contexts/LanguageContext';

export default function App() {
  const [muted, setMuted] = useState(true);

  // Reveal animation on scroll using Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-12');
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -50px 0px' });

    const hiddenElements = document.querySelectorAll('.reveal-on-scroll');
    hiddenElements.forEach((el) => observer.observe(el));

    return () => {
      hiddenElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const toggleMute = () => {
    const isMuted = audio.toggleMute();
    setMuted(isMuted);
    if (!isMuted) audio.playClick();
  };

  return (
    <LanguageProvider>
      <BootLoader>
        <div className="bg-[#080808] min-h-screen text-white font-sans selection:bg-cyan selection:text-black relative">
          <NeonRoot />
          <CustomCursor />
          <Navbar />
          <ScrollIndicator />
          <HackerModeOverlay />
          <HireMeOverlay />
          <LanguageSwitcher />
          
          {/* Audio Toggle */}
          <button 
            onClick={toggleMute}
            aria-label={muted ? "Unmute sounds" : "Mute sounds"}
            className="fixed bottom-6 left-6 z-[9000] p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors glass text-gray-400 hover:text-white"
            title={muted ? "Unmute sounds" : "Mute sounds"}
          >
            {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5 text-cyan" />}
          </button>

          <main>
            <Hero />
            <MarqueeStrip />
            
            <div className="reveal-on-scroll opacity-0 translate-y-12 transition-all duration-1000 ease-out">
              <Work />
            </div>
            
            <div className="reveal-on-scroll opacity-0 translate-y-12 transition-all duration-1000 ease-out delay-100">
              <TechDNA />
            </div>
            
            <div className="reveal-on-scroll opacity-0 translate-y-12 transition-all duration-1000 ease-out">
              <About />
            </div>
            
            <div className="reveal-on-scroll opacity-0 translate-y-12 transition-all duration-1000 ease-out">
              <Timeline />
            </div>
            
            <Certifications />
            
            <div className="reveal-on-scroll opacity-0 translate-y-12 transition-all duration-1000 ease-out">
              <Contact />
            </div>
          </main>

          <Footer />
        </div>
      </BootLoader>
    </LanguageProvider>
  );
}
