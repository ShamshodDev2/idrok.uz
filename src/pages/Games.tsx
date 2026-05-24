import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Howl } from 'howler';
import { Volume2, VolumeX, Users, Zap, Hash, ArrowLeft, Gamepad2 } from 'lucide-react';
import { NavLink } from 'react-router-dom';

// Empty actual sources to prevent network errors in preview, but fully set up logic.
const sounds = {
  ding: new Howl({ src: ['data:audio/mp3;base64,'], volume: 0.5 }),
  buzz: new Howl({ src: ['data:audio/mp3;base64,'], volume: 0.5 }),
  fanfare: new Howl({ src: ['data:audio/mp3;base64,'], volume: 0.5 }),
  tick: new Howl({ src: ['data:audio/mp3;base64,'], volume: 0.5 }),
  bgm: new Howl({ src: ['data:audio/mp3;base64,'], volume: 0.3, loop: true })
};

export default function Games() {
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [initialized, setInitialized] = useState(false);
  
  // Game states
  const [ropePosition, setRopePosition] = useState(50); // 0 to 100
  const [quizTimer, setQuizTimer] = useState(10);
  const [score, setScore] = useState(0);

  // Initialize Audio
  const initAudio = () => {
    if (!initialized) {
      Howler.autoUnlock = true;
      if (!isMuted) sounds.bgm.play();
      setInitialized(true);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    Howler.mute(!isMuted);
  };

  // Rope Tug Logic (Mock)
  const handleRopeTug = (correct: boolean) => {
    if (correct) {
      sounds.ding.play();
      setRopePosition(prev => Math.min(prev + 10, 100)); // We pull right
      if (ropePosition >= 90) handleWin();
    } else {
      sounds.buzz.play();
      setRopePosition(prev => Math.max(prev - 20, 0)); // They pull left
    }
  };

  const handleWin = () => {
    sounds.fanfare.play();
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    setActiveGame(null);
  };

  // Quiz Timer
  useEffect(() => {
    if (activeGame === 'blitz' && quizTimer > 0) {
      const t = setTimeout(() => {
        sounds.tick.play();
        setQuizTimer(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(t);
    } else if (activeGame === 'blitz' && quizTimer === 0) {
      sounds.buzz.play();
      setActiveGame(null);
    }
  }, [activeGame, quizTimer]);

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-20" onClick={initAudio}>
      
      {/* Uzbek Pattern BG */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none z-0" style={{ 
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0C55 25 75 45 100 50C75 55 55 75 50 100C45 75 25 55 0 50C25 45 45 25 50 0Z' fill='%23ffffff'/%3E%3C/svg%3E")`,
        backgroundSize: '100px 100px'
      }}></div>

      <div className="max-w-5xl mx-auto px-4 py-8 relative z-10">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-12 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <NavLink to="/dashboard" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
            <ArrowLeft size={20} /> Orqaga
          </NavLink>
          
          <h1 className="text-2xl font-bold font-display flex items-center gap-2">
            <Gamepad2 className="text-indigo-500" /> Jonli Janglar
          </h1>
          
          <button onClick={toggleMute} className="p-2 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors text-slate-300">
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </div>

        {/* Views */}
        {!activeGame ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-gradient-to-br from-blue-900/50 to-blue-950 border border-blue-500/30 rounded-3xl p-8 hover:border-blue-500 transition-colors group cursor-pointer" onClick={() => { setActiveGame('rope'); setRopePosition(50); }}>
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="text-blue-400" size={32} />
              </div>
              <h2 className="text-2xl font-bold font-display mb-2">Arqon tortish</h2>
              <p className="text-blue-200/60 mb-6 text-sm">Jamoaviy o'yin. To'g'ri javoblar orqali arqonni o'zingiz tomonga torting.</p>
              <button className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold transition-colors">Kirish</button>
            </div>

            <div className="bg-gradient-to-br from-purple-900/50 to-purple-950 border border-purple-500/30 rounded-3xl p-8 hover:border-purple-500 transition-colors group cursor-pointer" onClick={() => { setActiveGame('blitz'); setQuizTimer(10); }}>
              <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="text-purple-400" size={32} />
              </div>
              <h2 className="text-2xl font-bold font-display mb-2">Blitz Quiz</h2>
              <p className="text-purple-200/60 mb-6 text-sm">10 soniya ichida eng ko'p to'g'ri javob topish. Tezkorlik muhim!</p>
              <button className="w-full py-3 bg-purple-600 hover:bg-purple-500 rounded-xl font-bold transition-colors">Kirish</button>
            </div>

            <div className="bg-gradient-to-br from-rose-900/50 to-rose-950 border border-rose-500/30 rounded-3xl p-8 hover:border-rose-500 transition-colors group cursor-pointer">
              <div className="w-16 h-16 bg-rose-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Hash className="text-rose-400" size={32} />
              </div>
              <h2 className="text-2xl font-bold font-display mb-2">Matematik Duel</h2>
              <p className="text-rose-200/60 mb-6 text-sm">1v1 o'yin. Misolga birinchi bo'lib to'g'ri javob bergan o'quvchi g'alaba qozonadi.</p>
              <button className="w-full py-3 bg-rose-600 hover:bg-rose-500 rounded-xl font-bold transition-colors shadow-[0_0_15px_rgba(225,29,72,0.3)]">Tez kunda</button>
            </div>

          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            {activeGame === 'rope' && (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center">
                <h2 className="text-3xl font-bold font-display mb-8">Arqon tortish</h2>
                
                {/* Rope Visual */}
                <div className="h-4 bg-slate-800 rounded-full mb-12 relative w-full overflow-hidden">
                   {/* Center mark */}
                   <div className="absolute top-0 bottom-0 w-1 bg-white/20 left-1/2 -ml-0.5 z-0"></div>
                   
                   {/* The Rope Line */}
                   <div className="absolute top-1/2 -translate-y-1/2 border-t-4 border-dashed border-orange-500 w-[200%] transition-transform duration-500 ease-out" style={{ transform: `translateX(calc(${ropePosition}% - 100%))` }}></div>
                   
                   {/* The Flag */}
                   <div className="absolute top-1/2 -translate-y-1/2 -mt-3 w-6 h-6 bg-red-600 rounded-sm shadow-xl transition-all duration-500 ease-out z-10" style={{ left: `${ropePosition}%`, marginLeft: '-12px' }}></div>
                </div>

                <div className="flex justify-between items-end mb-12">
                   <div className="text-left w-32 flex flex-col items-center">
                     <div className="text-4xl mb-2">👹</div>
                     <span className="font-bold text-red-400">Raqiblar</span>
                   </div>
                   <div className="text-lg font-medium text-slate-400">Tezroq savollarga javob bering!</div>
                   <div className="text-right w-32 flex flex-col items-center">
                     <div className="text-4xl mb-2">🧒🏻</div>
                     <span className="font-bold text-blue-400">Jamoangiz</span>
                   </div>
                </div>

                <div className="bg-slate-800 p-6 rounded-2xl mb-8">
                  <h3 className="text-xl mb-6 font-medium">Turkiya poytaxti qaysi shahar?</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <button onClick={() => handleRopeTug(false)} className="py-4 bg-slate-700 hover:bg-slate-600 rounded-xl font-bold">Istanbul</button>
                    <button onClick={() => handleRopeTug(true)} className="py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold shadow-lg shadow-blue-500/20">Anqara</button>
                    <button onClick={() => handleRopeTug(false)} className="py-4 bg-slate-700 hover:bg-slate-600 rounded-xl font-bold">Izmir</button>
                    <button onClick={() => handleRopeTug(false)} className="py-4 bg-slate-700 hover:bg-slate-600 rounded-xl font-bold">Antaliya</button>
                  </div>
                </div>
                
                <button onClick={() => setActiveGame(null)} className="text-slate-400 hover:text-white transition-colors">O'yindan chiqish</button>
              </div>
            )}

            {activeGame === 'blitz' && (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center relative overflow-hidden">
                <div className="absolute top-4 right-8 text-4xl font-display font-bold text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">
                  {quizTimer}s
                </div>
                
                <h2 className="text-3xl font-bold font-display mb-12">Blitz Quiz</h2>

                <div className="bg-slate-800 p-6 rounded-2xl mb-8">
                  <h3 className="text-4xl mb-8 font-bold text-white tracking-widest font-mono">12 × 8 = ?</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <button onClick={() => {sounds.buzz.play(); setQuizTimer(prev => prev - 2);}} className="py-5 bg-slate-700 hover:bg-slate-600 rounded-xl font-bold text-xl">86</button>
                    <button onClick={() => {sounds.buzz.play(); setQuizTimer(prev => prev - 2);}} className="py-5 bg-slate-700 hover:bg-slate-600 rounded-xl font-bold text-xl">104</button>
                    <button onClick={() => {handleWin()}} className="py-5 bg-purple-600 hover:bg-purple-500 rounded-xl font-bold text-xl">96</button>
                    <button onClick={() => {sounds.buzz.play(); setQuizTimer(prev => prev - 2);}} className="py-5 bg-slate-700 hover:bg-slate-600 rounded-xl font-bold text-xl">112</button>
                  </div>
                </div>
                
                <button onClick={() => setActiveGame(null)} className="text-slate-400 hover:text-white transition-colors">O'yindan chiqish</button>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
