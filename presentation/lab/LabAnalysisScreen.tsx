import React, { useState, useEffect } from 'react';

const LabAnalysisScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [isScanning, setIsScanning] = useState(true);
  const [scanProgress, setScanProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          setIsScanning(false);
          clearInterval(timer);
          return 100;
        }
        return prev + 1;
      });
    }, 30);
    return () => clearInterval(timer);
  }, []);

  const biomarkers = [
    { name: 'Total Testosterone', value: '1450', unit: 'ng/dL', status: 'OPTIMAL', color: '#D4AF37' },
    { name: 'Free Testosterone', value: '35.4', unit: 'pg/mL', status: 'SUPRA', color: '#39FF14' },
    { name: 'Estradiol (E2)', value: '28', unit: 'pg/mL', status: 'STABLE', color: '#39FF14' },
    { name: 'ALT / AST', value: '22/19', unit: 'U/L', status: 'CLEAR', color: '#39FF14' },
    { name: 'Hematocrit', value: '48.2', unit: '%', status: 'MONITOR', color: '#ef4444' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] p-6 animate-fade-in pb-40">
      <header className="flex items-center mb-10 pt-8">
        <button 
          onClick={onBack} 
          className="p-3 border border-[#D4AF37]/30 mr-6 bg-[#0A0A0A] gold-glow hover:bg-[#D4AF37] hover:text-black transition-all group"
        >
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div>
          <h1 className="font-oswald text-4xl font-black uppercase tracking-tighter gold-text-gradient">Biomarker Lab</h1>
          <p className="text-[8px] font-mono text-gray-500 uppercase tracking-[0.5em]">Auth: TERMINAL_X7_SYNTH</p>
        </div>
      </header>

      {isScanning ? (
        <div className="flex flex-col items-center justify-center py-24 space-y-12">
          <div className="relative w-56 h-56 flex items-center justify-center">
            {/* Outer Pulsing Glow */}
            <div className="absolute inset-0 border border-[#D4AF37]/10 rounded-full animate-ping"></div>
            {/* Spinning Gold Ring */}
            <div className="absolute inset-0 border-2 border-dashed border-[#D4AF37]/30 rounded-full animate-spin" style={{ animationDuration: '8s' }}></div>
            {/* Inner Core Progress Ring */}
            <svg className="w-48 h-48 transform -rotate-90">
              <circle cx="96" cy="96" r="90" stroke="currentColor" strokeWidth="1" fill="transparent" className="text-white/5" />
              <circle cx="96" cy="96" r="90" stroke="currentColor" strokeWidth="4" fill="transparent" 
                strokeDasharray={2 * Math.PI * 90} 
                strokeDashoffset={2 * Math.PI * 90 * (1 - scanProgress / 100)}
                className="text-[#D4AF37] transition-all duration-100" 
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-oswald text-5xl font-black text-white">{scanProgress}</span>
              <span className="text-[8px] font-mono text-gray-600 uppercase tracking-widest mt-1">UPLINK_PCT</span>
            </div>
          </div>
          <div className="text-center space-y-3">
            <h2 className="text-[#39FF14] font-oswald text-2xl font-black uppercase tracking-[0.4em] animate-pulse">Scanning Bio-Stream</h2>
            <p className="text-gray-700 text-[9px] font-mono uppercase tracking-widest max-w-[200px] mx-auto leading-relaxed">
              Deciphering hormonal markers and metabolic throughput from encrypted lab nodes...
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-6 animate-fade-in">
          {/* Main Analysis Results */}
          <div className="bg-[#0A0A0A] border border-white/5 border-t-2 border-t-[#D4AF37] p-8 gold-glow relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-[0.02] transform rotate-12 group-hover:rotate-45 transition-transform duration-[2s]">
              <svg className="w-40 h-40" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            
            <div className="flex justify-between items-end mb-10 pb-4 border-b border-white/5">
               <h3 className="font-oswald text-2xl font-bold uppercase tracking-tight text-white">Full Panel Synthesis</h3>
               <span className="text-[8px] font-mono text-gray-600 uppercase tracking-widest italic">Reference: Hub_9.2</span>
            </div>

            <div className="space-y-8">
              {biomarkers.map((bio, i) => (
                <div key={i} className="flex justify-between items-center group/item transition-all hover:bg-white/[0.02] p-2 -mx-2">
                  <div className="flex flex-col">
                    <span className="text-gray-500 text-[10px] font-mono uppercase tracking-widest mb-1">{bio.name}</span>
                    <span className={`text-[8px] font-black tracking-[0.3em] ${bio.status === 'MONITOR' ? 'text-red-500' : 'text-[#39FF14]/50'}`}>
                      {bio.status}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="flex items-baseline space-x-1">
                      <span className="font-oswald text-3xl font-black text-white tracking-tighter" style={{ color: bio.color }}>
                        {bio.value}
                      </span>
                      <span className="text-[10px] font-mono text-gray-700 uppercase">{bio.unit}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Hub */}
          <div className="grid grid-cols-2 gap-4">
             <button className="bg-black border border-white/10 p-5 flex flex-col items-center justify-center space-y-3 hover:border-[#D4AF37]/50 transition-all gold-glow group">
                <svg className="w-6 h-6 text-gray-500 group-hover:text-[#D4AF37] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="text-[9px] font-oswald font-bold text-gray-600 group-hover:text-white uppercase tracking-widest transition-colors">Export Report</span>
             </button>
             <button className="bg-black border border-white/10 p-5 flex flex-col items-center justify-center space-y-3 hover:border-[#39FF14]/50 transition-all neon-border group">
                <svg className="w-6 h-6 text-gray-500 group-hover:text-[#39FF14] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                </svg>
                <span className="text-[9px] font-oswald font-bold text-gray-600 group-hover:text-white uppercase tracking-widest transition-colors">Trend Matrix</span>
             </button>
          </div>

          <div className="bg-[#111] border border-white/5 p-8 relative group">
            <div className="absolute top-0 right-0 w-12 h-1 bg-[#ef4444] opacity-30"></div>
            <p className="text-[9px] text-gray-600 font-mono uppercase leading-relaxed tracking-wider italic">
              Computational indexing completed. Biomarker synthesis is purely analytical. Any protocol adjustments must be authorized by a licensed clinical endocrinologist. 
              <br/><br/>
              Node Integrity: <span className="text-[#39FF14]">SECURED_V7</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default LabAnalysisScreen;