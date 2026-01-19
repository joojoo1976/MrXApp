import React from 'react';

interface DashboardScreenProps {
  onNavigate: (path: string) => void;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({ onNavigate }) => {
  const modules = [
    { 
      id: 'converter', 
      title: 'Unit Converter', 
      desc: 'Metric & Imperial Biological Scaling', 
      renderIcon: (color: string) => (
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="1.2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3" />
          <circle cx="12" cy="12" r="3" />
          <path strokeLinecap="round" d="M12 12l2-4" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z" opacity="0.2" />
        </svg>
      ),
      color: '#D4AF37'
    },
    { 
      id: 'book', 
      title: 'Longevity Protocol', 
      desc: 'Exclusive Training & Biological Manual', 
      renderIcon: (color: string) => (
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="1.2">
          <path d="M4.5 3c0 4.5 15 4.5 15 9s-15 4.5-15 9" strokeLinecap="round" opacity="0.5" />
          <path d="M19.5 3c0 4.5-15 4.5-15 9s15 4.5 15 9" strokeLinecap="round" />
          <path d="M12 6.253v13" strokeWidth="0.5" opacity="0.3" />
        </svg>
      ),
      color: '#D4AF37'
    },
    { 
      id: 'map', 
      title: 'Injection Grid', 
      desc: 'Subcutaneous & IM Rotation Matrix', 
      renderIcon: (color: string) => (
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="1.2">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 2v4m0 12v4M2 12h4m12 0h4" strokeWidth="0.8" opacity="0.4" />
          <path d="M12 12l3 3" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="1" fill={color} />
        </svg>
      ),
      color: '#39FF14'
    },
    { 
      id: 'lab', 
      title: 'Lab Analysis', 
      desc: 'Biomarker Synthesis Terminal', 
      renderIcon: (color: string) => (
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="1.2">
          <path d="M4.5 15.5c2 0 3-1 4.5-2.5s2.5-2.5 4.5-2.5 3 1 4.5 2.5 M4.5 8.5c2 0 3 1 4.5 2.5s2.5 2.5 4.5 2.5 3-1 4.5-2.5" opacity="0.6" />
          <path d="M12 10v4M10 12h4" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="12" cy="12" r="8" strokeWidth="0.5" opacity="0.2" />
        </svg>
      ),
      color: '#39FF14'
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] pb-32 pt-12 px-6">
      <header className="mb-12 animate-fade-in flex items-center justify-between">
        <div>
          <h1 className="font-oswald text-5xl font-black uppercase tracking-tighter gold-text-gradient">Control Hub</h1>
          <div className="flex items-center space-x-3 mt-2">
            <div className="w-2 h-2 bg-[#39FF14] rounded-full animate-pulse shadow-[0_0_10px_#39FF14]"></div>
            <p className="text-gray-500 text-[9px] font-mono uppercase tracking-[0.4em]">Auth: Active // Node_X_001</p>
          </div>
        </div>
        <div className="w-16 h-16 border border-[#D4AF37]/30 p-2 gold-glow transition-all hover:rotate-90 active:scale-90 cursor-pointer bg-black group">
           <div className="w-full h-full bg-[#D4AF37]/5 flex items-center justify-center border border-[#D4AF37]/20 group-hover:bg-[#D4AF37]/20 transition-all">
             <span className="text-[#D4AF37] font-oswald font-black text-3xl">X</span>
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6">
        {modules.map((m, idx) => (
          <div 
            key={m.id}
            onClick={() => onNavigate(m.id)}
            className="group relative bg-[#0A0A0A] border border-white/5 border-l-4 p-8 gold-glow cursor-pointer transform hover:translate-x-3 transition-all duration-500 animate-fade-in overflow-hidden"
            style={{ 
              animationDelay: `${idx * 150}ms`,
              borderLeftColor: m.color 
            }}
          >
            {/* Background shimmer decoration */}
            <div className="absolute top-0 right-0 w-40 h-40 opacity-[0.03] transform translate-x-12 -translate-y-12 rotate-12 group-hover:rotate-45 transition-transform duration-1000">
               {m.renderIcon(m.color)}
            </div>

            <div className="flex items-start justify-between mb-8 relative z-10">
              <div className="p-4 bg-black border border-white/5 group-hover:border-current transition-all duration-700 shadow-2xl" style={{ color: m.color }}>
                {m.renderIcon(m.color)}
              </div>
              <div className="text-[8px] font-mono font-bold text-gray-700 uppercase tracking-[0.3em] bg-black px-4 py-1.5 border border-white/5 rounded-none group-hover:text-white transition-colors">
                SYS_UNIT_{idx + 1}
              </div>
            </div>
            
            <h3 className="font-oswald text-2xl font-bold uppercase text-white mb-3 group-hover:text-[#D4AF37] transition-colors tracking-tight relative z-10">
              {m.title}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed max-w-[85%] relative z-10 group-hover:text-gray-400 transition-colors">
              {m.desc}
            </p>
            
            <div className="mt-10 flex items-center space-x-4 text-[9px] font-black uppercase tracking-[0.4em] transition-all relative z-10" style={{ color: m.color }}>
              <span className="group-hover:tracking-[0.6em] transition-all duration-500">Initialize Access</span>
              <svg className="w-5 h-5 transform group-hover:translate-x-3 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* Analytics Insight Card */}
      <div className="mt-12 bg-black border border-[#39FF14]/20 p-8 neon-border relative overflow-hidden group">
        <div className="absolute inset-0 bg-[#39FF14]/[0.02] pointer-events-none"></div>
        <div className="absolute top-0 right-0 p-4 text-[7px] font-mono text-[#39FF14]/40 uppercase tracking-[0.5em] animate-pulse">Bio-Stream: LIVE</div>
        
        <div className="flex items-center space-x-10 relative z-10">
          <div className="relative">
            <svg className="w-24 h-24 transform -rotate-90 drop-shadow-[0_0_10px_rgba(57,255,20,0.4)]">
              <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="2" fill="transparent" className="text-white/5" />
              <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="4" fill="transparent" 
                strokeDasharray={2 * Math.PI * 44} 
                strokeDashoffset={2 * Math.PI * 44 * (1 - 0.92)}
                className="text-[#39FF14] transition-all duration-1000" 
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[#39FF14] font-oswald text-2xl font-black leading-none">92</span>
              <span className="text-[7px] text-[#39FF14]/50 font-mono tracking-tighter">IDX</span>
            </div>
          </div>
          
          <div className="flex-1">
            <div className="flex justify-between items-end mb-4">
              <h4 className="text-[#39FF14] font-oswald text-2xl font-black uppercase tracking-tighter">Efficiency Matrix</h4>
              <span className="text-[8px] font-mono text-gray-600 uppercase tracking-widest italic">Optimization Tier 1</span>
            </div>
            <div className="w-full bg-white/5 h-2 rounded-none overflow-hidden">
              <div className="bg-[#39FF14] h-full w-[92%] shadow-[0_0_25px_#39FF14] animate-pulse"></div>
            </div>
            <p className="text-gray-500 text-[10px] mt-4 uppercase tracking-widest font-medium leading-relaxed">
              Biological throughput normalized at peak potential. Monitoring anabolic pathways. System Integrity: Green.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardScreen;