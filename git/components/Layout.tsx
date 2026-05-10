import React, { useState, useRef, useEffect, useCallback } from 'react';
import ScrollContext from '../contexts/ScrollContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [scrollY, setScrollY] = useState(0);
  const scrollableContentRef = useRef<HTMLDivElement>(null);
  const scrollData = useRef({
    current: 0,
    target: 0,
    ease: 0.1, // Aumentado de 0.075 para mayor responsividad
  });

  const [contentHeight, setContentHeight] = useState(0);

  // Actualizar la altura del contenido para el scroll "fantasma"
  useEffect(() => {
    const contentEl = scrollableContentRef.current;
    if (!contentEl) {
      return;
    }

    const handleResize = () => {
      setContentHeight(contentEl.scrollHeight);
    };
    
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(contentEl);
    handleResize(); // Llamada inicial para establecer la altura

    return () => {
      resizeObserver.disconnect();
    };
  }, [children]); // FIX: Add children to dependency array to re-calculate height on page change.

  // Manejar eventos de scroll para actualizar el objetivo
  const handleScroll = useCallback(() => {
    scrollData.current.target = window.scrollY;
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // El bucle de animación
  useEffect(() => {
    let animationFrameId: number;

    const update = () => {
      const { current, target, ease } = scrollData.current;
      const diff = target - current;
      const delta = diff * ease;

      if (Math.abs(diff) < 0.1) {
        scrollData.current.current = target;
      } else {
        scrollData.current.current += delta;
      }
      
      setScrollY(scrollData.current.current);

      if (scrollableContentRef.current) {
        scrollableContentRef.current.style.transform = `translate3d(0, -${scrollData.current.current}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(update);
    };

    update();

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <ScrollContext.Provider value={{ scrollY }}>
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden">
        <div ref={scrollableContentRef} className="w-full">
          {children}
        </div>
      </div>
      <div style={{ height: `${contentHeight}px` }} />
    </ScrollContext.Provider>
  );
};

export default Layout;