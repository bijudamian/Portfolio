import React, { useState, useEffect } from 'react';
import { Github, Linkedin, MapPin, Mail } from 'lucide-react';
import { audio } from '../lib/audio';
import { useLanguage } from '../contexts/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Job Opportunity',
    message: ''
  });
  const [status, setStatus] = useState<'' | 'success' | 'error' | 'sending'>('');
  const [hoverText, setHoverText] = useState('Submit');

  const MAX_CHARS = 500;

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).emailjs) {
      (window as any).emailjs.init({
        publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      });
    }
  }, []);

  const handleHover = () => {
    audio.playHover();
    let current = 0;
    const target = 'send_message()';
    const interval = setInterval(() => {
      setHoverText(target.substring(0, current + 1));
      current++;
      if (current >= target.length) clearInterval(interval);
    }, 50);
  };

  const handleLeave = () => {
    setHoverText('Submit');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setStatus('sending');
    audio.playClick();
    
    if (typeof window !== 'undefined' && (window as any).emailjs) {
      (window as any).emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          reply_to: formData.email,
          subject: formData.subject,
          message: formData.message,
        }
      ).then(() => {
        setStatus('success');
        audio.playSuccess();
        setFormData({ name: '', email: '', subject: 'Job Opportunity', message: '' });
      }).catch((err: any) => {
        console.error('Email error:', err);
        setStatus('error');
      });
    } else {
      // Fallback
      setTimeout(() => {
        setStatus('success');
        audio.playSuccess();
        setFormData({ name: '', email: '', subject: 'Job Opportunity', message: '' });
      }, 1000);
    }
  };

  return (
    <section id="contact" className="py-32 relative min-h-screen flex flex-col justify-center">
      <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-violet/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mt-20">
        
        <div>
          <h2 className="text-[4rem] md:text-[6rem] lg:text-[8rem] font-bold tracking-tighter leading-none mb-4 text-white drop-shadow-[0_0_40px_rgba(255,255,255,0.1)]">
            {t('contact.title1')}
          </h2>
          <p className="text-2xl md:text-3xl font-mono text-cyan mb-12">
            {t('contact.title2')}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mb-12">
            {/* GitHub Card */}
            <a href="https://github.com/bijudamian" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl glass bg-[rgba(255,255,255,0.02)] border border-white/5 hover:border-white/20 transition-all group" onMouseEnter={() => audio.playHover()}>
              <div className="w-10 h-10 shrink-0 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white transition-colors">
                <Github className="w-5 h-5 text-white group-hover:text-black transition-colors" />
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-xs text-gray-500 font-medium">GitHub</span>
                <span className="font-mono text-sm text-gray-300 group-hover:text-white truncate">bijudamian</span>
              </div>
            </a>

            {/* LinkedIn Card */}
            <a href="https://linkedin.com/in/bijudamian" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl glass bg-[rgba(255,255,255,0.02)] border border-white/5 hover:border-[#0077b5]/50 hover:shadow-[0_0_15px_rgba(0,119,181,0.2)] transition-all group" onMouseEnter={() => audio.playHover()}>
              <div className="w-10 h-10 shrink-0 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#0077b5] transition-colors">
                <Linkedin className="w-5 h-5 text-white transition-colors" />
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-xs text-gray-500 font-medium">LinkedIn</span>
                <span className="font-mono text-sm text-gray-300 group-hover:text-white truncate">in/biju-damian</span>
              </div>
            </a>

            {/* HuggingFace Card */}
            <a href="https://huggingface.co/KiriTodoroki" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl glass bg-[rgba(255,255,255,0.02)] border border-white/5 hover:border-[#ffcc4d]/50 hover:shadow-[0_0_15px_rgba(255,204,77,0.2)] transition-all group" onMouseEnter={() => audio.playHover()}>
              <div className="w-10 h-10 shrink-0 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#ffcc4d] transition-colors">
                <span className="text-xl leading-none">🤗</span>
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-xs text-gray-500 font-medium">HuggingFace</span>
                <span className="font-mono text-sm text-gray-300 group-hover:text-white truncate">KiriTodoroki</span>
              </div>
            </a>

            {/* Email Card */}
            <a href="mailto:bijucoder@gmail.com" className="flex items-center gap-4 p-4 rounded-xl glass bg-[rgba(255,255,255,0.02)] border border-white/5 hover:border-red-500/50 hover:shadow-[0_0_15px_rgba(239,68,68,0.2)] transition-all group" onMouseEnter={() => audio.playHover()}>
              <div className="w-10 h-10 shrink-0 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-red-500 transition-colors">
                <Mail className="w-5 h-5 text-white transition-colors" />
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-xs text-gray-500 font-medium">{t('contact.labels.emailCard') || 'Email'}</span>
                <span className="font-mono text-sm text-gray-300 group-hover:text-white truncate">bijucoder@gmail.com</span>
              </div>
            </a>

            {/* Hugging Face Card */}
            <a href="https://huggingface.co/bijuox" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl glass bg-[rgba(255,255,255,0.02)] border border-white/5 hover:border-[#FFD21E]/50 hover:shadow-[0_0_15px_rgba(255,210,30,0.2)] transition-all group" onMouseEnter={() => audio.playHover()}>
              <div className="w-10 h-10 shrink-0 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#FFD21E]/20 transition-colors grayscale group-hover:grayscale-0">
                <span className="text-xl leading-none">🤗</span>
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="text-xs text-gray-500 font-medium">{t('contact.labels.hfCard') || 'Hugging Face'}</span>
                <span className="font-mono text-sm text-gray-300 group-hover:text-white truncate">@bijuox</span>
              </div>
            </a>
          </div>

          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 glass max-w-max relative overflow-hidden group">
            <MapPin className="w-5 h-5 text-gray-400 group-hover:text-cyan transition-colors" />
            <span className="text-gray-300 font-medium">{t('contact.loc')}</span>
            <div className="w-2 h-2 rounded-full bg-cyan animate-pulse-soft ml-2" />
          </div>
        </div>

        {/* Contact Form Terminal Style */}
        <div className="glass bg-[#080808] border border-white/10 p-6 rounded-none relative">
          <div className="flex space-x-2 mb-6 border-b border-white/10 pb-4">
            <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
          </div>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 font-mono pointer-events-auto z-50 relative">
            <div className="flex flex-col gap-2">
              <label className="text-cyan text-sm cursor-text pointer-events-none">{t('contact.labels.name')}</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="bg-transparent border-0 border-b border-white/20 focus:border-cyan outline-none rounded-none text-white px-0 py-2 focus:ring-0 transition-colors"
                placeholder={t('contact.placeholders.name')}
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-cyan text-sm cursor-text pointer-events-none">{t('contact.labels.email')}</label>
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                className="bg-transparent border-0 border-b border-white/20 focus:border-cyan outline-none rounded-none text-white px-0 py-2 focus:ring-0 transition-colors"
                placeholder={t('contact.placeholders.email')}
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-cyan text-sm cursor-text pointer-events-none">{t('contact.labels.subject')}</label>
              <select 
                value={formData.subject}
                onChange={e => setFormData({...formData, subject: e.target.value})}
                className="bg-[#080808] border-0 border-b border-white/20 focus:border-cyan outline-none rounded-none text-white px-0 py-2 focus:ring-0 transition-colors appearance-none cursor-pointer"
              >
                {(t('contact.subs') || ['Job Opportunity', 'Collaboration', 'Freelance', 'Just saying hi']).map((sub: string, i: number) => (
                  <option key={i}>{sub}</option>
                ))}
              </select>
            </div>
            
            <div className="flex flex-col gap-2 relative">
              <label className="text-cyan text-sm cursor-text pointer-events-none">{t('contact.labels.msg')}</label>
              <textarea 
                required
                maxLength={MAX_CHARS}
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
                rows={4}
                className="bg-transparent border-0 border-b border-white/20 focus:border-cyan outline-none rounded-none text-white px-0 py-2 focus:ring-0 transition-colors resize-none"
                placeholder={t('contact.placeholders.msg')}
              />
              <span className={`absolute right-0 bottom-full mb-1 text-xs ${formData.message.length >= MAX_CHARS ? 'text-red-500' : 'text-gray-500'}`}>
                {formData.message.length}/{MAX_CHARS}
              </span>
            </div>

            <div className="mt-4 break-words min-h-[20px]">
              {status === 'success' && <div className="text-neon text-sm">$ message.send() <span className="opacity-70">{t('contact.status.success')}</span></div>}
              {status === 'error' && <div className="text-red-500 text-sm">$ message.send() <span className="opacity-70">{t('contact.status.error')}</span></div>}
              {status === 'sending' && <div className="text-yellow-500 text-sm animate-pulse">{t('contact.status.sending')}</div>}
            </div>

            <button 
              type="submit" 
              disabled={status === 'sending'}
              onMouseEnter={handleHover}
              onMouseLeave={handleLeave}
              className="mt-4 self-start bg-transparent text-cyan border border-cyan/50 hover:bg-cyan hover:text-black transition-colors px-6 py-2 uppercase tracking-widest text-sm relative z-50 pointer-events-auto"
            >
              {hoverText !== 'Submit' ? hoverText : t('contact.btn')}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
