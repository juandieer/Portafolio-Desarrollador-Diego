
import React, { useState, useEffect } from 'react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`w-full transition-all duration-500 border-b ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-xl py-2 shadow-sm border-zinc-100' 
        : 'bg-white/70 backdrop-blur-md py-4 border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-8 md:px-12 flex justify-between items-center">
        {/* Logo compacto */}
        <div className="flex items-center group cursor-pointer font-mono-logo text-lg md:text-xl font-bold text-[#0038FF] tracking-tight">
          <span className="mr-1.5 transition-transform group-hover:-translate-x-1">&lt;</span>
          <span className="tracking-tighter">JDie</span>
          <span className="ml-1.5 transition-transform group-hover:translate-x-1">&gt;</span>
        </div>
        
        {/* Acciones - Se eliminó la navegación central para un diseño más limpio */}
        <div className="flex items-center gap-6">
          <button className="text-[8px] font-bold uppercase tracking-[0.2em] text-blue-600 hover:text-zinc-950 transition-colors">
            ES / EN
          </button>
          
          {/* Botón decorativo de contacto directo o estado */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-zinc-50 rounded-full border border-zinc-100">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[7px] font-black uppercase tracking-widest text-zinc-400">Online</span>
          </div>
        </div>
      </div>
    </nav>
  );
};
