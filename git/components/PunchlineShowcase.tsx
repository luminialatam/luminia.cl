import React, { useState, useEffect, useRef } from 'react';

const PunchlineShowcase: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [scrollProgress, setScrollProgress] = useState(0);

    const carouselImages1 = [
        "https://wondermake.xyz/thumbs/support-06-4009_showcase-media-retina.jpg",
        "https://wondermake.xyz/thumbs/support-12-49188_showcase-media-retina.png",
        "https://wondermake.xyz/thumbs/support-16-15701_showcase-media-retina.png",
        "https://wondermake.xyz/thumbs/support-15-82783_showcase-media-retina.png",
        "https://wondermake.xyz/thumbs/support-08-6382_showcase-media-retina.jpg",
        "https://wondermake.xyz/thumbs/support-13-24490_showcase-media-retina.png",
    ];

    const carouselImages2 = [
        "https://wondermake.xyz/thumbs/support-05-82882_showcase-media-retina.png",
        "https://wondermake.xyz/thumbs/support-11-80406_showcase-media-retina.png",
        "https://wondermake.xyz/thumbs/support-01-81572_showcase-media-retina.png",
        "https://wondermake.xyz/thumbs/support-07-7782_showcase-media-retina.png",
        "https://wondermake.xyz/thumbs/support-14-34184_showcase-media-retina.png",
    ];

    const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;

    useEffect(() => {
        const handleScroll = () => {
            if (sectionRef.current) {
                const { top, height } = sectionRef.current.getBoundingClientRect();
                const screenHeight = window.innerHeight;
                // Progress from 0 to 1 as the section comes into view and exits
                const progress = Math.max(0, Math.min(1, (screenHeight - top) / (screenHeight + height / 2)));
                setScrollProgress(progress);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initial state

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const href = e.currentTarget.getAttribute('href');
        if (href) {
            const navigateEvent = new CustomEvent('navigate', { detail: { path: href } });
            window.dispatchEvent(navigateEvent);
        }
    };

    const contentServices = [
        'Diseño de Anuncios',
        'Landing Pages',
        'Diseño Gráfico',
        'Copywriting',
        'Ilustración',
        'Producción Creativa',
        'Motion y Animación',
        'Dirección de Arte'
    ];

    const easedProgress = easeInOutCubic(scrollProgress);
    
    const textOpacity = Math.min(1, easedProgress * 2);
    const textTranslateY = 20 - easedProgress * 20;

    return (
        <section 
            ref={sectionRef} 
            className="min-h-screen w-full relative py-20 md:pt-20 md:pb-28 px-6 flex items-center justify-center overflow-hidden" 
            style={{ backgroundColor: '#ffffff' }}
        >
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                {/* Left Column */}
                <div 
                    className="relative z-10 text-black"
                    style={{ opacity: textOpacity, transform: `translateY(${textTranslateY}%)`, transition: 'opacity 0.5s, transform 0.5s' }}
                >
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-black mb-8 leading-tight">
                        <span className="font-stroy uppercase text-5xl md:text-6xl lg:text-8xl block mb-2">
                            CONTENIDOS
                        </span>
                        Conexiones duraderas.
                    </h2>
                    <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-lg">
                        Creamos narrativas que inspiran y convierten, de videos potentes a copys que resuenan.
                    </p>
                    
                    <div className="flex flex-wrap gap-3 mt-8">
                        {contentServices.map(service => (
                            <a 
                                key={service}
                                href="#"
                                onClick={(e) => e.preventDefault()}
                                className="inline-block text-black border-2 border-dotted border-black/60 rounded-full px-4 py-2 text-sm lg:text-base hover:bg-black hover:text-white hover:border-black transition-colors duration-300"
                            >
                                {service}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Right Column */}
                 <div className="relative w-full z-10">
                    <div className="--ui-relative" style={{ width: '120%', marginLeft: '-15%' }}>
                        <div className="part-showcase">
                          <div className="ui-carousel">
                            <div className="ui-carousel_container">
                              {[...carouselImages1, ...carouselImages1].map((src, i) => <img key={i} src={src} className="part-showcase_media" alt={`Showcase image ${i+1}`}/>)}
                            </div>
                          </div>
                          <div className="ui-carousel">
                            <div className="ui-carousel_container">
                              {[...carouselImages2, ...carouselImages2].map((src, i) => <img key={i} src={src} className="part-showcase_media" alt={`Showcase image ${i+1}`}/>)}
                            </div>
                          </div>
                        </div>
                    </div>
                    <div className="w-full flex justify-end mt-8">
                         <a 
                            href="/proyectos" 
                            onClick={handleNavClick}
                            className="inline-flex items-center text-black font-semibold group text-base lg:text-lg pb-1 border-b-2 border-dotted border-black/70 hover:border-black transition-colors"
                        >
                            Ver Proyectos de Contenido
                            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-2">→</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PunchlineShowcase;