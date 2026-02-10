
import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  
  const mousePos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    // Verificamos si es un dispositivo con capacidad de hover (Desktop)
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    setIsDesktop(mediaQuery.matches);

    if (!mediaQuery.matches) return;

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      const target = e.target as HTMLElement;
      const hoverable = window.getComputedStyle(target).cursor === 'pointer' || 
                        ['A', 'BUTTON', 'INPUT', 'TEXTAREA'].includes(target.tagName) ||
                        target.closest('a') || target.closest('button');
      
      setIsHovering(!!hoverable);
    };

    const animate = () => {
      const lerpFactor = 0.18;
      
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * lerpFactor;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * lerpFactor;

      if (dotRef.current) {
        const scale = isHovering ? 0 : 1;
        dotRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0) scale(${scale})`;
      }

      if (ringRef.current) {
        const hoverScale = isHovering ? 2.5 : 1;
        const clickScale = isClicking ? 0.7 : 1;
        const finalScale = hoverScale * clickScale;
        
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) scale(${finalScale})`;
        
        if (isHovering) {
          ringRef.current.style.borderColor = 'rgba(0, 56, 255, 0.4)';
          ringRef.current.style.backgroundColor = 'rgba(0, 56, 255, 0.05)';
        } else {
          ringRef.current.style.borderColor = 'rgba(0, 56, 255, 0.8)';
          ringRef.current.style.backgroundColor = 'transparent';
        }
      }

      rafId.current = requestAnimationFrame(animate);
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  // No renderizamos nada si no es escritorio
  if (!isDesktop) return null;

  return (
    <>
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 border-[1.5px] border-blue-600 rounded-full pointer-events-none z-[9999] -ml-4 -mt-4 transition-[border-color,background-color] duration-500 ease-out will-change-transform"
      >
        <div className="absolute inset-0 rounded-full bg-radial-gradient from-blue-600/5 to-transparent opacity-30"></div>
      </div>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-blue-600 rounded-full pointer-events-none z-[10000] -ml-[3px] -mt-[3px] shadow-[0_0_15px_rgba(0,56,255,0.4)] transition-transform duration-300 ease-out will-change-transform"
      />
    </>
  );
};
