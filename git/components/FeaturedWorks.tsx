import React, { useState, useRef, useEffect } from 'react';
import WorkItem from './WorkItem';
import AnimatedWords from './AnimatedWords';

// FIX: Corrected the type of the 'works' array to make 'imageUrls' a mutable string array,
// rather than a 'readonly' one, which resolves the type incompatibility with the WorkItem component props.
const works = [
  {
    title: "Adidas",
    imageUrl: "https://luminia.cl/content/adidas-running-luminia.cl.jpg?auto=format,compress",
    imageUrls: [
      "https://luminia.cl/content/adidas-running-luminia.cl.jpg",
      "https://luminia.cl/content/adidas-running2.jpg",
      "https://luminia.cl/content/adidas-running-3.jpg"
    ],
    logoUrl: "https://luminia.cl/content/adidas_logo.svg",
    videoUrl: "https://luminia.cl/content/adidas.mp4",
    logoSize: 'large' as const,
    hasOverlay: false,
  },
  {
    title: "Adidas Showcase",
    imageUrl: "https://luminia.cl/content/im-home-videos-luminia.cl.jpg?auto=format,compress",
    logoUrl: "https://luminia.cl/content/adidas_logo.svg",
    videoUrl: "https://luminia.cl/content/adidas-comercial480-luminia.cl.mp4",
    logoSize: 'large' as const,
    hasOverlay: true,
  },
  {
    title: "Rayban",
    imageUrl: "https://luminia.cl/content/rayban-luminia.jpg?auto=format,compress",
    logoUrl: "https://luminia.cl/content/ray-ban.svg",
    videoUrl: "https://luminia.cl/content/rayban-luminia.mp4",
    logoSize: 'large' as const,
    hasOverlay: false,
  }
];

const FeaturedWorks: React.FC = () => {
  const [offsetY, setOffsetY] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredWorkTitle, setHoveredWorkTitle] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const { top } = sectionRef.current.getBoundingClientRect();
        const speed = 0.1; // Parallax speed factor
        setOffsetY(top * -speed);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial position

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (href) {
        const navigateEvent = new CustomEvent('navigate', { detail: { path: href } });
        window.dispatchEvent(navigateEvent);
    }
  };

  const handleHoverStart = (title: string) => {
    setHoveredWorkTitle(title);
  };

  const handleHoverEnd = () => {
    setHoveredWorkTitle(null);
  };

  const firstWork = works[0];
  const remainingWorks = works.slice(1);
  const isPairHovered = hoveredWorkTitle !== null;


  return (
    <section 
      id="proyectos" 
      className="py-10 md:py-20 px-6 bg-black"
      ref={sectionRef}
      style={{ transform: `translateY(${offsetY}px)` }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <AnimatedWords as="h1" text="PROYECTOS DESTACADOS" className="text-gray-400 text-sm md:text-base uppercase tracking-widest" />
          <a href="/proyectos" onClick={handleLinkClick} className="group text-white text-lg">
            <span className="flex items-center space-x-2">
               <span>Explorar todos los proyectos</span>
               <span>↗</span>
            </span>
            <span className="block max-w-0 group-hover:max-w-full transition-all duration-300 h-0.5 bg-white"></span>
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto overflow-hidden">
        <div className="space-y-6">
          {firstWork && (
            <WorkItem
              key={0}
              {...firstWork}
              index={0}
              featured={true}
            />
          )}

          <div className="py-10 md:py-16">
              <AnimatedWords
                  as="p"
                  text="Marketing de precisión, aseguramos el éxito y el crecimiento de tu marca en el competitivo entorno digital."
                  className="text-[27px] md:text-[34px] lg:text-[40px] leading-none text-gray-200 mb-10 text-justify font-light"
              />
              <a href="/proyectos" onClick={handleLinkClick} className="inline-block text-white group text-2xl">
                  <span className="flex items-center space-x-2">
                     <span>Explora nuestros proyectos</span>
                     <span className="transition-transform group-hover:translate-x-1">↗</span>
                  </span>
                   <span className="block max-w-0 group-hover:max-w-full transition-all duration-300 h-0.5 bg-white"></span>
              </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {remainingWorks.map((work, index) => (
              <WorkItem
                key={index + 1}
                {...work}
                index={index + 1}
                onHoverStart={handleHoverStart}
                onHoverEnd={handleHoverEnd}
                isPairHovered={isPairHovered}
                side={index === 0 ? 'left' : 'right'}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedWorks;