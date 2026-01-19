import React, { useState } from 'react';
import SplashScreen from './presentation/splash/SplashScreen';
import LoginScreen from './presentation/login/LoginScreen';
import DashboardScreen from './presentation/dashboard/DashboardScreen';
import ConverterScreen from './presentation/converter/ConverterScreen';
import InjectionMapScreen from './presentation/map/InjectionMapScreen';
import BookDetailsScreen from './presentation/book/BookDetailsScreen';
import LabAnalysisScreen from './presentation/lab/LabAnalysisScreen';

enum AppState {
  SPLASH,
  LOGIN,
  DASHBOARD,
  CONVERTER,
  MAP,
  BOOK,
  LAB
}

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.SPLASH);
  const [userPhone, setUserPhone] = useState<string | null>(null);

  const handleSplashComplete = () => {
    setAppState(AppState.LOGIN);
  };

  const handleLogin = (phone: string) => {
    setUserPhone(phone);
    setAppState(AppState.DASHBOARD);
  };

  const handleNavigate = (module: string) => {
    switch (module) {
      case 'converter': setAppState(AppState.CONVERTER); break;
      case 'map': setAppState(AppState.MAP); break;
      case 'book': setAppState(AppState.BOOK); break;
      case 'lab': setAppState(AppState.LAB); break;
      default: break;
    }
  };

  const renderModule = () => {
    switch (appState) {
      case AppState.SPLASH:
        return <SplashScreen onComplete={handleSplashComplete} />;
      case AppState.LOGIN:
        return <LoginScreen onLogin={handleLogin} />;
      case AppState.DASHBOARD:
        return <DashboardScreen onNavigate={handleNavigate} />;
      case AppState.CONVERTER:
        return <ConverterScreen onBack={() => setAppState(AppState.DASHBOARD)} />;
      case AppState.MAP:
        return <InjectionMapScreen onBack={() => setAppState(AppState.DASHBOARD)} />;
      case AppState.BOOK:
        return <BookDetailsScreen onBack={() => setAppState(AppState.DASHBOARD)} />;
      case AppState.LAB:
        return <LabAnalysisScreen onBack={() => setAppState(AppState.DASHBOARD)} />;
      default:
        return <DashboardScreen onNavigate={handleNavigate} />;
    }
  };

  const showMainNav = appState >= AppState.DASHBOARD && appState !== AppState.BOOK;

  return (
    <div className="w-full min-h-screen max-w-[500px] mx-auto bg-[#050505] shadow-[0_0_150px_rgba(0,0,0,1)] relative overflow-x-hidden selection:bg-[#D4AF37] selection:text-black font-inter">
      {/* Global High-Performance CRT/Scanning Effect Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[200] opacity-[0.04] mix-blend-screen" 
           style={{ backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 3px, 4px 100%' }}>
      </div>

      <main className="relative z-10 transition-all duration-700">
        {renderModule()}
      </main>
      
      {/* Universal Sticky Bottom Navigation Hub */}
      {showMainNav && (
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[500px] bg-[#0A0A0A]/95 border-t border-white/5 flex justify-around p-6 z-[90] backdrop-blur-3xl gold-glow rounded-t-3xl shadow-[0_-20px_60px_rgba(0,0,0,0.8)]">
          {[
            { id: 'dash', label: 'HUB', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6', target: AppState.DASHBOARD },
            { id: 'bio', label: 'BIO', icon: 'M13 10V3L4 14h7v7l9-11h-7z', target: AppState.CONVERTER },
            { id: 'book', label: 'LOG', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5S19.832 5.477 21 6.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253', target: AppState.BOOK },
            { id: 'grid', label: 'GRID', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4', target: AppState.MAP }
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => setAppState(item.target)}
              className={`flex flex-col items-center justify-center p-2 transition-all duration-500 relative group min-w-[60px] ${
                (appState === item.target) 
                  ? 'text-[#D4AF37] scale-110' 
                  : 'text-gray-700 hover:text-gray-400'
              }`}
            >
              <div className={`mb-1 transition-all ${appState === item.target ? 'drop-shadow-[0_0_8px_rgba(212,175,55,1)]' : ''}`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={appState === item.target ? "2.5" : "1.5"} d={item.icon} />
                </svg>
              </div>
              <span className={`text-[7.5px] font-mono font-black tracking-[0.2em] uppercase transition-all duration-500 ${appState === item.target ? 'opacity-100' : 'opacity-20 group-hover:opacity-50'}`}>
                {item.label}
              </span>
              
              {appState === item.target && (
                 <div className="absolute -top-6 w-8 h-[2px] bg-[#D4AF37] shadow-[0_0_15px_#D4AF37] animate-pulse"></div>
              )}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
};

export default App;