import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NavLink } from 'react-router-dom';
import { Home, BookOpen, PenTool, Layout, Trophy, Play, Flame, User, Bell, ChevronLeft, ChevronRight, Gamepad2 } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';

export default function Dashboard() {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [onlineUsers, setOnlineUsers] = useState(482);
  
  // Mock realtime toasts
  useEffect(() => {
    const names = ['Zafar', 'Malika', 'Aziz', 'Sardor', 'Nigina'];
    const interval = setInterval(() => {
      if (Math.random() > 0.6) {
        const name = names[Math.floor(Math.random() * names.length)];
        const xp = Math.floor(Math.random() * 5 + 1) * 10;
        toast.custom((t) => (
          <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-sm w-full bg-white dark:bg-slate-800 shadow-xl rounded-2xl pointer-events-auto flex ring-1 ring-black/5`}>
            <div className="flex-1 w-0 p-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 pt-0.5">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white text-lg border-2 border-white dark:border-slate-800">
                    🏆
                  </div>
                </div>
                <div className="ml-3 flex-1">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {name} {xp} XP qo'shdi! 🎉
                  </p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Matematika duelida g'alaba qozondi
                  </p>
                </div>
              </div>
            </div>
          </div>
        ), { duration: 3000, position: 'bottom-right' });
      }
    }, 8000);
    
    // update online users
    const userInterval = setInterval(() => {
      setOnlineUsers(prev => prev + Math.floor(Math.random() * 3) - 1);
    }, 4000);

    return () => {
      clearInterval(interval);
      clearInterval(userInterval);
    };
  }, []);

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden pt-[72px]">
      <Toaster />
      
      {/* Sidebar */}
      <motion.aside
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className="h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col relative z-20 shrink-0"
      >
        <button 
          onClick={() => setSidebarOpen(!isSidebarOpen)}
          className="absolute -right-3 top-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full p-1 text-slate-500 hover:text-primary z-30 shadow-sm"
        >
          {isSidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>

        <div className="p-4 flex flex-col items-center border-b border-slate-100 dark:border-slate-800/50 relative overflow-hidden">
           {/* Uzbek Flag Accent at top of sidebar */}
           <div className="absolute top-0 left-0 right-0 h-1 flex">
             <div className="flex-1 bg-[#0099B5]"></div>
             <div className="w-1 bg-[#CE1126]"></div>
             <div className="flex-1 bg-white"></div>
             <div className="w-1 bg-[#CE1126]"></div>
             <div className="flex-1 bg-[#1EB53A]"></div>
           </div>
           
           <div className="relative mt-4">
             <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 p-1 border-2 border-primary">
               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aziz" className="w-full h-full rounded-full object-cover" alt="User" />
             </div>
             <div className="absolute -bottom-2 -right-2 bg-orange-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 border-2 border-white dark:border-slate-900">
               <Flame size={12} /> 12
             </div>
           </div>
           
           <AnimatePresence>
             {isSidebarOpen && (
               <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="text-center mt-3 overflow-hidden">
                 <h3 className="font-bold font-display dark:text-white">Aziz Karimov</h3>
                 <p className="text-xs text-slate-500 font-medium">Top 5% o'quvchi</p>
                 
                 <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 mt-3 mb-1 overflow-hidden relative">
                   <div className="bg-primary h-full rounded-full w-[70%]" />
                 </div>
                 <p className="text-[10px] text-slate-400 text-right">300 XP to keyingi daraja</p>
               </motion.div>
             )}
           </AnimatePresence>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-6 space-y-1">
          {[
            { icon: <Layout size={20} />, label: "Dashboard", path: "/dashboard" },
            { icon: <BookOpen size={20} />, label: "Mening Darslarim", path: "/courses" },
            { icon: <Gamepad2 size={20} />, label: "Jonli Janglar", path: "/games" },
            { icon: <PenTool size={20} />, label: "Vazifalar", path: "/homework" },
            { icon: <User size={20} />, label: "Profil", path: "/profile" },
          ].map((item, i) => (
            <NavLink 
              key={i} 
              to={item.path}
              className={({ isActive }) => `flex items-center gap-3 px-3 py-3 rounded-xl transition-colors ${isActive ? 'bg-primary/10 text-primary font-medium' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
            >
              <div className="shrink-0">{item.icon}</div>
              <AnimatePresence>
                {isSidebarOpen && <motion.span initial={{ opacity: 0, w: 0 }} animate={{ opacity: 1, w: 'auto' }} exit={{ opacity: 0, w: 0 }} className="overflow-hidden whitespace-nowrap">{item.label}</motion.span>}
              </AnimatePresence>
            </NavLink>
          ))}
        </nav>

        {/* Decorative cotton flower at bottom */}
        {isSidebarOpen && (
          <div className="p-4 flex justify-center opacity-20">
            <span className="text-4xl text-slate-400">🪷</span>
          </div>
        )}
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          
          {/* Top Row: Greeting */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800">
            <div>
              <h1 className="text-2xl font-bold font-display dark:text-white flex items-center gap-2">
                Salom, Aziz! 👋
              </h1>
              <p className="text-slate-500 mt-1">"Beshikdan qabrgacha ilm izla." — Bugungi maqsadlaringiz sari oldinga!</p>
            </div>
            
            <div className="flex gap-4 w-full md:w-auto">
              <div className="bg-slate-50 dark:bg-slate-800 px-4 py-3 rounded-2xl flex-1 md:flex-none flex flex-col items-center justify-center border border-slate-100 dark:border-slate-700">
                <span className="text-xs text-slate-500 font-medium mb-1">Bugungi maqsad</span>
                <div className="flex items-end gap-1">
                  <span className="text-xl font-bold text-primary leading-none">4</span>
                  <span className="text-sm text-slate-400 leading-none">/ 5 dars</span>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Courses Carousel (Mocked as list for simplicity) */}
            <div className="col-span-1 lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold font-display dark:text-white">Mening darslarim</h2>
                <button className="text-sm font-medium text-primary hover:underline">Barchasi</button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: "Matematika: Algebra", progress: 75, color: "bg-blue-500" },
                  { title: "Ona tili va Adabiyot", progress: 30, color: "bg-green-500" }
                ].map((course, i) => (
                  <div key={i} className="border border-slate-100 dark:border-slate-800 rounded-2xl p-4 hover:shadow-md transition-shadow dark:bg-slate-800/50 group">
                    <div className={`w-10 h-10 ${course.color} rounded-xl bg-opacity-20 flex items-center justify-center mb-4 text-xl`}>
                      {i === 0 ? '📐' : '📚'}
                    </div>
                    <h3 className="font-bold dark:text-white mb-4 line-clamp-1">{course.title}</h3>
                    
                    <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5 mb-2 overflow-hidden">
                      <div className={`${course.color} h-full rounded-full transition-all duration-1000`} style={{ width: `${course.progress}%` }} />
                    </div>
                    
                    <div className="flex justify-between items-center mt-4">
                      <span className="text-xs text-slate-500 font-medium">{course.progress}% bajarildi</span>
                      <button className="text-xs font-bold text-primary group-hover:bg-primary group-hover:text-white px-3 py-1.5 rounded-lg transition-colors border border-primary/20">
                        Davom etish →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Battles Card */}
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-6 text-white relative overflow-hidden flex flex-col justify-between shadow-lg shadow-indigo-500/20">
               {/* Pattern overlay */}
               <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0h20v20H0V0zm10 17L3 10l7-7 7 7-7 7z\' fill=\'%23ffffff\' fill-rule=\'evenodd\'/%3E%3C/svg%3E')]"></div>
               
               <div className="relative z-10 flex justify-between items-start mb-8">
                 <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                   <Gamepad2 className="text-white" size={24} />
                 </div>
                 <div className="flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-bold">
                   <span className="relative flex h-2 w-2">
                     <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                     <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                   </span>
                   {onlineUsers} online
                 </div>
               </div>
               
               <div className="relative z-10">
                 <h2 className="text-2xl font-bold font-display mb-2">Jonli Janglar</h2>
                 <p className="text-indigo-100 text-sm mb-6">Real vaqtda bilimingizni sinang va reytingda ko'tariling.</p>
                 <NavLink to="/games" className="w-full py-3 bg-white text-indigo-700 rounded-xl font-bold transition-transform hover:scale-105 active:scale-95 block text-center shadow-xl">
                   O'yinga qo'shilish
                 </NavLink>
               </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-12">
            
            {/* Activity Graph */}
            <div className="col-span-1 lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 flex flex-col justify-center">
              <h2 className="text-lg font-bold font-display dark:text-white mb-6">Haftalik Faollik</h2>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {/* Mock GitHub style graph columns */}
                {Array.from({ length: 24 }).map((_, colIndex) => (
                  <div key={colIndex} className="flex flex-col gap-2 flex-shrink-0">
                    {Array.from({ length: 7 }).map((_, rowIndex) => {
                      const activity = Math.random();
                      const opacity = activity > 0.8 ? 'opacity-100' : activity > 0.5 ? 'opacity-70' : activity > 0.2 ? 'opacity-40' : 'opacity-10';
                      return (
                        <div key={rowIndex} className={`w-3 h-3 md:w-4 md:h-4 rounded-sm bg-primary ${opacity}`} title="Faollik"></div>
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center mt-4 text-xs font-medium text-slate-400">
                <span>Kam</span>
                <div className="flex gap-1 items-center">
                  <div className="w-3 h-3 rounded-sm bg-primary opacity-10"></div>
                  <div className="w-3 h-3 rounded-sm bg-primary opacity-40"></div>
                  <div className="w-3 h-3 rounded-sm bg-primary opacity-70"></div>
                  <div className="w-3 h-3 rounded-sm bg-primary opacity-100"></div>
                </div>
                <span>Ko'p</span>
              </div>
            </div>

            {/* Leaderboard Top 10 */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold font-display dark:text-white flex items-center gap-2">
                  <Trophy className="text-yellow-500" size={20} /> Top Reyting
                </h2>
              </div>
              
              <div className="flex-1 space-y-4">
                {[
                  { name: "Alisher Turaev", exp: "12,450", top: true },
                  { name: "Malika Ibrohimova", exp: "11,200", top: true },
                  { name: "Siz (Aziz Karimov)", exp: "9,850", top: false },
                  { name: "Doniyor Ali", exp: "9,100", top: false },
                  { name: "Samira Ruziyeva", exp: "8,900", top: false },
                ].map((user, i) => (
                  <div key={i} className={`flex items-center gap-3 p-3 rounded-2xl ${user.name.includes("Siz") ? 'bg-primary/10 border border-primary/20' : 'hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-yellow-100 text-yellow-600' : i === 1 ? 'bg-slate-200 text-slate-600' : i === 2 ? 'bg-orange-100 text-orange-600' : 'text-slate-400'}`}>
                      {i + 1}
                    </div>
                    <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden shrink-0">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt={user.name} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className={`text-sm font-bold truncate ${user.name.includes("Siz") ? 'text-primary' : 'dark:text-white'}`}>{user.name}</h4>
                      <p className="text-xs text-slate-500">{user.exp} XP</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
