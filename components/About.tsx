import React, { useState, useEffect, useRef, useMemo } from 'react';

const FloatingPill: React.FC<{ 
  text: string; 
  rotate: string; 
  x: string; 
  y: string; 
  size: string; 
  z: string;
  mousePos: { x: number, y: number }
}> = ({ text, rotate, x, y, size, z, mousePos }) => {
  const pillRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  
  useEffect(() => {
    if (!pillRef.current) return;
    if (!window.matchMedia("(hover: hover)").matches) return;

    const rect = pillRef.current.getBoundingClientRect();
    const pillCenterX = rect.left + rect.width / 2;
    const pillCenterY = rect.top + rect.height / 2;
    
    const dx = mousePos.x - pillCenterX;
    const dy = mousePos.y - pillCenterY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    const zValue = parseInt(z.replace('z-', '')) || 10;
    const parallaxFactor = zValue / 2000;
    
    let moveX = (mousePos.x - window.innerWidth / 2) * parallaxFactor;
    let moveY = (mousePos.y - window.innerHeight / 2) * parallaxFactor;
    
    const magneticRadius = 250;
    if (distance < magneticRadius) {
      const magnetPower = Math.pow(1 - distance / magneticRadius, 2) * 20;
      moveX += (dx / distance) * magnetPower;
      moveY += (dy / distance) * magnetPower;
    }

    let tiltX = 0;
    let tiltY = -10; 
    let skewX = 0;

    if (isHovered) {
      const relX = (mousePos.x - rect.left) / rect.width - 0.5;
      const relY = (mousePos.y - rect.top) / rect.height - 0.5;
      tiltX = -relY * 35; 
      tiltY = relX * 35;  
      skewX = relX * 5;   
    } else {
      tiltY = -10 + (dx * 0.02);
      tiltX = -(dy * 0.02);
    }
    
    pillRef.current.style.transform = `
      translate3d(${moveX}px, ${moveY}px, ${isHovered ? '60px' : '0px'}) 
      rotate(${rotate}) 
      rotateX(${tiltX}deg) 
      rotateY(${tiltY}deg)
      skewX(${skewX}deg)
      scale(${isClicked ? 0.92 : (isHovered ? 1.15 : 1)})
    `;
    
    const glare = pillRef.current.querySelector('.pill-glare') as HTMLElement;
    if (glare && isHovered) {
      const relX = ((mousePos.x - rect.left) / rect.width) * 100;
      const relY = ((mousePos.y - rect.top) / rect.height) * 100;
      glare.style.background = `radial-gradient(circle at ${relX}% ${relY}%, rgba(255,255,255,0.8) 0%, transparent 60%)`;
      glare.style.opacity = '0.4';
    } else if (glare) {
      glare.style.opacity = '0';
    }
  }, [mousePos, rotate, z, isHovered, isClicked]);

  const handleClick = () => {
    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 200);
  };

  return (
    <div
      ref={pillRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseDown={handleClick}
      className={`absolute bg-white px-7 py-4 rounded-full transition-all duration-500 ease-out cursor-none group ${z} select-none overflow-hidden hidden md:block shadow-[0_15px_35px_rgba(0,0,0,0.1)]`}
      style={{
        left: x,
        top: y,
        transformStyle: 'preserve-3d',
      }}
    >
      <div className="pill-glare absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-300 z-10"></div>
      <span 
        className={`relative z-20 block font-serif italic text-black ${size} whitespace-nowrap group-hover:text-[#0038FF] transition-colors duration-300`}
        style={{ transform: 'translateZ(40px)' }}
      >
        {text}
      </span>
    </div>
  );
};

export const About: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, []);

  const pills = useMemo(() => [
    { text: "Desarrollador de Software", rotate: "-6deg", x: "5%", y: "5%", size: "text-lg md:text-2xl", z: "z-30" },
    { text: "Growth Marketing", rotate: "4deg", x: "30%", y: "2%", size: "text-base md:text-xl", z: "z-40" },
    { text: "Consultoría de Software", rotate: "-2deg", x: "20%", y: "24%", size: "text-lg md:text-2xl", z: "z-50" },
    { text: "SaaS Builder", rotate: "8deg", x: "45%", y: "15%", size: "text-xl md:text-3xl", z: "z-60" },
    { text: "Desarrollo Web Profesional", rotate: "-8deg", x: "8%", y: "35%", size: "text-base md:text-xl", z: "z-20" },
    { text: "Agencia Digital", rotate: "5deg", x: "28%", y: "48%", size: "text-lg md:text-2xl", z: "z-30" },
    { text: "Marketing Digital", rotate: "-10deg", x: "52%", y: "38%", size: "text-xl md:text-3xl", z: "z-70" },
    { text: "Creación de Webs", rotate: "3deg", x: "15%", y: "12%", size: "text-lg md:text-2xl", z: "z-50" },
    { text: "UX/UI Design", rotate: "-12deg", x: "40%", y: "28%", size: "text-base md:text-lg", z: "z-30" },
    { text: "Estrategia Digital", rotate: "7deg", x: "2%", y: "18%", size: "text-base md:text-xl", z: "z-10" },
    { text: "Optimización SEO", rotate: "-4deg", x: "65%", y: "5%", size: "text-sm md:text-base", z: "z-20" },
    { text: "Automatización", rotate: "12deg", x: "75%", y: "25%", size: "text-lg md:text-2xl", z: "z-50" },
    { text: "Product Growth", rotate: "-6deg", x: "85%", y: "10%", size: "text-base md:text-xl", z: "z-40" },
    { text: "Sistemas Escalables", rotate: "2deg", x: "55%", y: "55%", size: "text-sm md:text-lg", z: "z-20" },
    { text: "Clean Code", rotate: "-15deg", x: "78%", y: "42%", size: "text-base", z: "z-10" },
    { text: "Escalabilidad SaaS", rotate: "5deg", x: "3%", y: "55%", size: "text-lg", z: "z-5" },
    { text: "Liderazgo Técnico", rotate: "10deg", x: "18%", y: "65%", size: "text-base", z: "z-10" },
    { text: "Full Stack Developer", rotate: "-4deg", x: "88%", y: "58%", size: "text-lg", z: "z-20" },
    { text: "Conversión Digital", rotate: "-20deg", x: "92%", y: "30%", size: "text-sm", z: "z-5" },
  ], []);

  const firstHalfPills = pills.slice(0, Math.ceil(pills.length / 2));
  const secondHalfPills = pills.slice(Math.ceil(pills.length / 2));

  return (
    <section 
      id="sobre-mi" 
      ref={sectionRef}
      className="relative min-h-[60vh] md:min-h-[70vh] bg-[#0038FF] overflow-hidden flex flex-col py-12 md:py-24 w-full"
      style={{ perspective: '2000px' }}
    >
      <div className={`max-w-7xl mx-auto w-full relative z-[100] flex flex-col lg:flex-row justify-between items-start gap-10 pointer-events-none mb-10 px-6 md:px-12 reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}>
        <div className="max-w-4xl">
          <h2 className="text-white font-black text-6xl sm:text-7xl md:text-[5.5vw] leading-[0.85] tracking-[-0.05em] uppercase mb-6">
            ESTRATEGIA <br /> & DESARROLLO
          </h2>
          <p className="font-serif italic text-white text-3xl sm:text-4xl md:text-[2.8vw] leading-tight mb-6">
            construyo activos digitales rentables.
          </p>
          <div className="max-w-xl">
            <p className="text-white/80 text-base md:text-lg font-light leading-relaxed tracking-wide opacity-90">
              Como <strong>desarrollador de software</strong> y estratega, fusiono la precisión técnica con la psicología del marketing para crear ecosistemas digitales optimizados para la máxima conversión y escalabilidad.
            </p>
          </div>
        </div>

        <div className="flex lg:flex-col items-start md:items-end text-right self-start md:self-center pointer-events-auto">
          <a 
            href="https://wa.link/uu1x7b" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group bg-white text-[#0038FF] px-10 py-5 md:px-7 md:py-3 rounded-full font-black uppercase tracking-widest text-[11px] md:text-[9px] hover:scale-105 active:scale-95 transition-all shadow-2xl flex items-center gap-3"
          >
            <span>RESERVAR CONSULTORÍA</span>
            <div className="w-2 h-2 md:w-1 md:h-1 bg-blue-600 rounded-full group-hover:animate-ping"></div>
          </a>
        </div>
      </div>

      <div className={`relative flex-grow min-h-[400px] md:min-h-[500px] w-full transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} 
           style={{ transformStyle: 'preserve-3d' }}>
        
        {/* Pills interactivos */}
        <div className="hidden md:block absolute inset-0 w-full">
          {pills.map((pill, index) => (
            <FloatingPill 
              key={index} 
              {...pill} 
              mousePos={mousePos}
            />
          ))}
        </div>

        {/* Layout móvil */}
        <div className="md:hidden absolute inset-0 flex flex-col justify-center gap-8 overflow-hidden py-4 w-full">
          <div className="flex animate-marquee-slow whitespace-nowrap w-full">
            {[...firstHalfPills, ...firstHalfPills].map((pill, index) => (
              <div
                key={index}
                className="inline-block bg-white px-6 py-4 rounded-full shadow-lg mx-3 active:scale-95 transition-transform"
                style={{ transform: `rotate(${parseInt(pill.rotate) / 2.5}deg)` }}
              >
                <span className="font-serif italic text-black text-sm whitespace-nowrap">
                  {pill.text}
                </span>
              </div>
            ))}
          </div>
          
          <div className="flex animate-marquee-slow-reverse whitespace-nowrap w-full">
            {[...secondHalfPills, ...secondHalfPills].map((pill, index) => (
              <div
                key={index}
                className="inline-block bg-white/10 backdrop-blur-md px-6 py-4 rounded-full shadow-lg mx-3 active:scale-95 transition-transform"
                style={{ transform: `rotate(${parseInt(pill.rotate) / 2.5}deg)` }}
              >
                <span className="font-serif italic text-white text-sm whitespace-nowrap">
                  {pill.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-[-5%] left-[-5%] w-[40%] h-[40%] bg-white/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute top-[-5%] right-[-5%] w-[35%] h-[35%] bg-blue-400/10 blur-[100px] rounded-full pointer-events-none"></div>

      <style>{`
        @keyframes marquee-mobile {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-mobile-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-slow {
          animation: marquee-mobile 25s linear infinite;
          width: max-content;
        }
        .animate-marquee-slow-reverse {
          animation: marquee-mobile-reverse 30s linear infinite;
          width: max-content;
        }
      `}</style>
    </section>
  );
};