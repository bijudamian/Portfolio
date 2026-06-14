import React, { useState } from "react";
import { ArrowUpRight, Github, ExternalLink, Code2 } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

const LIVE_PROJECTS = [
  {
    title: "ReLife: Smart Financial Planning",
    description: "Achieve Financial Independence and Retire Early (FIRE) with our AI-powered tools and expert guidance.",
    tags: ["React", "AI", "Finance"],
    live: "https://v0-re-life-jyhdyytcejw.vercel.app/",
    hasLive: true,
    colSpan: "md:col-span-2 lg:col-span-2",
  },
  {
    title: "Agentic CRM",
    description: "AI-powered CRM with autonomous agentic workflows. Next.js + Firebase SaaS.",
    tags: ["Next.js", "Firebase", "AI Agents", "SaaS"],
    live: "https://crm-murex-zeta.vercel.app",
    github: "https://github.com/bijudamian/Agentic-CRM",
    hasLive: true,
    colSpan: "md:col-span-1 lg:col-span-1",
  },
  {
    title: "SkillStacks",
    description: "Premium SaaS playbook platform. Stop Learning, Start Executing.",
    tags: ["React", "Firebase", "Stripe Checkout"],
    live: "https://skill-stacks.vercel.app",
    github: "https://github.com/bijudamian/SkillStacks",
    hasLive: true,
    colSpan: "md:col-span-1 lg:col-span-1",
  },
  {
    title: "KidsBank",
    description: "Interactive financial literacy game for kids (saving, spending, investing).",
    tags: ["TypeScript", "React", "Vite"],
    live: "https://v0-kids-bank-fpypkxixzgy.vercel.app/",
    github: "https://github.com/bijudamian/KidsBank",
    hasLive: true,
    colSpan: "md:col-span-1 lg:col-span-1",
  },
  {
    title: "Mileage Predictor AI",
    description: "ML app predicting vehicle mileage from Indian city traffic using Random Forest.",
    tags: ["Python", "FastAPI", "React", "Scikit", "ML"],
    live: "https://mileage-dashboard.vercel.app",
    github: "https://github.com/bijudamian/mileage-dashboard",
    hasLive: true,
    colSpan: "md:col-span-1 lg:col-span-1",
  },
];

const OPEN_SOURCE_PROJECTS = [
  {
    title: "MAI",
    description: "Unified multi-model AI chat interface for GPT-4 + Claude + Gemini.",
    tags: ["Next.js", "Prisma", "PostgreSQL", "GitHub OAuth", "Streaming"],
    github: "https://github.com/bijudamian/MAI",
    colSpan: "md:col-span-2 lg:col-span-2",
  },
  {
    title: "AI Chatbots",
    description: "RAG-based chatbots for historical data using LangChain & NLP.",
    tags: ["LangChain", "Gemini", "RAG", "NLP"],
    github: "https://github.com/bijudamian/AI_Chatbots",
    colSpan: "md:col-span-1 lg:col-span-1",
  }
];

const ProjectCard: React.FC<{ proj: any; idx: number }> = ({ proj, idx }) => {
  const borderColors = ['border-l-cyan', 'border-l-violet', 'border-l-neon', 'border-l-orange-500', 'border-l-pink-500', 'border-l-teal-400'];
  const borderColorClass = borderColors[idx % borderColors.length];
  const textColors = ['text-cyan', 'text-violet', 'text-neon', 'text-orange-500', 'text-pink-500', 'text-teal-400'];
  const textColorClass = textColors[idx % textColors.length];

  return (
    <div
      className={`relative glass bg-[#050505] rounded-3xl p-6 md:p-8 border-l-4 ${borderColorClass} flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] hover:border-r hover:border-y hover:border-cyan/30 ${proj.colSpan} group border-y border-r border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both`}
      style={{ animationDelay: `${(idx % 6) * 100}ms` }}
    >
      {/* Clickable Overlay covering the entire card */}
      <a 
        href={proj.live || proj.github} 
        target="_blank" 
        rel="noreferrer" 
        className="absolute inset-0 z-0 rounded-3xl" 
        aria-label={`View ${proj.title}`} 
      />
      
      {/* Top row: tags + links */}
      <div className="flex justify-between items-start mb-6 relative z-10 pointer-events-none">
        <span className={`text-xs font-mono font-bold tracking-wider uppercase ${textColorClass} bg-white/5 px-3 py-1 rounded-full border border-white/5`}>
          {proj.tags[0]}
        </span>
        <div className="flex items-center gap-3 pointer-events-auto">
          {proj.hasLive && (
            <span className="bg-cyan-500/10 text-cyan-400 px-2.5 py-1 rounded-sm text-[10px] font-mono font-bold flex items-center gap-1.5 border border-cyan-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse-soft shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
              LIVE
            </span>
          )}
          {proj.github && (
            <a
              href={proj.github}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 rounded-full hover:bg-white/10 transition-colors z-20 relative bg-white/5 border border-white/10"
              title="View Source on GitHub"
            >
              <Github className="w-4 h-4 text-gray-400 hover:text-white transition-colors" />
            </a>
          )}
          <a
            href={proj.live || proj.github}
            target="_blank"
            rel="noreferrer"
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors z-20 relative bg-white/5 border border-white/10 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/30"
            title="Visit Project"
          >
            <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-cyan-400 transition-colors" />
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 pointer-events-none flex-grow flex flex-col">
        <h3 className="font-bold text-2xl md:text-3xl mb-3 text-white group-hover:text-cyan-400 transition-colors drop-shadow-md">{proj.title}</h3>
        <p className="text-sm md:text-base text-gray-400 mb-8 flex-grow leading-relaxed max-w-[90%]">{proj.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {proj.tags.slice(1).map((tag: string, tIdx: number) => (
            <span
              key={tIdx}
              className="text-[11px] px-2.5 py-1 bg-[#111] border border-white/10 text-gray-400 rounded-md font-mono"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default function Work() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'live' | 'opensource'>('live');

  return (
    <section id="work" className="py-32 relative bg-black">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <h2 className="text-[3rem] md:text-[5rem] font-bold tracking-tighter leading-none" dangerouslySetInnerHTML={{__html: t('section.work')}}>
          </h2>

          <div className="flex items-center gap-2 p-1.5 bg-white/5 border border-white/10 rounded-full w-max overflow-x-auto max-w-full hidden-scrollbar backdrop-blur-md">
            <button
              onClick={() => setActiveTab('live')}
              className={`flex items-center gap-2.5 px-6 py-3 rounded-full font-mono text-sm uppercase tracking-wider transition-all duration-300 shrink-0 ${
                activeTab === 'live' 
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.2)]' 
                  : 'text-gray-400 hover:text-white hover:bg-white/10 border border-transparent'
              }`}
            >
              <ExternalLink className="w-4 h-4" />
              Live Apps
            </button>
            <button
              onClick={() => setActiveTab('opensource')}
              className={`flex items-center gap-2.5 px-6 py-3 rounded-full font-mono text-sm uppercase tracking-wider transition-all duration-300 shrink-0 ${
                activeTab === 'opensource' 
                  ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.2)]' 
                  : 'text-gray-400 hover:text-white hover:bg-white/10 border border-transparent'
              }`}
            >
              <Code2 className="w-4 h-4" />
              Open Source
            </button>
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="relative min-h-[500px]">
          {activeTab === 'live' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {LIVE_PROJECTS.map((proj, idx) => (
                <ProjectCard key={proj.title} proj={proj} idx={idx} />
              ))}
            </div>
          )}
          
          {activeTab === 'opensource' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {OPEN_SOURCE_PROJECTS.map((proj, idx) => (
                <ProjectCard key={proj.title} proj={proj} idx={idx + LIVE_PROJECTS.length} />
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
