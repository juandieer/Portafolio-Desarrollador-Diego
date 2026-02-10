
import React, { useEffect, useState, useRef } from 'react';

export const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [percent, setPercent] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const requestRef = useRef<number>(null);
  const startTimeRef = useRef<number>(Date.now());
  const isLoaded = useRef(false);

  useEffect(() => {
    if (document.readyState === 'complete') {
      isLoaded.current = true;
    } else {
      const handleLoad = () => {
        setTimeout(() => {
          isLoaded.current = true;
        }, 400); // Reducido el delay de asentamiento post-load
      };
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    }
  }, []);

  useEffect(() => {
    const animate = () => {
      setPercent((prev) => {
        const target = isLoaded.current ? 100 : 94;
        
        if (prev >= 100) {
          const elapsed = Date.now() - startTimeRef.current;
          const minDuration = 2200; // Reducido de 3500ms a 2200ms
          
          if (elapsed >= minDuration) {
            cancelAnimationFrame(requestRef.current!);
            setTimeout(() => {
              setIsVisible(false);
              setTimeout(onComplete, 600); // Salida ligeramente más rápida
            }, 100);
            return 100;
          }
          return 100;
        }

        let step = 0;
        if (isLoaded.current) {
          // Progresión más rápida hacia el final cuando ya está cargado
          step = prev < 90 ? 1.2 : 0.8; 
        } else {
          // Incrementos ligeramente más dinámicos
          if (prev < 40) step = 0.5;
          else if (prev < 70) step = 0.25;
          else if (prev < 90) step = 0.08;
          else step = 0.02;
        }

        const next = prev + step;
        return next > target && !isLoaded.current ? target : next;
      });
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [onComplete]);

  return (
    <div 
      className={`fixed inset-0 z-[10000] bg-[#0038FF] flex flex-col items-center justify-center transition-all duration-1000 cubic-bezier(0.23, 1, 0.32, 1) ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none translate-y-[-100%]'
      }`}
    >
      <div className="absolute inset-0 opacity-[0.15] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <div className="relative flex flex-col items-center scale-90 md:scale-100">
        <div className="flex items-center font-mono-logo text-5xl md:text-7xl font-black text-white tracking-tighter mb-12">
          <span className="opacity-40">&lt;</span>
          <span className="mx-2 relative">
            JDie
            <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-white/20"></span>
            <span 
              className="absolute -bottom-2 left-0 h-[1px] bg-white transition-all duration-300 ease-out" 
              style={{ width: `${percent}%` }}
            ></span>
          </span>
          <span className="opacity-40">&gt;</span>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></div>
            <span className="text-white/70 text-[10px] font-black uppercase tracking-[0.5em] leading-none">
              {percent < 100 ? 'Sincronizando Entorno' : 'Sistema Optimizado'}
            </span>
          </div>
          
          <div className="w-56 h-[1.5px] bg-white/10 rounded-full overflow-hidden relative">
            <div 
              className="absolute inset-0 bg-white transition-all duration-700 ease-out"
              style={{ width: `${percent}%` }}
            ></div>
          </div>

          <span className="text-white/40 font-mono text-[9px] tracking-widest">
            {Math.round(percent)}%
          </span>
        </div>
      </div>

      <div className="absolute bottom-12 left-12 flex flex-col gap-1">
        <div className="w-8 h-[1px] bg-white/20"></div>
        <span className="text-white/30 text-[7px] font-bold uppercase tracking-widest">Core Engine v3.5</span>
      </div>

      <div className="absolute bottom-12 right-12 text-right">
        <span className="text-white/30 text-[7px] font-bold uppercase tracking-widest block">Status</span>
        <span className="text-white/60 text-[8px] font-black uppercase tracking-widest">
          {percent < 100 ? 'Calibrando Interfaz...' : 'Listo para Colaborar'}
        </span>
      </div>

      <style>{`
        .cubic-bezier {
          transition-timing-function: cubic-bezier(0.23, 1, 0.32, 1);
        }
      `}</style>
    </div>
  );
};
