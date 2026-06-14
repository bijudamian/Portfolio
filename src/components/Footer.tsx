import React from "react";
import { Github, Linkedin } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/10 bg-black py-8 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="group relative">
          <span className="font-mono text-xl font-bold tracking-tighter text-gray-500 group-hover:text-cyan transition-colors cursor-default">
            &lt;BD /&gt;
          </span>
          <span className="absolute -top-8 left-0 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-cyan whitespace-nowrap bg-black px-2 py-1 border border-cyan/30 rounded">
            bijuOx_buildsthefuture
          </span>
        </div>

        <div className="text-sm font-mono text-gray-500 text-center">
          &copy; {new Date().getFullYear()} {t('footer')}
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/bijudamian"
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-white transition-colors"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com/in/bijudamian"
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-[#0077b5] transition-colors"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="https://huggingface.co/KiriTodoroki"
            target="_blank"
            rel="noreferrer"
            className="text-gray-500 hover:text-[#FFD21E] transition-colors flex items-center justify-center text-lg leading-none grayscale hover:grayscale-0"
            title="Hugging Face"
          >
            🤗
          </a>
        </div>
      </div>
    </footer>
  );
}
