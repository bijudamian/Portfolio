import React from "react";

const MARQUEE_ITEMS = [
  "Next.js",
  "TypeScript",
  "LangChain",
  "500+ SkillStacks Users",
  "GPT-4 × Claude × Gemini",
  "Hugging Face 🤗",
  "Firebase",
  "Stripe",
  "Freelance",
  "React",
  "Python",
  "FastAPI",
  "Prisma",
];

export default function MarqueeStrip() {
  return (
    <div className="w-full py-6 bg-black border-y border-white/10 overflow-hidden relative flex">
      {/* Absolute gradients for smooth fade on edges */}
      <div className="absolute top-0 left-0 bottom-0 w-16 md:w-32 z-10 bg-gradient-to-r from-black to-transparent"></div>
      <div className="absolute top-0 right-0 bottom-0 w-16 md:w-32 z-10 bg-gradient-to-l from-black to-transparent"></div>

      <div className="flex w-max animate-marquee whitespace-nowrap">
        {/* We map twice for seamless loop */}
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div key={idx} className="flex items-center mx-4 md:mx-8">
            <span className="font-mono text-sm md:text-base font-bold text-gray-400 uppercase tracking-widest">
              {item}
            </span>
            <div className="mx-4 md:mx-8 w-2 h-2 rotate-45 bg-cyan shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
