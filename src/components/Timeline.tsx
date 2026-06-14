import React from "react";
import { useLanguage } from "../contexts/LanguageContext";

export default function Timeline() {
  const { t } = useLanguage();
  const timelineData = t('timeline'); // Use translated array

  return (
    <section className="py-32 relative bg-ink/30 border-y border-white/5">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <h2 className="text-[3rem] md:text-[5rem] font-bold tracking-tighter mb-24 leading-none text-center" dangerouslySetInnerHTML={{__html: t('section.timeline')}}>
        </h2>

        <div className="relative border-l border-white/10 pl-8 md:pl-16 ml-4 md:ml-8 space-y-20">
          {(timelineData || []).map((item: any, idx: number) => (
            <div key={idx} className="relative group">
              {/* Glowing dot on timeline */}
              <div
                className={`absolute -left-[37px] md:-left-[69px] top-1.5 w-4 h-4 rounded-full border-2 border-black bg-white transition-all duration-300 group-hover:scale-150 ${item.isNow ? "bg-cyan shadow-[0_0_15px_rgba(0,217,255,0.8)]" : "bg-gray-400 group-hover:bg-cyan group-hover:shadow-[0_0_15px_rgba(0,217,255,0.5)]"}`}
              />

              <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8">
                <div
                  className={`font-mono text-xl sm:text-2xl font-bold tracking-tighter shrink-0 ${item.isNow ? "text-cyan" : "text-gray-500 group-hover:text-white transition-colors duration-300"}`}
                >
                  {item.year}
                </div>
                <div className="text-xl sm:text-2xl font-light text-gray-300 leading-relaxed max-w-2xl">
                  {item.text}
                  {item.isNow && (
                    <span className="inline-block w-3 h-[1em] ml-2 bg-cyan animate-blink align-middle" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
