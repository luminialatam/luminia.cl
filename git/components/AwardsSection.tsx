import React, { useRef, useEffect, useState } from 'react';
import AnimatedWords from './AnimatedWords';

type AspectRatio = 'square' | 'vertical';

const awardsData: { title: string; imageUrl: string; aspectRatio: AspectRatio }[] = [
  {
    title: 'Interfaces Industriales',
    imageUrl: 'https://cdn.chipsa.design/nextapi/optimize?src=https://cdn.chipsa.design/storage/media/3446/rusal.png&w=1920&q=85',
    aspectRatio: 'vertical',
  },
  {
    title: 'Belleza y Salud',
    imageUrl: 'https://cdn.chipsa.design/nextapi/optimize?src=https://cdn.chipsa.design/storage/media/3447/Rectangle-62-(1).png&w=1920&q=85',
    aspectRatio: 'square',
  },
  {
    title: 'Lanzamiento de Nuevos Productos',
    imageUrl: 'https://luminia.cl/content/rayban-luminia.jpg?auto=format,compress',
    aspectRatio: 'vertical',
  },
  {
    title: 'Inmobiliaria y Construcción',
    imageUrl: 'https://cdn.chipsa.design/nextapi/optimize?src=https://cdn.chipsa.design/storage/media/3448/Rectangle-62-(2).png&w=1920&q=85',
    aspectRatio: 'square',
  },
  {
    title: 'Proyectos Especiales',
    imageUrl: 'https://cdn.chipsa.design/nextapi/optimize?src=https://cdn.chipsa.design/storage/media/3455/Rectangle-62-(4).png&w=1920&q=85',
    aspectRatio: 'vertical',
  },
  {
    title: 'Campañas de Moda',
    imageUrl: 'https://images.prismic.io/rejouice-2024/Z1r5Y5bqstJ98aaF_rivian.jpg?auto=format,compress',
    aspectRatio: 'vertical',
  },
  {
    title: 'Branding de Alimentos',
    imageUrl: 'https://luminia.cl/content/im-home-videos-luminia.cl.jpg?auto=format,compress',
    aspectRatio: 'square',
  },
];

const AwardCard: React.FC<{ award: { title: string; imageUrl: string; aspectRatio: AspectRatio } }> = ({ award }) => {
  const aspectRatioClass = award.aspectRatio === 'square' ? 'aspect-square' : 'aspect-[3/4]';
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [parallaxY, setParallaxY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (wrapperRef.current) {
        const { top, height } = wrapperRef.current.getBoundingClientRect();
        const screenHeight = window.innerHeight;
        if (top < screenHeight && top + height > 0) {
          const scrollPercent = (screenHeight - top) / (screenHeight + height);
          const y = (scrollPercent - 0.5) * -(height * 0.15); // Parallax effect
          setParallaxY(y);
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scale = isHovered ? 1.15 : 1.1;

  return (
    <div
      className="w-[70vw] md:w-[35vw] lg:w-[25vw] flex-shrink-0"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div ref={wrapperRef} className={`relative ${aspectRatioClass} overflow-hidden bg-gray-100 rounded-xl`}>
        <img
          src={award.imageUrl}
          alt={award.title}
          className="w-full h-full object-cover"
          style={{
            transform: `scale(${scale}) translateY(${parallaxY}px)`,
            transition: 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          }}
        />
      </div>
      <div className="mt-4">
        <h3 className="font-normal text-lg text-black">{award.title}</h3>
      </div>
    </div>
  );
};

const AwardsSection: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const carouselRef = useRef<HTMLDivElement>(null);
    const [currentWordIndex, setCurrentWordIndex] = useState(0);

    const slidingWords = [
        { text: 'CONECTA', color: '#1fc2ed' }, // azul
        { text: 'PROVOCA', color: '#fce42d' }, // amarillo
        { text: 'EMOCIONA', color: '#d137e5' }  // fucsia
    ];
    
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentWordIndex(prevIndex => (prevIndex + 1) % slidingWords.length);
        }, 2500);
        return () => clearInterval(interval);
    }, [slidingWords.length]);

    useEffect(() => {
        const handleScroll = () => {
            if (!sectionRef.current || !carouselRef.current) return;

            const sectionRect = sectionRef.current.getBoundingClientRect();
            const carouselWidth = carouselRef.current.scrollWidth;
            const windowWidth = window.innerWidth;
            const windowHeight = window.innerHeight;

            const scrollableDist = sectionRect.height - windowHeight;
            if (scrollableDist <= 0) return;

            if (sectionRect.top <= 0 && sectionRect.bottom >= windowHeight) {
                const scrollProgress = Math.min(1, Math.max(0, -sectionRect.top / scrollableDist));
                
                const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
                const easedProgress = easeInOutCubic(scrollProgress);

                const maxTranslateX = carouselWidth - windowWidth;
                const translateX = -easedProgress * maxTranslateX;

                carouselRef.current.style.transform = `translate3d(${translateX}px, 0, 0)`;
                carouselRef.current.style.willChange = 'transform';
            } else if (sectionRect.top > 0) {
                 carouselRef.current.style.transform = 'translate3d(0, 0, 0)';
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        
        const handleResize = () => handleScroll();
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <section className="bg-white pt-20 md:pt-32 pb-20 md:pb-32">
            <div className="max-w-3xl mx-auto text-center px-6 mb-16">
                 <div className="max-w-lg mx-auto">
                    <AnimatedWords
                        as="p"
                        text="Utilizamos la tecnología de IA más avanzada para crear narrativas de marca auténticas."
                        className="text-md md:text-lg font-light text-gray-500 mb-8"
                    />
                 </div>
                 <h2 className="text-6xl md:text-8xl lg:text-9xl font-stroy !leading-none text-black flex flex-wrap justify-center items-center gap-x-4">
                    <span>INSPIRA Y</span>
                    <div className="relative w-[8.5ch] h-[1em] text-left">
                        {slidingWords.map((word, index) => (
                            <span
                                key={index}
                                className="absolute inset-0 transition-all duration-1000 ease-elegant text-center"
                                style={{
                                    transform: currentWordIndex === index ? 'translateX(0)' : (index < currentWordIndex ? 'translateX(-100%)' : 'translateX(100%)'),
                                    opacity: currentWordIndex === index ? 1 : 0,
                                    color: word.color,
                                }}
                            >
                                {word.text}
                            </span>
                        ))}
                    </div>
                </h2>
                <AnimatedWords
                    as="p"
                    text="Proyectos Visuales y Creatividad Sin Límites"
                    className="text-xl md:text-2xl font-light text-gray-700 mt-8"
                />
            </div>

            <div
                ref={sectionRef}
                className="relative"
                style={{ height: '300vh' }}
            >
                <div
                    className="sticky top-0 w-full h-screen overflow-hidden flex items-center"
                >
                    <div
                        ref={carouselRef}
                        className="flex w-max items-center gap-8 pl-[10vw]"
                    >
                       {awardsData.map((award, index) => (
                           <div key={index}>
                               <AwardCard award={award} />
                           </div>
                       ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AwardsSection;