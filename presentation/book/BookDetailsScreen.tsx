import React, { useState, useEffect } from 'react';

const BookDetailsScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapterId, setActiveChapterId] = useState<string>('ch1');

  // Synchronized Progress Tracking
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Real-time Chapter Tracking (IntersectionObserver)
  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveChapterId(entry.target.id);
        }
      });
    }, options);

    const chapterElements = document.querySelectorAll('section[id^="ch"]');
    chapterElements.forEach((el) => observer.observe(el));

    return () => {
      chapterElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const scrollToChapter = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Modern High-Performance Minimalist Icons
  const icons = {
    dna: (color: string) => (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
        <path d="M4.5 3c0 4.5 15 4.5 15 9s-15 4.5-15 9" strokeLinecap="round" />
        <path d="M19.5 3c0 4.5-15 4.5-15 9s15 4.5 15 9" opacity="0.3" strokeLinecap="round" />
        <path d="M8 7.5h8M8 16.5h8" strokeWidth="1" opacity="0.5" />
      </svg>
    ),
    balance: (color: string) => (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
        <path d="M12 3v18M3 21h18" strokeLinecap="round" />
        <path d="M7 10l-4 3 4 3M17 10l4 3-4 3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    brain: (color: string) => (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
        <path d="M12 21a7 7 0 01-7-7c0-2.5 1.5-4.5 4-5V7a3 3 0 016 0v2c2.5.5 4 2.5 4 5a7 7 0 01-7 7z" strokeLinecap="round" />
        <path d="M12 9V5" opacity="0.5" strokeLinecap="round" />
      </svg>
    ),
    recovery: (color: string) => (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
        <path d="M12 2l10 4v6c0 5.5-4.5 10-10 10S2 17.5 2 12V6l10-4z" />
        <path d="M8 12h8" opacity="0.4" />
        <path d="M12 8v8" opacity="0.4" />
      </svg>
    ),
    lock: (color: string) => (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <rect x="5" y="11" width="14" height="10" rx="1" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
        <circle cx="12" cy="16" r="1.5" fill={color} />
      </svg>
    )
  };

  const chapters = [
    { id: 'ch1', title: 'Biological Foundations', label: '01', icon: 'dna', color: '#D4AF37' },
    { id: 'ch2', title: 'Hormonal Homeostasis', label: '02', icon: 'balance', color: '#D4AF37' },
    { id: 'ch3', title: 'Neural Adaptation', label: '03', icon: 'brain', color: '#39FF14', locked: true },
    { id: 'ch4', title: 'Recovery Matrices', label: '04', icon: 'recovery', color: '#39FF14', locked: true },
  ];

  return (
    <div className="min-h-screen bg-[#050505] animate-fade-in relative pb-40">
      {/* 
        VISUAL PROGRESS SYSTEM: TOP LASER BAR
      */}
      <div className="fixed top-0 left-0 w-full h-[3px] z-[120] bg-black/40 backdrop-blur-md overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-[#D4AF37] via-[#F9E29C] to-[#D4AF37] shadow-[0_0_15px_#D4AF37] transition-all duration-300 relative"
          style={{ width: `${scrollProgress}%` }}
        >
          {/* Active Tip Glow / Scanner Light */}
          <div className="absolute right-0 top-0 h-full w-[150px] bg-gradient-to-l from-white/30 to-transparent"></div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#D4AF37] rounded-full blur-2xl opacity-60 animate-pulse"></div>
        </div>
      </div>

      {/* VERTICAL PROTOCOL TIMELINE (SIDE NAV) */}
      <div className="fixed left-4 top-1/2 -translate-y-1/2 z-[100] hidden sm:flex flex-col items-center space-y-6 pointer-events-none">
        <div className="w-px h-24 bg-gradient-to-b from-transparent to-white/10"></div>
        {chapters.map((ch) => (
          <div key={`side-${ch.id}`} className="relative flex flex-col items-center group">
            <div className={`w-2 h-2 rounded-full border transition-all duration-500 ${
              activeChapterId === ch.id 
                ? 'bg-[#D4AF37] border-[#D4AF37] scale-150 shadow-[0_0_10px_#D4AF37]' 
                : 'bg-transparent border-white/20'
            }`}></div>
            {activeChapterId === ch.id && (
              <div className="absolute left-6 whitespace-nowrap text-[8px] font-mono text-[#D4AF37] uppercase tracking-[0.3em] animate-fade-in">
                Sec_{ch.label}
              </div>
            )}
          </div>
        ))}
        <div className="w-px h-24 bg-gradient-to-t from-transparent to-white/10"></div>
      </div>

      {/* FLOATING DEPTH INDICATOR (Overlay) */}
      <div className="fixed bottom-36 right-8 z-[100] flex flex-col items-end pointer-events-none animate-fade-in">
        <div className="w-1 h-24 bg-white/5 relative overflow-hidden mb-2">
          <div 
            className="absolute top-0 left-0 w-full bg-[#D4AF37] shadow-[0_0_10px_#D4AF37] transition-all duration-300"
            style={{ height: `${scrollProgress}%` }}
          ></div>
        </div>
        <div className="bg-black/60 backdrop-blur-md border border-[#D4AF37]/20 px-4 py-2 flex flex-col items-end">
          <span className="text-[7px] font-mono text-gray-600 uppercase tracking-[0.3em] mb-1 leading-none">V_POS</span>
          <span className="font-oswald text-2xl font-black text-white leading-none tracking-tighter italic">
            {Math.round(scrollProgress)}<span className="text-[#D4AF37] text-xs ml-0.5">%</span>
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80&w=1200" 
          className="w-full h-full object-cover grayscale brightness-[0.4] contrast-125 scale-105"
          alt="Protocol Hub"
        />
        <div className="absolute bottom-16 left-8 z-20">
          <button 
            onClick={onBack} 
            className="mb-8 text-[#D4AF37] flex items-center text-[10px] font-black uppercase tracking-[0.4em] hover:brightness-125 transition-all group"
          >
            <svg className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" />
            </svg>
            Command Center
          </button>
          <div className="space-y-3">
            <span className="text-[#39FF14] font-mono text-[9px] uppercase tracking-[0.5em] block animate-pulse border-l-2 border-[#39FF14] pl-4">Classified Documentation</span>
            <h1 className="font-oswald text-7xl font-black uppercase text-white leading-[0.8] tracking-tighter">
              LONGEVITY<br/><span className="gold-text-gradient">PROTOCOL</span>
            </h1>
          </div>
          <div className="flex items-center mt-8 space-x-4">
             <div className="px-4 py-1.5 border border-[#D4AF37]/30 bg-[#D4AF37]/5 text-[#D4AF37] text-[9px] font-black uppercase tracking-widest shadow-[0_0_20px_rgba(212,175,55,0.1)]">
               Security Lvl 4
             </div>
             <div className="text-gray-500 text-[8px] font-mono uppercase tracking-[0.2em]">
               Uplink: STEROID_ALPHA_99
             </div>
          </div>
        </div>
      </div>

      {/* Book Content Sections */}
      <div className="px-8 max-w-2xl mx-auto space-y-48 relative">
        {/* Subtle background rail linking the chapters */}
        <div className="absolute left-[3.25rem] top-10 bottom-10 w-px bg-white/[0.03] pointer-events-none"></div>

        {chapters.map((chapter) => (
          <section 
            key={chapter.id} 
            id={chapter.id} 
            className={`space-y-10 scroll-mt-32 transition-all duration-1000 ${
              chapter.locked ? 'opacity-20 grayscale saturate-0' : 'opacity-100'
            }`}
          >
            {/* Chapter Header */}
            <div className="flex items-start space-x-10 group">
               <div className={`flex-shrink-0 w-24 h-24 flex items-center justify-center border transition-all duration-1000 bg-black relative z-10 ${
                 chapter.locked 
                  ? 'border-gray-900' 
                  : activeChapterId === chapter.id 
                    ? 'border-[#D4AF37] shadow-[0_0_40px_rgba(212,175,55,0.3)] scale-110' 
                    : 'border-white/5 group-hover:border-[#D4AF37]/30'
               }`}>
                  <div className={chapter.locked ? 'opacity-10' : 'animate-fade-in'}>
                    {chapter.locked ? icons.lock('#222') : (icons as any)[chapter.icon](activeChapterId === chapter.id ? '#D4AF37' : '#FFFFFF')}
                  </div>
               </div>
               
               <div className="flex-1 border-b border-white/5 pb-8">
                  <div className="flex flex-col">
                    <span className={`text-[11px] font-mono font-bold uppercase tracking-[0.5em] mb-3 transition-colors ${
                      activeChapterId === chapter.id ? 'text-[#D4AF37]' : 'text-gray-700'
                    }`}>
                      PHASE_{chapter.label}
                    </span>
                    <h2 className={`font-oswald text-4xl font-bold uppercase tracking-tight transition-all duration-700 ${
                      activeChapterId === chapter.id ? 'text-white' : 'text-gray-600'
                    }`}>
                      {chapter.locked ? 'REDACTED_ACCESS_DENIED' : chapter.title}
                    </h2>
                  </div>
               </div>
            </div>

            {/* Chapter Text Body */}
            {!chapter.locked ? (
              <div className="space-y-10 animate-fade-in pl-34">
                <div className="relative">
                  <div className={`absolute -left-10 top-0 bottom-0 w-[2px] transition-all duration-1000 ${
                    activeChapterId === chapter.id ? 'bg-[#D4AF37]' : 'bg-white/5'
                  }`}></div>
                  <p className="text-gray-400 leading-relaxed text-base font-light selection:bg-[#39FF14] selection:text-black transition-colors duration-500">
                    {chapter.id === 'ch1' 
                      ? "Bio-optimization begins with the realization that the human frame is a high-performance engine requiring specific thermal and chemical environments to thrive. Module 01 explores the metabolic pathway of mTOR and its vital role in anabolic efficiency and cellular turnover. We decode the indexing of biological capital and the necessity of structural stability before exogenous escalation." 
                      : "Endocrine stability is the linchpin of longitudinal performance. This phase breaks down the essential feedback loops required to maintain peak androgenic presence while preventing systemic collapse. Understanding the HPTA axis is non-negotiable for anyone operating within advanced longevity protocols. Here we index the recovery thresholds of hormonal signaling."}
                  </p>
                </div>
                
                {activeChapterId === chapter.id && (
                  <div className="bg-white/[0.02] p-10 border border-[#D4AF37]/10 relative overflow-hidden gold-glow group animate-fade-in">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                      {icons.dna('#D4AF37')}
                    </div>
                    <div className="relative z-10">
                      <p className="text-[#D4AF37] font-oswald text-xs uppercase tracking-[0.5em] mb-5 italic font-black">PROTOCOL_CORE_INSIGHT</p>
                      <p className="text-gray-300 text-sm leading-relaxed italic border-l-2 border-[#D4AF37]/40 pl-6">
                        "The primary failure point in elite protocols is not the dosage, but the physiological overhead. Aggressive scaling without baseline metabolic integrity leads to rapid degradation."
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-5 pt-6">
                  <span className="text-[9px] font-mono text-[#D4AF37] border border-[#D4AF37]/20 px-4 py-2 uppercase tracking-[0.2em] bg-[#D4AF37]/5">Biometric_Indexing</span>
                  <span className="text-[9px] font-mono text-gray-600 border border-white/5 px-4 py-2 uppercase tracking-[0.2em] hover:text-white transition-colors cursor-default">Metabolic_Load</span>
                  <span className="text-[9px] font-mono text-gray-600 border border-white/5 px-4 py-2 uppercase tracking-[0.2em] hover:text-white transition-colors cursor-default">mTOR_Flux_Cap</span>
                </div>
              </div>
            ) : (
              <div className="bg-black border border-white/5 p-20 text-center space-y-10 animate-fade-in mx-auto max-w-lg shadow-2xl">
                <div className="w-20 h-[1px] bg-white/10 mx-auto"></div>
                <div className="space-y-4">
                  <h3 className="text-gray-700 font-oswald uppercase text-sm tracking-[0.6em] font-bold">Clearance Level Red</h3>
                  <p className="text-gray-800 text-[11px] uppercase font-mono leading-relaxed max-w-xs mx-auto">
                    Biometric credentials for user {activeChapterId} insufficient. Section {chapter.title} remains under 256-bit encryption.
                  </p>
                </div>
                <button className="text-[10px] text-[#D4AF37] font-black uppercase tracking-[0.5em] hover:text-[#39FF14] transition-all py-5 px-12 border border-[#D4AF37]/20 hover:border-[#39FF14]/50 hover:bg-[#39FF14]/5">
                  Request Authorization Token
                </button>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* 
        STICKY FOOTER NAVIGATION: RING PROGRESS + QUICK JUMP
      */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[500px] z-[90] animate-fade-in-up">
        {/* Glass Background Overlay */}
        <div className="absolute inset-0 bg-[#050505]/95 backdrop-blur-3xl border-t border-white/10 rounded-t-[3rem] shadow-[0_-40px_100px_rgba(0,0,0,0.95)]"></div>
        
        <div className="relative px-12 py-12 flex items-center justify-between">
          {/* Progress Ring Index */}
          <div className="flex flex-col items-center justify-center pr-12 border-r border-white/5 min-w-[110px]">
            <div className="relative w-16 h-16 mb-2">
               <svg className="w-full h-full transform -rotate-90">
                 <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="1" fill="transparent" className="text-white/5" />
                 <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" 
                   strokeDasharray={2 * Math.PI * 28} 
                   strokeDashoffset={2 * Math.PI * 28 * (1 - scrollProgress / 100)}
                   className="text-[#D4AF37] transition-all duration-300 drop-shadow-[0_0_12px_rgba(212,175,55,0.9)]" 
                   strokeLinecap="round"
                 />
               </svg>
               <span className="absolute inset-0 flex items-center justify-center text-[13px] font-oswald font-black text-white italic">
                 {Math.round(scrollProgress)}
               </span>
            </div>
            <span className="text-[8px] text-gray-700 font-mono font-black uppercase tracking-[0.4em]">DEPTH_IDX</span>
          </div>

          {/* Quick Jump Interactive Icons */}
          <div className="flex-1 flex justify-around items-center px-8">
            {chapters.map((ch) => (
              <button
                key={ch.id}
                onClick={() => !ch.locked && scrollToChapter(ch.id)}
                className={`group flex flex-col items-center justify-center p-2 min-w-[70px] transition-all relative ${
                  ch.locked ? 'opacity-10 cursor-not-allowed grayscale' : 'hover:scale-110 active:scale-90'
                }`}
              >
                <div className={`mb-4 transition-all duration-700 ${
                  activeChapterId === ch.id && !ch.locked
                  ? 'drop-shadow-[0_0_20px_rgba(212,175,55,1)] scale-110' 
                  : 'opacity-30 grayscale group-hover:opacity-100 group-hover:grayscale-0'
                }`}>
                  {ch.locked ? icons.lock('#444') : (icons as any)[ch.icon](activeChapterId === ch.id ? ch.color : '#FFFFFF')}
                </div>
                
                <span className={`text-[9px] font-mono font-black uppercase tracking-tighter transition-all duration-500 ${
                  activeChapterId === ch.id && !ch.locked ? 'text-[#D4AF37] opacity-100' : 'text-gray-800 opacity-40 group-hover:opacity-100 group-hover:text-gray-400'
                }`}>
                  SEC_{ch.label}
                </span>

                {/* Active Underline Glow */}
                {activeChapterId === ch.id && !ch.locked && (
                   <div className="absolute -bottom-5 w-8 h-[3px] bg-[#D4AF37] shadow-[0_0_20px_#D4AF37] rounded-full animate-pulse"></div>
                )}
              </button>
            ))}
          </div>

          {/* Eject Control: Back to Dashboard */}
          <div className="pl-12 border-l border-white/5 flex flex-col items-center">
             <button 
               onClick={onBack}
               className="w-16 h-16 rounded-[1.5rem] bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:text-black hover:border-transparent transition-all group shadow-2xl relative overflow-hidden"
             >
               <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <svg className="w-7 h-7 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 15l7-7 7 7" />
               </svg>
             </button>
             <span className="text-[8px] text-gray-700 font-mono font-black uppercase tracking-[0.4em] mt-4">TERMINAL</span>
          </div>
        </div>
      </nav>

      <style>{`
        .pl-34 { padding-left: 8.5rem; }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translate(-50%, 40px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s cubic-bezier(0.2, 0, 0.2, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default BookDetailsScreen;