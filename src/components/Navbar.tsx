import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NavLink, useLocation } from 'react-router-dom';
import { Bell, Menu, X, Globe } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState('UZ');
  
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Dashboard', icon: '🎯', path: '/dashboard' },
    { name: 'Jonli Janglar', icon: '⚔️', path: '/games' },
    { name: 'Kitoblar', icon: '📖', path: '#' },
    { name: 'Materiallar', icon: '📄', path: '#' },
  ];

  const isTransparent = isHome && !scrolled;

  const navClass = isTransparent 
    ? 'bg-transparent py-5' 
    : 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 py-3 shadow-sm';

  const textClass = isTransparent 
    ? 'text-white' 
    : 'text-slate-900 dark:text-white';

  const hoverClass = isTransparent
    ? 'hover:text-white hover:bg-white/10'
    : 'hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-1 group">
            <div className={`font-display font-bold text-2xl tracking-tighter flex items-center transition-colors ${textClass}`}>
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white mr-2 shadow-lg shadow-primary/30 group-hover:scale-105 transition-transform">
                I.
              </div>
              <span className="group-hover:text-primary transition-colors">Idrok.uz</span>
            </div>
          </NavLink>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, idx) => (
              <NavLink 
                key={idx}
                to={link.path}
                className={({ isActive }) => `relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                  isActive 
                    ? (isTransparent ? 'text-white bg-white/20' : 'text-primary bg-primary/10')
                    : `${isTransparent ? 'text-slate-200' : 'text-slate-600 dark:text-slate-300'} ${hoverClass}`
                }`}
              >
                <span>{link.icon}</span>
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button className={`p-2 rounded-full transition-colors relative ${isTransparent ? 'text-slate-200 hover:text-white hover:bg-white/10' : 'text-slate-500 hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800'}`} aria-label="Notifications">
              <Bell size={20} />
              <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border border-current"></span>
            </button>
            
            <button onClick={() => setLang(lang === 'UZ' ? 'RU' : lang === 'RU' ? 'EN' : 'UZ')} className={`flex items-center gap-1 text-sm font-medium transition-colors px-3 py-1.5 rounded-full ${isTransparent ? 'text-slate-200 hover:text-white hover:bg-white/10' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
              <Globe size={16} />
              {lang}
            </button>

            <button className={`text-sm font-medium transition-colors px-5 py-2.5 rounded-full border ${
              isTransparent 
                ? 'text-white border-white/20 hover:border-white/40 hover:bg-white/5' 
                : 'text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}>
              Tizimga kirish
            </button>
            <button className="text-sm font-medium text-white bg-primary hover:bg-blue-600 transition-transform active:scale-95 px-6 py-2.5 rounded-full shadow-lg shadow-primary/25">
              Boshlash
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className={`lg:hidden p-2 rounded-full ${textClass}`} onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xl absolute top-full left-0 w-full"
          >
            <div className="px-4 pt-2 pb-6 flex flex-col gap-2 relative">
              {navLinks.map((link, idx) => (
                <NavLink key={idx} to={link.path} onClick={() => setIsOpen(false)} className="flex items-center gap-3 px-4 py-3.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors">
                  <span className="text-xl">{link.icon}</span>
                  <span className="font-semibold">{link.name}</span>
                </NavLink>
              ))}
              <div className="h-px bg-slate-200 dark:bg-slate-800 w-full my-3"></div>
              <button className="w-full py-4 text-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Tizimga kirish</button>
              <button className="w-full py-4 text-center rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/25">Bepul boshlash</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
