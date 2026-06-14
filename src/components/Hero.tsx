import React, { useState, useEffect } from "react";
import MagneticButton from "./MagneticButton";
import { useLanguage } from "../contexts/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();
  const TYPE_STRINGS = t('hero.types');
  const [typeLabel, setTypeLabel] = useState("");
  const [currentStringIndex, setCurrentStringIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const handleType = () => {
      // Ensure we have strings and the index is valid
      const currentArray = Array.isArray(TYPE_STRINGS) ? TYPE_STRINGS : [TYPE_STRINGS];
      const validIndex = currentStringIndex % currentArray.length;
      const currentString = currentArray[validIndex] || "";

      if (isDeleting) {
        setTypeLabel(currentString.substring(0, typeLabel.length - 1));
        setTypingSpeed(40); // Faster delete
      } else {
        setTypeLabel(currentString.substring(0, typeLabel.length + 1));
        setTypingSpeed(100); // Normal type
      }

      if (!isDeleting && typeLabel === currentString) {
        // Pause at end of string
        setTypingSpeed(2000);
        setIsDeleting(true);
      } else if (isDeleting && typeLabel === "") {
        setIsDeleting(false);
        setCurrentStringIndex((prev) => (prev + 1) % currentArray.length);
        setTypingSpeed(500); // Pause before typing next
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [typeLabel, isDeleting, currentStringIndex, typingSpeed, TYPE_STRINGS]);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background grain */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
        }}
      ></div>
      <div className="absolute inset-0 bg-dot-pattern pointer-events-none opacity-40 mix-blend-screen"></div>

      {/* Subtle glowing orb */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left Col */}
        <div className="flex flex-col items-start gap-4">
          <div className="px-3 py-1 border border-white/10 rounded-full text-xs font-mono text-gray-400 bg-white/5 tracking-wider uppercase">
            {t('hero.tags')}
          </div>

          <div className="flex flex-col -gap-4">
            <h1 className="text-[5rem] md:text-[8rem] lg:text-[8.5rem] font-bold leading-[0.85] tracking-tighter text-white">
              {t('name.first') || 'BIJU'}
            </h1>
            <h1 className="text-[5rem] md:text-[8rem] lg:text-[8.5rem] font-bold leading-[0.85] tracking-tighter text-cyan drop-shadow-[0_0_20px_rgba(0,217,255,0.3)]">
              {t('name.last') || 'DAMIAN'}
            </h1>
          </div>

          <div className="h-12 mt-4">
            <p className="text-xl md:text-2xl font-mono text-gray-300">
              {typeLabel}
              <span className="inline-block w-3 h-[1.1em] ml-1 bg-cyan animate-blink align-middle"></span>
            </p>
          </div>

          <div className="flex flex-wrap gap-4 mt-8">
            <MagneticButton
              as="a"
              href="#work"
              className="bg-white text-black px-6 py-3 rounded-full font-bold text-sm hover:bg-cyan hover:text-black transition-colors"
            >
              {t('hero.workBtn')}
            </MagneticButton>
            <MagneticButton
              as="a"
              href="https://github.com/bijudamian"
              target="_blank"
              rel="noreferrer"
              className="border border-white/20 px-6 py-3 rounded-full font-bold text-sm hover:border-cyan flex items-center gap-2 transition-colors"
            >
              GitHub ↗
            </MagneticButton>
            <MagneticButton
              as="a"
              href="https://huggingface.co/KiriTodoroki"
              target="_blank"
              rel="noreferrer"
              className="border border-white/20 px-6 py-3 rounded-full font-bold text-sm hover:border-yellow-400 hover:text-yellow-400 flex items-center gap-2 transition-colors"
            >
              🤗 HuggingFace ↗
            </MagneticButton>
          </div>

        </div>

        {/* Right Col: Terminal window */}
        <div className="w-full max-w-lg lg:ml-auto">
          <div className="rounded-3xl border border-white/10 glass bg-[#0a0a0f] p-6 font-mono text-sm overflow-hidden relative">
            <div className="flex space-x-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
            </div>
            <div className="space-y-1">
              <div>
                <span className="text-violet">$</span>{" "}
                <span className="text-white">{t('hero.term.whoami')}</span>
                <span className="opacity-50">
                  {" "}→ bijudamian // {t('about.loc')}
                </span>
              </div>
              <div>
                <span className="text-violet">$</span>{" "}
                <span className="text-white">{t('hero.term.stack')}</span>
                <span className="opacity-50">
                  {" "}→ TS · Next.js · Python · PyTorch · HuggingFace · Vector DBs
                </span>
              </div>
              <div>
                <span className="text-violet">$</span>{" "}
                <span className="text-white">{t('hero.term.current')}</span>
                <span className="opacity-50"> {t('hero.term.building')}</span>
              </div>
              <div>
                <span className="text-violet">$</span>{" "}
                <span className="text-white">{t('hero.term.proj')}</span>
                <span className="opacity-50">
                  {" "}{t('hero.term.projCnt')}
                </span>
              </div>
              <div>
                <span className="text-violet">$</span>{" "}
                <span className="text-white">{t('hero.term.status')}</span>{" "}
                <span className="text-neon drop-shadow-[0_0_8px_rgba(57,255,20,0.4)]">
                  {t('hero.term.open')}
                </span>
              </div>
              <div className="mt-2 text-cyan font-bold animate-pulse-soft">
                _
              </div>
            </div>
            <div className="absolute bottom-4 right-4 opacity-10 font-bold text-6xl tracking-tighter">
              bijuOx
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
