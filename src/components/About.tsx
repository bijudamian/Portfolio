import React from "react";
import GithubHeatmap from "./GithubHeatmap";
import { useLanguage } from "../contexts/LanguageContext";

export default function About() {
  const { t } = useLanguage();
  const stats = t('about.stats') || [];
  const tags = t('about.tags') || [];

  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left Col */}
        <div className="lg:col-span-5 w-full">
          <div className="glass-card rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden bg-grid-pattern shadow-2xl border-white/10 group group-hover:border-white/20 transition-all duration-500 hover:-translate-y-2">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-0" />

            <div className="relative z-10 flex flex-col h-full justify-between min-h-[400px]">
              <div>
                <h3 className="font-mono text-cyan text-xl md:text-2xl mb-2">
                  @bijuOx
                </h3>
                <div className="text-[8rem] md:text-[10rem] font-bold leading-none tracking-tighter text-white/90 drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                  BD
                </div>
                <div className="flex items-center gap-2 mt-4 text-gray-400 font-mono text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse"></div>
                  {t('about.loc')}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border-t border-white/10 pt-8 mt-12 mb-8">
                <div className="flex flex-col gap-1 p-2">
                  <span className="text-3xl font-bold text-white tracking-tight">
                    8
                  </span>
                  <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                    {stats[0] || 'Projects Shipped'}
                  </span>
                </div>
                <div className="flex flex-col gap-1 p-2 sm:border-l sm:border-white/10">
                  <span className="text-3xl font-bold text-white tracking-tight">
                    500+
                  </span>
                  <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                    {stats[1] || 'SkillStacks Users'}
                  </span>
                </div>
                <div className="flex flex-col gap-1 p-2 sm:border-l sm:border-white/10">
                  <span className="text-3xl font-bold text-white tracking-tight">
                    3
                  </span>
                  <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                    {stats[2] || 'RAG Pipelines'}
                  </span>
                </div>
              </div>
              <GithubHeatmap />
            </div>
          </div>
        </div>

        {/* Right Col */}
        <div className="lg:col-span-7 flex flex-col justify-center gap-8">
          <h2 className="text-[3rem] md:text-[5rem] font-bold tracking-tighter leading-none mb-4" dangerouslySetInnerHTML={{__html: t('section.about')}}>
          </h2>

          <div className="space-y-8 text-xl md:text-2xl text-gray-300 font-light leading-relaxed">
            <p dangerouslySetInnerHTML={{__html: t('about.p1')}}></p>
            <p dangerouslySetInnerHTML={{__html: t('about.p2')}}></p>
          </div>

          <div className="flex flex-wrap gap-4 mt-8 pt-8 border-t border-white/10">
            {tags.map((tag: string, index: number) => (
              <span key={index} className="px-4 py-2 border border-white/10 rounded-full text-sm font-mono text-gray-400 bg-white/5 uppercase tracking-widest">
                {tag}
              </span>
            ))}
            <span className="px-4 py-2 border border-white/10 rounded-full text-sm font-mono text-gray-400 bg-white/5 uppercase tracking-widest">
                PyTorch
            </span>
             <span className="px-4 py-2 border border-white/10 rounded-full text-sm font-mono text-gray-400 bg-white/5 uppercase tracking-widest">
                HuggingFace
            </span>
             <span className="px-4 py-2 border border-white/10 rounded-full text-sm font-mono text-gray-400 bg-white/5 uppercase tracking-widest">
                Vector DBs
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
