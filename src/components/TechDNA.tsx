import React from "react";
import { Cpu, Boxes, LayoutTemplate, Cloudy } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

const CLUSTERS = [
  {
    title: "AI / ML",
    icon: <Cpu className="w-6 h-6 text-cyan" />,
    skills: [
      "OpenAI API",
      "Hugging Face",
      "LangChain",
      "Gemini",
      "RAG Systems",
      "Python ML",
    ],
    borderGlow:
      "shadow-[0_0_30px_rgba(0,217,255,0.15)] group-hover:shadow-[0_0_50px_rgba(0,217,255,0.3)]",
    borderColor: "border-cyan/30 group-hover:border-cyan/60",
  },
  {
    title: "Full-Stack",
    icon: <Boxes className="w-6 h-6 text-violet" />,
    skills: [
      "TypeScript",
      "Next.js",
      "React",
      "Node.js",
      "Prisma",
      "Express",
      "PostgreSQL",
    ],
    borderGlow:
      "shadow-[0_0_30px_rgba(124,58,237,0.15)] group-hover:shadow-[0_0_50px_rgba(124,58,237,0.3)]",
    borderColor: "border-violet/30 group-hover:border-violet/60",
  },
  {
    title: "Product & SaaS",
    icon: <LayoutTemplate className="w-6 h-6 text-neon" />,
    skills: [
      "Stripe Checkout",
      "Firebase Auth",
      "Firestore",
      "REST APIs",
      "Zustand",
      "OAuth",
    ],
    borderGlow:
      "shadow-[0_0_30px_rgba(57,255,20,0.1)] group-hover:shadow-[0_0_50px_rgba(57,255,20,0.25)]",
    borderColor: "border-neon/30 group-hover:border-neon/60",
  },
  {
    title: "DevOps & Cloud",
    icon: <Cloudy className="w-6 h-6 text-orange-400" />,
    skills: [
      "GitHub Actions",
      "Google Cloud",
      "Vercel",
      "Docker",
      "CI / CD pipelines",
      "Bash",
    ],
    borderGlow:
      "shadow-[0_0_30px_rgba(251,146,60,0.1)] group-hover:shadow-[0_0_50px_rgba(251,146,60,0.25)]",
    borderColor: "border-orange-400/30 group-hover:border-orange-400/60",
  },
];

export default function TechDNA() {
  const { t } = useLanguage();
  return (
    <section
      id="skills"
      className="py-32 relative bg-[#0a0a0f]/50 border-y border-white/5 overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-cyan/5 rounded-full blur-[150px] -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <h2 className="text-[3rem] md:text-[5rem] font-bold tracking-tighter mb-16 leading-none" dangerouslySetInnerHTML={{__html: t('section.tech')}}>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {CLUSTERS.map((cluster, idx) => (
            <div
              key={idx}
              className={`group glass-card rounded-3xl p-8 flex flex-col gap-8 transition-all duration-500 border ${cluster.borderColor} ${cluster.borderGlow} hover:-translate-y-2`}
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                  {cluster.icon}
                </div>
                <h3 className="text-2xl font-bold tracking-tight">
                  {cluster.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {cluster.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-2 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 rounded-lg text-sm font-mono text-gray-300 hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
