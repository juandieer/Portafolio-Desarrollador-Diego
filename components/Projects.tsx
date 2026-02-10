import React, { useState, useRef, useEffect } from 'react';

interface ProjectProps {
  index: number;
  title: string;
  type: string;
  problem: string;
  solution: string;
  result: string;
  role: string;
  image: string;
  tags: string[];
  status?: string;
  mousePos: { x: number, y: number };
  isVisible: boolean;
}

const ProjectCard: React.FC<ProjectProps> = ({ index, title, type, problem, solution, result, role, image, tags, status, mousePos, isVisible }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (!cardRef.current || !isHovered) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = mousePos.x - rect.left;
    const y = mousePos.y - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 60;
    const rotateY = (centerX - x) / 60;
    
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);

    if (imageRef.current && imageLoaded) {
      const moveX = (x - centerX) / 25;
      const moveY = (y - centerY) / 25;
      imageRef.current.style.transform = `scale(1.1) translate3d(${moveX}px, ${moveY}px, 0)`;
    }
  }, [mousePos, isHovered, imageLoaded]);

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (cardRef.current) {
      cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    }
    if (imageRef.current) {
      imageRef.current.style.transform = `scale(1) translate3d(0, 0, 0)`;
    }
  };

  const formattedIndex = (index + 1).toString().padStart(2, '0');

  return (
    <div 
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`relative group bg-zinc-50/50 border border-zinc-100 rounded-[2rem] overflow-hidden transition-all duration-1000 ease-out flex flex-col h-full shadow-sm hover:shadow-xl hover:bg-white reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}
      style={{ 
        transformStyle: 'preserve-3d',
        transitionDelay: `${index % 2 * 0.2}s`
      }}
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-zinc-100 border-b border-zinc-100">
        <img 
          ref={imageRef}
          src={image} 
          alt={`Proyecto ${title} - ${type}`} 
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-1000 ease-out will-change-transform grayscale-[0.2] group-hover:grayscale-0 ${imageLoaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-105 blur-md'}`}
          loading="lazy"
        />
        
        <div className="absolute top-5 left-5 z-20">
          <div className="px-2.5 py-1 bg-white/90 backdrop-blur-md rounded-full border border-zinc-200/50 shadow-sm">
            <span className="font-mono text-[9px] font-bold text-zinc-400">/{formattedIndex}</span>
          </div>
        </div>

        {status && (
          <div className="absolute top-5 right-5 z-20">
            <div className="px-2.5 py-1 bg-blue-600 text-white rounded-full flex items-center gap-1.5 shadow-lg">
              <span className="text-[7px] font-black uppercase tracking-widest">{status}</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-7 md:p-8 flex flex-col flex-grow relative z-10" style={{ transform: 'translateZ(30px)' }}>
        <div className="mb-5">
          <div className="flex items-center gap-3 mb-2">
             <span className="text-blue-600 text-[8px] font-black uppercase tracking-[0.3em]">{type}</span>
             <div className="h-[1px] flex-grow bg-zinc-100"></div>
          </div>
          <h3 className="text-xl md:text-2xl font-black tracking-tight text-zinc-950 group-hover:text-blue-600 transition-colors duration-300">
            {title}
          </h3>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex flex-col gap-1">
            <span className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest">El Problema</span>
            <p className="text-zinc-600 text-xs leading-relaxed">{problem}</p>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest">Solución & Resultado</span>
            <p className="text-zinc-700 text-xs leading-relaxed font-medium">{result}</p>
          </div>
          <div className="pt-2">
            <span className="text-[8px] font-black text-blue-600 uppercase tracking-widest">Rol: {role}</span>
          </div>
        </div>

        <div className="mt-auto flex flex-wrap gap-1.5">
          {tags.map((tag, i) => (
            <span key={i} className="px-2.5 py-1 bg-white border border-zinc-200 text-zinc-400 rounded-full text-[7px] font-bold uppercase tracking-wider group-hover:text-blue-500 transition-colors">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Projects: React.FC = () => {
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
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.05, rootMargin: "200px" }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, []);

  const projects = [
    {
      title: "Kout Trainer",
      type: "App HealthTech",
      status: "Activo",
      problem: "Centros deportivos que gestionaban datos de atletas de forma manual, causando lentitud en los planes de entrenamiento.",
      solution: "Plataforma de tracking biométrico en tiempo real con analítica avanzada.",
      result: "Mejora del 30% en la eficiencia de los planes deportivos y control total de datos.",
      role: "Lead Developer & Arquitecto de Software",
      image: "https://i.ibb.co/zW5dkyQd/Blue-creative-illustration-modern-Application-on-phone-Instagram-Instagram-Post-1.png",
      tags: ["Salud", "Analítica", "Rendimiento"]
    },
    {
      title: "SaaS Ops Enterprise",
      type: "Plataforma Corporativa",
      status: "Lanzamiento",
      problem: "Cadenas industriales con desconexión total entre sus departamentos operativos y administrativos.",
      solution: "Software centralizado para la automatización de flujos operativos complejos.",
      result: "Reducción drástica de fricción operativa y control digital de toda la producción.",
      role: "Desarrollador Full Stack Senior",
      image: "https://i.ibb.co/1GjK78jP/Post-para-Instagram-Restaurante-delivery-Promo-Verde.png",
      tags: ["Industria", "Automatización", "SaaS"]
    },
    {
      title: "Growth Engine Data",
      type: "Infraestructura Estratégica",
      problem: "Agencias de marketing que invertían presupuestos sin tener claridad absoluta sobre su retorno real (ROI).",
      solution: "Sistema de atribución multicanal y visualización de datos de inversión publicitaria.",
      result: "Control total sobre la inversión publicitaria y optimización basada en datos reales.",
      role: "Estratega de Datos & Backend Dev",
      image: "https://i.postimg.cc/QdKgXrrw/Post-Instagram-Anuncio-Marketing-Digital-Agenda-Tu-Asesoria-Moderno-Fucsia-(3).png",
      tags: ["Datos", "Negocios", "Marketing"]
    },
    {
      title: "Corporate Web UX",
      type: "Desarrollo Web Profesional",
      problem: "Empresas B2B con sitios web obsoletos que proyectaban desconfianza y no atraían nuevos clientes.",
      solution: "Ecosistema digital diseñado para transmitir autoridad y captar prospectos cualificados.",
      result: "Incremento sustancial en la captación de leads y mejora de la imagen corporativa.",
      role: "UX UI Designer & Frontend Developer",
      image: "https://i.postimg.cc/L66ZsFj5/Post-Instagram-Carrusel-Beneficios-Pagina-Web-Turquesa-y-Amarillo.png",
      tags: ["Estrategia", "B2B", "Conversión"]
    }
  ];

  return (
    <section id="proyectos" ref={sectionRef} className="py-12 md:py-16 bg-white relative">
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        
        <div className={`flex flex-col md:flex-row items-start md:items-end justify-between mb-8 md:mb-10 gap-6 reveal-hidden ${isVisible ? 'reveal-visible' : ''}`}>
          <div className="max-w-3xl">
            <h2 className="text-5xl md:text-[6.2vw] font-[950] tracking-tighter leading-none text-zinc-950 uppercase">
              CASOS DE <br /> <span className="text-zinc-300 italic font-serif lowercase">éxito real.</span>
            </h2>
          </div>
          <div className="max-w-xs pb-1">
            <p className="text-zinc-400 text-sm font-light leading-relaxed">
              No mostramos código, mostramos soluciones que han transformado negocios y generado resultados tangibles.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <ProjectCard 
              key={index} 
              index={index}
              {...project} 
              mousePos={mousePos}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
};