
import React, { useEffect, useState, useCallback, useRef } from 'react';

export const ScrollIndicator: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const rafRef = useRef<number | null>(null);

  const updateProgress = useCallback(() => {
    const winScroll = window.pageYOffset || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    if (height > 0) {
      const scrolled = (winScroll / height) * 100;
      // Usamos una pequeña amortiguación para el estado si se desea, 
      // pero para la barra de scroll directa es mejor ser precisos.
      setProgress(scrolled);
      setIsVisible(winScroll > 100);
    }
    
    rafRef.current = requestAnimationFrame(updateProgress);
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(updateProgress);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [updateProgress]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div 
      className={`fixed right-2 md:right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 z-[100] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
      }`}
    >
      {/* Pista de Scroll (Track) */}
      <div className="relative w-[3px] md:w-[4px] h-[30vh] md:h-[40vh] bg-zinc-100/50 backdrop-blur-md rounded-full overflow-hidden shadow-inner border border-zinc-200/20">
        {/* Barra de progreso real */}
        <div 
          className="absolute top-0 left-0 w-full bg-[#0038FF] transition-all duration-300 ease-out shadow-[0_0_15px_rgba(0,56,255,0.4)]"
          style={{ height: `${progress}%` }}
        />
      </div>

      {/* Manejador Interactivo (Handle) */}
      <div 
        onClick={scrollToTop}
        className="group relative cursor-pointer active:scale-90 transition-transform duration-300"
      >
        {/* Logo dinámico < Avatar > */}
        <div className="flex items-center justify-center pointer-events-auto">
          {/* Corchete Izquierdo */}
          <span className="hidden md:block text-[14px] font-black text-[#0038FF] bg-white px-2 py-1 rounded-l-xl shadow-lg border-y border-l border-zinc-100 -mr-1 transition-transform group-hover:-translate-x-1">
            &lt;
          </span>

          {/* Avatar Capsule */}
          <div className="relative w-10 h-10 md:w-14 md:h-14 rounded-full border-2 border-[#0038FF] bg-white overflow-hidden shadow-2xl z-10 p-0.5 group-hover:rotate-[360deg] transition-transform duration-1000 ease-in-out">
            <div className="w-full h-full rounded-full overflow-hidden bg-zinc-50 flex items-center justify-center">
              <img 
                src="https://i.ibb.co/nsH9dp6H/Dise-o-sin-t-tulo-2-artguru.png" 
                alt="Scroll Handle" 
                className="w-full h-full object-contain"
              />
            </div>
            
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-blue-500/10 animate-pulse pointer-events-none"></div>
          </div>

          {/* Corchete Derecho */}
          <span className="hidden md:block text-[14px] font-black text-[#0038FF] bg-white px-2 py-1 rounded-r-xl shadow-lg border-y border-r border-zinc-100 -ml-1 transition-transform group-hover:translate-x-1">
            &gt;
          </span>

          {/* Mobile version simple brackets */}
          <div className="md:hidden absolute -inset-2 flex items-center justify-between pointer-events-none">
            <span className="text-[12px] font-black text-[#0038FF] -translate-x-2">&lt;</span>
            <span className="text-[12px] font-black text-[#0038FF] translate-x-2">&gt;</span>
          </div>
        </div>

        {/* Indicador de Porcentaje Flotante */}
        <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
          <div className="bg-zinc-950 text-white px-3 py-1.5 rounded-lg text-[10px] font-black tracking-widest flex items-center gap-2 whitespace-nowrap shadow-xl">
            <span className="text-blue-500">{Math.round(progress)}%</span>
            <div className="w-[1px] h-3 bg-zinc-800"></div>
            <span>EXPLORANDO</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse-scroll {
          0% { box-shadow: 0 0 0 0 rgba(0, 56, 255, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(0, 56, 255, 0); }
          100% { box-shadow: 0 0 0 0 rgba(0, 56, 255, 0); }
        }
        .handle-active {
          animation: pulse-scroll 2s infinite;
        }
      `}</style>
    </div>
  );
};
