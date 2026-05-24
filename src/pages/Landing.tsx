import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import PaymentModal from '../components/PaymentModal';
import { Play, Brain, Target, Trophy, ChevronRight, CheckCircle2, TrendingUp, Users, Shield, Gamepad2 } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function Landing() {
  const taglines = [
    "Darslaringiz o'yinga aylanadi",
    "Zamonaviy ta'lim platformasi",
    "O'zlashtirish yanada osonroq",
    "Ota-onalar uchun xotirjamlik"
  ];
  
  const [currentTagline, setCurrentTagline] = useState(0);
  const [onlineCount, setOnlineCount] = useState(1247);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  useEffect(() => {
    const textInterval = setInterval(() => {
      setCurrentTagline((prev) => (prev + 1) % taglines.length);
    }, 3500);
    
    const userInterval = setInterval(() => {
      setOnlineCount((prev) => prev + Math.floor(Math.random() * 5) - 2);
    }, 4000);

    return () => {
      clearInterval(textInterval);
      clearInterval(userInterval);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-white dark:bg-slate-950 flex flex-col font-sans overflow-x-hidden">
      
      {/* 1. HERO SECTION (Dark Mode Forced) */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-slate-950 overflow-hidden text-center lg:text-left flex-shrink-0">
        {/* Animated Dark Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 z-0"></div>
        
        {/* Deep mesh glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>

        {/* Uzbek Islimiy Pattern Overlay (SVG) */}
        <div className="absolute inset-0 opacity-[0.02] z-10" style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0C33 15 45 27 60 30C45 33 33 45 30 60C27 45 15 33 0 30C15 27 27 15 30 0Z' fill='%23ffffff'/%3E%3C/svg%3E")`,
          backgroundSize: '90px 90px'
        }}></div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col lg:flex-row items-center justify-between gap-16">
          
          {/* Left: Text Content */}
          <motion.div 
            className="flex-1 flex flex-col items-center lg:items-start w-full"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-sm font-medium text-blue-200 mb-8 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              Hozir online: <span className="text-white font-bold">{onlineCount.toLocaleString()}</span> o'quvchi
            </div>

            <div className="h-32 sm:h-40 xl:h-48 relative w-full flex flex-col justify-center lg:justify-start">
              <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white mb-2 leading-[1.1]">
                Bilim olishni <br/> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary">yangicha usuli</span>
              </h1>
              <div className="relative h-12 sm:h-16 mt-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTagline}
                    initial={{ opacity: 0, y: 15, rotateX: 45 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, y: -15, rotateX: -45 }}
                    transition={{ duration: 0.4 }}
                    className="absolute font-display text-2xl sm:text-3xl font-semibold text-slate-300 w-full"
                  >
                    {taglines[currentTagline]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-xl mb-10 leading-relaxed text-center lg:text-left">
              O'zbekistonning eng ilg'or ustozlari tomonidan tayyorlangan interaktiv darslar. 
              Uyda o'tiring, bilimingizni o'yinlar orqali oshiring.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center lg:justify-start">
              <button 
                onClick={() => setIsPaymentOpen(true)}
                className="group w-full sm:w-auto px-8 py-4 bg-primary hover:bg-blue-600 text-white rounded-full font-bold text-lg hover:scale-105 transition-all shadow-[0_0_40px_rgba(37,99,235,0.4)] flex items-center justify-center gap-2"
              >
                Bepul boshlash 
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              
              <NavLink to="/games" className="group w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 backdrop-blur-sm">
                <Play size={20} className="text-primary group-hover:scale-110 transition-transform" fill="currentColor" />
                Jonli janglar
              </NavLink>
            </div>
          </motion.div>

          {/* Right: Premium Abstract UI Visual */}
          <motion.div 
            className="flex-1 w-full max-w-lg relative perspective-1000 hidden md:block mt-12 lg:mt-0"
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative w-full aspect-square flex items-center justify-center">
              {/* Main App Window Mockup */}
              <div className="relative z-10 w-full rounded-2xl bg-slate-900 border border-slate-700/50 shadow-2xl overflow-hidden shadow-primary/20 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                
                {/* Header */}
                <div className="h-10 bg-slate-800/80 border-b border-slate-700/50 flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>

                {/* Dashboard mock */}
                <div className="p-6">
                  <div className="flex justify-between items-end mb-6">
                    <div>
                      <div className="w-16 h-4 bg-slate-700 rounded mb-2"></div>
                      <div className="text-xl font-bold font-display text-white">Algoritmika: Asoslar</div>
                    </div>
                    <div className="text-2xl">🚀</div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 w-[75%] rounded-full"></div>
                    </div>
                    <div className="text-xs text-slate-400 text-right">75% progress</div>
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-4">
                     <div className="bg-slate-800 rounded-xl p-4 flex flex-col items-center justify-center border border-slate-700">
                        <Trophy className="text-yellow-400 mb-2" />
                        <span className="text-white font-bold text-lg">1,250</span>
                        <span className="text-xs text-slate-400">XP pointlar</span>
                     </div>
                     <div className="bg-primary/20 border border-primary/30 rounded-xl p-4 flex flex-col items-center justify-center">
                        <Users className="text-primary mb-2" />
                        <span className="text-white font-bold text-lg">11</span>
                        <span className="text-xs text-primary-200">Raqiblar topildi</span>
                     </div>
                  </div>
                </div>
              </div>

              {/* Floating UI Elements */}
              <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-8 -top-8 z-20 bg-slate-800/80 backdrop-blur-md border border-slate-700 p-4 rounded-2xl shadow-xl flex items-center gap-4 hidden lg:flex"
              >
                <div className="w-10 h-10 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center">🔥</div>
                <div>
                  <div className="text-white font-bold font-display text-sm">12 kunlik streak!</div>
                  <div className="text-slate-400 text-xs">To'xtamang!</div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-12 bottom-12 z-20 bg-blue-900/40 backdrop-blur-md border border-blue-500/30 p-4 rounded-xl shadow-2xl hidden lg:block"
              >
                 <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full overflow-hidden border border-white">
                      <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Malika" alt="User" className="w-full h-full object-cover bg-slate-200" />
                   </div>
                   <div className="text-sm">
                     <div className="text-white font-bold">Malika</div>
                     <div className="text-blue-300 text-xs text-left">Matematikadan +50 XP 🎯</div>
                   </div>
                 </div>
              </motion.div>
              
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS & LOGOS */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-12 border-b border-slate-200 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-8">
            O'zbekistondagi 100+ ta'lim muassasalari ishonchi
          </p>
          <div className="flex justify-center gap-8 md:gap-16 opacity-60 dark:opacity-40 grayscale flex-wrap items-center">
            {['Xalq Ta\'limi', 'IT Park Uz', 'Creative Skills', 'Edu Uz'].map((text, i) => (
              <span key={i} className="text-xl font-bold font-display text-slate-800 dark:text-slate-300">{text}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURES SECTION */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary font-bold tracking-wide uppercase mb-3">Nima uchun Idrok.uz?</h2>
            <h3 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 dark:text-white mb-6">Zerikarli darslarga nuqta qo'ying.</h3>
            <p className="text-lg text-slate-600 dark:text-slate-400">Biz an'anaviy ta'limni zamonaviy yondashuv bilan birlashtirdik. O'rganish endi xuddi o'yin o'ynash kabi qiziqarli.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: <Target className="text-blue-500" size={32} />, 
                title: "Interaktiv Videodarslar", 
                desc: "Faqat ko'ribgina qolmay, dars ichidagi jarayonlarda qatnashasiz. O'zlashtirish 2 barobar tezroq." 
              },
              { 
                icon: <Gamepad2 className="text-purple-500" size={32} />, 
                title: "Jonli Janglar", 
                desc: "Do'stlaringiz va respublika bo'ylab boshqa o'quvchilar bilan turli o'yinlarda bilim bellashuvi." 
              },
              { 
                icon: <Brain className="text-orange-500" size={32} />, 
                title: "Sun'iy Intellekt", 
                desc: "Xato qilganingizda nega xato bo'lganini tushuntirib beruvchi aqlli AI ustoz doim yoningizda." 
              }
            ].map((feat, i) => (
              <div key={i} className="bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 hover:shadow-xl dark:hover:shadow-primary/5 transition-all group">
                <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  {feat.icon}
                </div>
                <h4 className="text-xl font-bold font-display text-slate-900 dark:text-white mb-3">{feat.title}</h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SPLIT FEATURE CONTENT */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 dark:text-white mb-6">
                Bilim olish bu navbatdagi sarguzasht.
              </h2>
              <ul className="space-y-6">
                {[
                  "Uy vazifalarini bajarib tajriba (XP) to'plang",
                  "Haftalik reytingda top-10 quntlikka kiring",
                  "Yangi darajalarni oching va avataringizni yangilang",
                  "Ota-onangiz bilan yutuqlaringizni bo'lishing"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="mt-1 shrink-0 w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <CheckCircle2 className="text-green-600 dark:text-green-400" size={16} />
                    </div>
                    <span className="text-slate-700 dark:text-slate-300 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => setIsPaymentOpen(true)}
                className="mt-10 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold transition-transform hover:scale-105 active:scale-95 shadow-xl"
              >
                Hoziroq qo'shilish
              </button>
            </div>
            
            <div className="flex-1 w-full relative">
              <div className="absolute inset-0 bg-blue-500/10 dark:bg-primary/20 blur-3xl transform rounded-full"></div>
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Talabalar dars jarayonida" 
                className="relative z-10 w-full h-[400px] object-cover rounded-3xl shadow-2xl border-4 border-white dark:border-slate-800"
              />
              <div className="absolute bottom-6 -left-6 z-20 bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-xl flex items-center gap-4 border border-slate-100 dark:border-slate-700">
                <div className="bg-primary/10 p-3 rounded-full">
                  <TrendingUp className="text-primary" size={24} />
                </div>
                <div>
                  <div className="text-2xl font-black text-slate-900 dark:text-white">98%</div>
                  <div className="text-sm font-medium text-slate-500">Ijobiy o'zgarishlar</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA BOTTOM */}
      <section className="py-24 relative overflow-hidden">
        {/* Gradient BG */}
        <div className="absolute inset-0 bg-gradient-to-tr from-primary to-purple-600"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0h20v20H0V0zm10 17L3 10l7-7 7 7-7 7z\' fill=\'%23ffffff\' fill-rule=\'evenodd\' fill-opacity=\'0.1\'/%3E%3C/svg%3E')]"></div>

        <div className="relative max-w-4xl mx-auto px-4 text-center z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold font-display text-white mb-6">
            Bilim olishni bugundan boshlang
          </h2>
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Platformaga bepul a'zo bo'ling va ta'limning eng zamonaviy imkoniyatlaridan foydalaning.
          </p>
          <button onClick={() => setIsPaymentOpen(true)} className="px-10 py-5 bg-white text-primary rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all shadow-[0_10px_30px_rgba(0,0,0,0.2)]">
            Ro'yxatdan o'tish →
          </button>
          
          <div className="mt-8 text-sm text-blue-200/80 flex items-center justify-center gap-2">
            <Shield size={16} /> Barcha to'lovlar va ma'lumotlar xavfsiz himoyalangan
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 py-12 border-t border-slate-900 text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="font-display font-bold text-2xl tracking-tighter flex items-center text-white mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white mr-2">I.</div>
              Idrok.uz
            </div>
            <p className="text-sm max-w-sm mb-6">
              O'quvchilar uchun yagona interaktiv ta'lim platformasi. Ta'limni qiziqarli o'yinlarga aylantiramiz.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 font-display">Sahifalar</h4>
            <ul className="space-y-2 text-sm">
               <li><a href="#" className="hover:text-white transition-colors">Bosh sahifa</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Darslar</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Narxlar</a></li>
               <li><a href="#" className="hover:text-white transition-colors">O'yinlar</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 font-display">Aloqa</h4>
            <ul className="space-y-2 text-sm">
               <li><a href="#" className="hover:text-white transition-colors">+998 90 123 45 67</a></li>
               <li><a href="#" className="hover:text-white transition-colors">info@idrok.uz</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Telegram kanal</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-sm text-center">
          © {new Date().getFullYear()} Idrok.uz. Barcha huquqlar himoyalangan.
        </div>
      </footer>

      {/* Modal is maintained */}
      <PaymentModal isOpen={isPaymentOpen} onClose={() => setIsPaymentOpen(false)} />
    </div>
  );
}
