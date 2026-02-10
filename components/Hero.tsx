import React, { useEffect, useRef, useState } from 'react';

const InteractiveText: React.FC<{ text: string, className?: string, isMainTitle?: boolean }> = ({ text, className, isMainTitle }) => {
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const lastUpdate = useRef<number>(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Solo aplicar si es un dispositivo con puntero y capacidad de hover
      if (!window.matchMedia("(hover: hover)").matches) return;

      const now = performance.now();
      if (now - lastUpdate.current < 12) return; 
      lastUpdate.current = now;

      const { clientX: mx, clientY: my } = e;
      const radius = isMainTitle ? 280 : 180;

      letterRefs.current.forEach((letter) => {
        if (!letter) return;
        const rect = letter.getBoundingClientRect();
        const lx = rect.left + rect.width / 2;
        const ly = rect.top + rect.height / 2;
        const dx = mx - lx;
        const dy = my - ly;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < radius) {
          const power = Math.pow((radius - dist) / radius, 1.4);
          const moveX = (dx / dist) * power * (isMainTitle ? -30 : -45);
          const moveY = (dy / dist) * power * (isMainTitle ? -20 : -55);
          
          letter.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) scale(${1 + power * 0.18}) rotate(${moveX * 0.1}deg)`;
          if (!isMainTitle) letter.style.color = '#0038FF';
        } else {
          letter.style.transform = `translate3d(0, 0, 0) scale(1) rotate(0deg)`;
          if (!isMainTitle) letter.style.color = 'inherit';
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMainTitle]);

  return (
    <div className={`flex ${isMainTitle ? 'flex-nowrap' : 'flex-wrap'} justify-center ${className}`}>
      {text.split('').map((char, i) => (
        <span
          key={i}
          ref={(el) => { letterRefs.current[i] = el; }}
          className="inline-block transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) will-change-transform"
          style={{ 
            display: char === ' ' ? 'inline' : 'inline-block',
            transitionDelay: `${i * 12}ms`
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </div>
  );
};

export const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const avatarRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => setIsVisible(true), 150);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);

    const handleScroll = () => {
      setScrollOffset(window.pageYOffset);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      
      if (glareRef.current) {
        glareRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
      }

      if (window.matchMedia("(hover: hover)").matches && avatarRef.current) {
        const rect = avatarRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = (clientX - centerX) / 45;
        const dy = (clientY - centerY) / 45;
        avatarRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotateX(${-dy * 0.6}deg) rotateY(${dx * 0.6}deg)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, []);

  const avatarParallax = `translateY(${scrollOffset * 0.1}px)`;

  return (
    <section ref={sectionRef} className="relative min-h-[92dvh] md:min-h-[90vh] flex flex-col items-center justify-center bg-white overflow-hidden pt-20 md:pt-40 pb-12 md:pb-16 select-none">
      
      {/* Luz ambiental interactiva */}
      <div 
        ref={glareRef}
        className="fixed top-0 left-0 w-[700px] h-[700px] bg-blue-600/[0.04] blur-[130px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 z-0 hidden md:block"
        style={{ willChange: 'transform' }}
      ></div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center z-10">
        
        <div className="flex flex-col items-center justify-center w-full" style={{ perspective: '2000px' }}>
          
          {/* LÍNEA 1: I'm [AVATAR] Diego */}
          <div className="flex flex-row items-center justify-center gap-1 sm:gap-2 md:gap-3 lg:gap-4 w-full mb-0">
            
            <div className={`flex items-center shrink-0 reveal-hidden reveal-slide-left reveal-delay-1 ${isVisible ? 'reveal-visible' : ''}`}>
              <InteractiveText 
                text="I'm" 
                className="font-serif italic text-[11vw] sm:text-7xl md:text-8xl lg:text-[10vw] text-zinc-950 leading-none" 
              />
            </div>

            <div 
              ref={avatarRef}
              className={`relative z-20 w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-[380px] lg:h-[380px] transition-all duration-700 ease-out flex items-center justify-center shrink-0 reveal-hidden reveal-zoom reveal-delay-2 ${isVisible ? 'reveal-visible' : ''}`}
              style={{ 
                transformStyle: 'preserve-3d',
                transform: window.innerWidth < 768 ? `${avatarParallax}` : undefined
              }}
            >
              <div 
                className="relative w-full h-full overflow-visible animate-float-premium"
                style={{
                  // MÁSCARA RADIAL AVANZADA PARA INTEGRACIÓN TOTAL
                  WebkitMaskImage: 'radial-gradient(circle at center, black 48%, transparent 95%)',
                  maskImage: 'radial-gradient(circle at center, black 48%, transparent 95%)'
                }}
              >
                <img 
                  src="https://i.ibb.co/nsH9dp6H/Dise-o-sin-t-tulo-2-artguru.png" 
                  alt="Diego - Desarrollador de Software y Experto en Estrategia Digital" 
                  className="w-full h-full object-contain object-bottom relative z-20 drop-shadow-[0_20px_40px_rgba(0,0,0,0.05)] md:drop-shadow-[0_50px_100px_rgba(0,0,0,0.03)] transition-all duration-700 hover:scale-[1.02]"
                />
                
                {/* Desvanecimiento inferior absoluto */}
                <div className="absolute bottom-0 left-0 right-0 h-[12%] bg-gradient-to-t from-white to-transparent z-30 pointer-events-none"></div>
              </div>
            </div>

            <div className={`flex items-center shrink-0 reveal-hidden reveal-slide-right reveal-delay-1 ${isVisible ? 'reveal-visible' : ''}`}>
              <InteractiveText 
                text="Diego" 
                className="font-serif italic text-[11vw] sm:text-7xl md:text-8xl lg:text-[10vw] text-zinc-950 leading-none" 
              />
            </div>
          </div>

          {/* LÍNEA 2: DESARROLLADOR - H1 PARA SEO */}
          <h1 className={`relative w-full text-center py-0 px-4 overflow-visible mb-12 md:mb-20 reveal-hidden reveal-delay-3 ${isVisible ? 'reveal-visible' : ''}`}>
             <InteractiveText 
              isMainTitle
              text="DESARROLLADOR" 
              className="text-[10.5vw] sm:text-7xl md:text-8xl lg:text-[9vw] font-[1000] text-[#0038FF] leading-none tracking-[-0.07em] uppercase whitespace-nowrap drop-shadow-[0_0_60px_rgba(0,56,255,0.06)]" 
            />
          </h1>

          {/* Call to Action */}
          <div className={`flex flex-col sm:flex-row justify-center gap-7 reveal-hidden reveal-delay-4 px-6 w-full sm:w-auto ${isVisible ? 'reveal-visible' : ''}`}>
            <a 
              href="https://wa.link/uu1x7b" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-6 px-10 py-5 sm:px-14 sm:py-7 bg-zinc-950 text-white rounded-full font-black uppercase tracking-[0.35em] text-[9px] sm:text-[11px] md:text-[13px] transition-all duration-500 hover:bg-[#0038FF] hover:shadow-[0_30px_60px_-15px_rgba(0,56,255,0.5)] active:scale-95 overflow-hidden w-full sm:w-auto justify-center"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-premium-shimmer pointer-events-none"></div>
              <span className="relative z-10">Empecemos hoy</span>
              <div className="relative z-10 w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-[#0038FF] transition-all duration-700">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float-premium {
          0%, 100% { transform: translateY(0) rotate(0) scale(1); }
          33% { transform: translateY(-7px) rotate(0.2deg) scale(1.004); }
          66% { transform: translateY(-3px) rotate(-0.2deg) scale(0.996); }
        }
        .animate-float-premium {
          animation: float-premium 6s cubic-bezier(0.45, 0, 0.55, 1) infinite;
        }
        @keyframes premium-shimmer {
          0% { transform: translate3d(-150%, 0, 0) skewX(-25deg); }
          100% { transform: translate3d(150%, 0, 0) skewX(-25deg); }
        }
        .group-hover\\:animate-premium-shimmer {
          animation: premium-shimmer 1.8s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }
      `}</style>
    </section>
  );
};