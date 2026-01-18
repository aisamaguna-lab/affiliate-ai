
import React, { useState, useEffect } from 'react';
import { BRollFeature } from './features/BRoll';
import { StoryboardLab } from './features/StoryboardLab';
import { ApiKeyManager } from './components/common/ApiKeyManager';

type Tab = 'dashboard' | 'photo' | 'storyboard' | 'settings';

declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }
  interface Window {
    aistudio?: AIStudio;
  }
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState(false);
  const [showKeyAlert, setShowKeyAlert] = useState(false);
  const [hasGoogleKey, setHasGoogleKey] = useState(false);

  useEffect(() => {
    const auth = sessionStorage.getItem('app_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
    
    const checkGoogleKey = async () => {
      if (window.aistudio?.hasSelectedApiKey) {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        setHasGoogleKey(hasKey);
      }
    };
    checkGoogleKey();

    const handleKeyError = (e: any) => {
       if (e.reason?.message?.includes('API_KEY_MISSING') || e.reason?.message?.includes('Requested entity was not found')) {
         setShowKeyAlert(true);
         setActiveTab('settings');
       }
    };
    window.addEventListener('unhandledrejection', handleKeyError);
    return () => window.removeEventListener('unhandledrejection', handleKeyError);
  }, []);

  const handleOpenKeyPicker = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      setHasGoogleKey(true);
      setShowKeyAlert(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'Dontshare@99') {
      setIsAuthenticated(true);
      sessionStorage.setItem('app_auth', 'true');
      setLoginError(false);
    } else {
      setLoginError(true);
      setPassword('');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[#050505] text-white">
        <div className="w-full max-w-[440px] p-8 sm:p-12 rounded-[2.5rem] sm:rounded-[4rem] shadow-[0_40px_100px_rgba(0,0,0,1)] border border-white/5 bg-[#111111] transition-all">
          <div className="text-center mb-8 sm:mb-12">
            <div className="w-20 h-20 sm:w-28 sm:h-28 bg-gradient-to-br from-[#2EC9CB] to-[#211A44] rounded-[1.5rem] sm:rounded-[2.5rem] mx-auto mb-6 sm:mb-8 flex items-center justify-center text-4xl sm:text-6xl shadow-[0_0_50px_rgba(46,201,203,0.3)] border border-white/10">
              <span className="drop-shadow-lg">🔐</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tighter uppercase mb-2 text-white">Affiliate Gen Ai</h1>
            <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] text-[#2EC9CB]">Secure Access Required</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6 sm:space-y-10">
            <div className="space-y-3 sm:space-y-4">
              <label className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] ml-2 text-gray-400">Access Password</label>
              <div className="relative group">
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if(loginError) setLoginError(false);
                  }}
                  className={`w-full p-5 sm:p-6 pr-14 sm:pr-16 rounded-2xl sm:rounded-3xl bg-black border-2 outline-none transition-all font-mono text-center tracking-[0.2em] sm:tracking-[0.3em] text-white text-lg sm:text-xl placeholder:text-gray-800 ${loginError ? 'border-red-500 animate-shake' : 'border-white/5 focus:border-[#2EC9CB]'}`}
                  placeholder="••••••••"
                  autoFocus
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 p-2 text-gray-500 hover:text-white transition-colors"
                >
                  {showPassword ? (
                    <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" /></svg>
                  ) : (
                    <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268-2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  )}
                </button>
              </div>
              {loginError && <p className="text-[10px] sm:text-[11px] text-red-500 font-black uppercase text-center mt-2 tracking-widest animate-pulse">Invalid Credentials</p>}
            </div>

            <button 
              type="submit"
              className="w-full py-5 sm:py-6 bg-[#2EC9CB] text-[#121212] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-[11px] sm:text-[12px] rounded-2xl sm:rounded-3xl shadow-[0_15px_40px_rgba(46,201,203,0.3)] hover:scale-[1.03] active:scale-95 transition-all"
            >
              Enter Studio
            </button>
          </form>

          <div className="mt-10 sm:mt-14 text-center space-y-2 sm:space-y-3">
            <p className="text-[9px] sm:text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] sm:tracking-[0.3em]">Proprietary Marketing Engine</p>
            <p className="text-[8px] sm:text-[9px] font-bold text-gray-600 uppercase tracking-[0.3em] sm:tracking-[0.4em]">Authorized Access Only</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#2EC9CB] selection:text-[#211A44]">
      {/* API Alert */}
      {showKeyAlert && (
        <div className="fixed top-0 left-0 right-0 z-[100] animate-in slide-in-from-top duration-500">
           <div className="bg-red-500 text-white p-3 sm:p-4 flex items-center justify-between shadow-2xl">
              <div className="flex items-center gap-3 sm:gap-4 mx-auto max-w-full overflow-hidden px-4">
                 <span className="text-lg sm:text-xl flex-shrink-0">⚠️</span>
                 <p className="text-[9px] sm:text-xs font-black uppercase tracking-widest truncate">API Key Diperlukan: Sila masukkan kunci Gemini anda di tab Settings.</p>
                 <button onClick={() => { setShowKeyAlert(false); setActiveTab('settings'); }} className="bg-white/20 px-3 py-1 rounded-full text-[8px] sm:text-[10px] font-black uppercase hover:bg-white/40 flex-shrink-0">Tukar Sekarang</button>
              </div>
           </div>
        </div>
      )}

      {/* Header */}
      <header className="pt-12 sm:pt-20 pb-8 sm:pb-10 px-4 sm:px-8 text-center relative max-w-7xl mx-auto overflow-hidden">
        <div className="flex flex-col sm:block mb-8 sm:mb-0">
          <div className="sm:absolute top-4 sm:top-10 right-4 sm:right-8 order-2 sm:order-none mt-6 sm:mt-0">
            <a 
              href="https://vislo.bcl.my" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 rounded-2xl sm:rounded-3xl bg-[#2EC9CB] text-[#121212] shadow-[0_10px_30px_rgba(46,201,203,0.25)] hover:scale-110 transition-transform flex items-center justify-center gap-3 font-black text-[10px] sm:text-[12px] uppercase tracking-[0.2em]"
            >
              🛒 Shop
            </a>
          </div>
          
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter bg-gradient-to-r from-[#2EC9CB] via-white to-[#2EC9CB] text-transparent bg-clip-text animate-gradient pb-2 sm:pb-3 drop-shadow-2xl order-1 sm:order-none">
            Affiliate Gen Ai
          </h1>
          <p className="mt-2 sm:mt-5 font-bold uppercase tracking-[0.3em] sm:tracking-[0.5em] text-[9px] sm:text-[11px] md:text-xs text-gray-500 order-3 sm:order-none">
            Universal Visual Marketing Engine
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="mt-8 sm:mt-16 flex flex-col sm:flex-row justify-center p-2 sm:p-3 bg-white/5 backdrop-blur-3xl rounded-[2rem] sm:rounded-[3rem] w-full sm:w-fit mx-auto border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.5)] gap-2 sm:gap-3">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`px-6 sm:px-10 py-4 sm:py-6 rounded-[1.5rem] sm:rounded-[2.5rem] font-black text-[10px] sm:text-[12px] uppercase tracking-[0.2em] sm:tracking-[0.25em] transition-all flex items-center justify-center gap-2 ${activeTab === 'dashboard' ? 'bg-white/10 text-white shadow-2xl scale-100 sm:scale-110' : 'text-gray-500 hover:text-white'}`}
          >
            🏠 <span className="sm:inline">Home</span>
          </button>
          <button 
            onClick={() => setActiveTab('photo')}
            className={`px-6 sm:px-10 py-4 sm:py-6 rounded-[1.5rem] sm:rounded-[2.5rem] font-black text-[10px] sm:text-[12px] uppercase tracking-[0.2em] sm:tracking-[0.25em] transition-all flex items-center justify-center gap-2 ${activeTab === 'photo' ? 'bg-[#2EC9CB] text-[#121212] shadow-2xl scale-100 sm:scale-110' : 'text-gray-400 hover:text-white'}`}
          >
            📸 <span className="sm:inline">Photo</span>
          </button>
          <button 
            onClick={() => setActiveTab('storyboard')}
            className={`px-6 sm:px-10 py-4 sm:py-6 rounded-[1.5rem] sm:rounded-[2.5rem] font-black text-[10px] sm:text-[12px] uppercase tracking-[0.2em] sm:tracking-[0.25em] transition-all flex items-center justify-center gap-2 ${activeTab === 'storyboard' ? 'bg-[#2EC9CB] text-[#121212] shadow-2xl scale-100 sm:scale-110' : 'text-gray-400 hover:text-white'}`}
          >
            🎬 <span className="sm:inline">Story</span>
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`px-6 sm:px-10 py-4 sm:py-6 rounded-[1.5rem] sm:rounded-[2.5rem] font-black text-[10px] sm:text-[12px] uppercase tracking-[0.2em] sm:tracking-[0.25em] transition-all flex items-center justify-center gap-2 ${activeTab === 'settings' ? 'bg-white/10 text-white shadow-2xl scale-100 sm:scale-110' : 'text-gray-500 hover:text-white'}`}
          >
            ⚙️ <span className="sm:inline">Settings</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-12 pb-24 sm:pb-40">
        <div className="transition-all duration-700 ease-in-out">
          {activeTab === 'dashboard' && (
            <div className="max-w-5xl mx-auto py-8 space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-[#111] border border-white/5 p-10 rounded-[3rem] space-y-6 shadow-2xl">
                  <h3 className="text-3xl font-black uppercase tracking-tight text-[#2EC9CB]">Selamat Datang!</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-medium">Sistem kini berjalan pada enjin **Gemini 2.5 Flash Preview**. Cukup laju dan efisien untuk content harian anda.</p>
                  <div className="space-y-4 pt-4">
                    <button onClick={() => setActiveTab('photo')} className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-3">
                      📸 Start Photo Production
                    </button>
                    <button onClick={() => setActiveTab('storyboard')} className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-3">
                      🎬 Create Marketing Script
                    </button>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-[#111] to-black border border-white/5 p-10 rounded-[3rem] space-y-8 shadow-2xl flex flex-col justify-center">
                   <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-[#2EC9CB] rounded-2xl flex items-center justify-center text-3xl shadow-[0_0_30px_rgba(46,201,203,0.3)]">🚀</div>
                      <div>
                        <h4 className="font-black uppercase tracking-widest text-white text-lg">Push to Live</h4>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Model: 2.5 Flash Preview</p>
                      </div>
                   </div>
                   <p className="text-[11px] text-gray-400 uppercase leading-relaxed tracking-widest font-black">
                     Kod anda telah dioptimumkan untuk kelajuan maksimum. Tekan push untuk deployment ke production.
                   </p>
                </div>
              </div>

              {/* Tips Section */}
              <div className="space-y-6">
                 <h4 className="text-center text-[12px] font-black uppercase tracking-[0.4em] text-gray-600">Pro Tips:</h4>
                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {[
                      { icon: "💡", title: "Lighting", desc: "Pastikan gambar produk asal mempunyai cahaya yang cukup." },
                      { icon: "🏷️", title: "Labeling", desc: "AI akan mengekalkan teks label asal anda secara tepat." },
                      { icon: "⚡", title: "Speed", desc: "Model Flash Preview direka untuk maklum balas ultra pantas." }
                    ].map((tip, i) => (
                      <div key={i} className="bg-white/2 border border-white/5 p-8 rounded-[2.5rem] text-center space-y-3">
                         <span className="text-3xl block">{tip.icon}</span>
                         <h5 className="font-black uppercase text-[11px] text-white tracking-widest">{tip.title}</h5>
                         <p className="text-[9px] text-gray-500 uppercase font-bold leading-relaxed">{tip.desc}</p>
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          )}
          {activeTab === 'photo' && <BRollFeature isDark={true} />}
          {activeTab === 'storyboard' && <StoryboardLab isDark={true} />}
          {activeTab === 'settings' && (
            <div className="max-w-3xl mx-auto py-8 sm:py-12 space-y-8 sm:space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
               <div className="text-center space-y-3 sm:space-y-4">
                 <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white text-glow">Settings</h2>
                 <p className="text-xs sm:text-base text-gray-500 font-medium tracking-wide">Pengurusan API Gemini 2.5 Flash Preview.</p>
               </div>
               
               <div className="bg-[#111111] border border-white/5 rounded-[2.5rem] sm:rounded-[4rem] p-6 sm:p-12 shadow-[0_50px_100px_rgba(0,0,0,0.8)] space-y-8 sm:space-y-12 relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-[#2EC9CB] opacity-[0.03] blur-[100px] pointer-events-none"></div>

                 <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 border-b border-white/5 pb-6 sm:pb-10">
                   <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#2EC9CB]/10 rounded-[1.2rem] sm:rounded-[2rem] flex items-center justify-center text-2xl sm:text-4xl shadow-inner border border-white/5">🔑</div>
                   <div className="text-center sm:text-left">
                     <h3 className="text-lg sm:text-2xl font-black uppercase tracking-tight text-white">Gemini Connection</h3>
                     <p className="text-[9px] sm:text-[11px] text-[#2EC9CB] font-black uppercase tracking-[0.2em] opacity-80">Konfigurasi Enjin AI Google</p>
                   </div>
                 </div>

                 <div className="space-y-8 sm:space-y-10">
                   {/* Manual Textarea is now the first thing the user sees */}
                   <ApiKeyManager />

                   <div className="grid grid-cols-1 gap-8">
                     <div className="p-8 sm:p-10 rounded-[2.5rem] border-2 border-[#2EC9CB]/30 bg-[#2EC9CB]/5 shadow-[0_0_50px_rgba(46,201,203,0.1)] text-center space-y-6">
                        <div className="flex flex-col items-center gap-4">
                           <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl ${hasGoogleKey ? 'bg-[#2EC9CB] text-[#121212]' : 'bg-white/5 text-gray-500 border border-white/10'}`}>
                             {hasGoogleKey ? '✓' : 'G'}
                           </div>
                           <h4 className="text-white font-black uppercase tracking-[0.2em] text-[13px]">Alternative: Official Key Selector</h4>
                           <button 
                            onClick={handleOpenKeyPicker}
                            className="w-full py-5 bg-[#2EC9CB]/10 border border-[#2EC9CB]/30 text-[#2EC9CB] font-black uppercase tracking-[0.3em] text-[12px] rounded-3xl hover:bg-[#2EC9CB] hover:text-[#121212] transition-all mt-4"
                          >
                            {hasGoogleKey ? 'Kunci Disambung' : 'Pilih Kunci Google'}
                          </button>
                        </div>
                     </div>
                   </div>

                   <div className="space-y-8 sm:space-y-10 pt-4 sm:pt-6">
                      <div className="text-center">
                        <h4 className="inline-block text-[10px] sm:text-[12px] font-black uppercase text-white tracking-[0.3em] mb-8 border-b-2 border-[#2EC9CB] pb-2">Langkah Mudah:</h4>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8">
                         {[
                           { 
                             step: "01", 
                             title: "Google Studio", 
                             details: "Login ke Google AI Studio.",
                             link: "https://aistudio.google.com" 
                           },
                           { 
                             step: "02", 
                             title: "Jana API Key", 
                             details: "Dapatkan kunci API percuma.",
                             link: null 
                           },
                           { 
                             step: "03", 
                             title: "Tampal Kunci", 
                             details: "Gunakan textarea di atas dan klik Save.",
                             link: null 
                           }
                         ].map((item, idx) => (
                           <div key={idx} className="bg-white/2 border border-white/5 p-6 sm:p-8 rounded-[2rem] sm:rounded-[3rem] text-center space-y-4 hover:border-[#2EC9CB]/40 transition-all group relative">
                              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#2EC9CB] text-[#121212] font-black text-[10px] px-3 py-1 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                                STEP {item.step}
                              </div>
                              <h5 className="text-[11px] sm:text-[13px] font-black uppercase tracking-widest text-white pt-2">{item.title}</h5>
                              <p className="text-[9px] sm:text-[10px] font-medium leading-relaxed text-gray-500 uppercase tracking-tighter">
                                {item.details}
                              </p>
                              {item.link && (
                                <a 
                                  href={item.link} 
                                  target="_blank" 
                                  className="inline-flex items-center gap-2 text-[9px] sm:text-[10px] text-[#2EC9CB] font-black uppercase tracking-widest hover:underline pt-2"
                                >
                                  Portal ↗
                                </a>
                              )}
                           </div>
                         ))}
                      </div>
                   </div>
                 </div>
               </div>

               <div className="text-center pt-8">
                 <p className="text-[9px] sm:text-[11px] font-black text-gray-700 uppercase tracking-[0.6em]">Affiliate Gen Ai • Build v2.4.2 • Gemini 2.5 Flash Preview</p>
               </div>
            </div>
          )}
        </div>
      </main>

      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 8s ease infinite;
        }
        .text-glow {
          text-shadow: 0 0 20px rgba(46,201,203,0.3);
        }
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slide-in-from-bottom-8 { from { transform: translateY(2rem); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake { animation: shake 0.15s ease-in-out 0s 2; }
        .animate-in { animation-fill-mode: both; }
        .fade-in { animation-name: fade-in; }
        .slide-in-from-bottom-8 { animation-name: slide-in-from-bottom-8; }
        .slide-in-from-top { animation-name: slide-in-from-top; }
        @keyframes slide-in-from-top { from { transform: translateY(-100%); } to { transform: translateY(0); } }
      `}</style>
    </div>
  );
};

export default App;
