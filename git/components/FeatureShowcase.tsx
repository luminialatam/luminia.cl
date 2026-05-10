import React, { useState, useEffect, useRef } from 'react';

const slideshowImages = [
    'https://luminia.cl/content/proyectos/branding-diseno-packaging-luminia.cl.jpg',
    'https://luminia.cl/content/proyectos/branding-diseno-packaging2-luminia.cl.jpg',
    'https://luminia.cl/content/proyectos/branding-diseno-packaging3-luminia.cl.jpg',
    'https://luminia.cl/content/proyectos/branding-diseno-packaging4-luminia.cl.jpg',
    'https://luminia.cl/content/proyectos/branding-diseno-packaging5-luminia.cl.jpg',
];

const FeatureShowcase: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [activeIndices, setActiveIndices] = useState<{ current: number, previous: number | null }>({ current: 0, previous: null });

    const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;

    useEffect(() => {
        const imageInterval = setInterval(() => {
            setActiveIndices(prev => ({
                current: (prev.current + 1) % slideshowImages.length,
                previous: prev.current,
            }));
        }, 4000); // Change image every 4 seconds

        return () => clearInterval(imageInterval);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            if (sectionRef.current) {
                const { top, height } = sectionRef.current.getBoundingClientRect();
                const screenHeight = window.innerHeight;
                // Progress from 0 to 1 as the section scrolls through the viewport
                const progress = Math.max(0, Math.min(1, (screenHeight - top) / (screenHeight + height)));
                setScrollProgress(progress);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Set initial state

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

    const keyServices = [
        'Naming', 
        'Estrategia y Posicionamiento', 
        'Identidad Visual', 
        'Diseño de Packaging', 
        'Guías y Plantillas', 
        'IA y Herramientas'
    ];

    const easedProgress = easeInOutCubic(scrollProgress);
    // Interpolate values for transforms based on scroll progress
    const leftColX = -50 + easedProgress * 50;
    const rightColX = 50 - easedProgress * 50;
    const phoneY = 30 - easedProgress * 30; // Starts from further down
    const phoneRotate = -10 + easedProgress * 10;

    return (
        <section ref={sectionRef} className="px-6 overflow-hidden relative min-h-screen w-full flex items-center justify-center" style={{ backgroundColor: '#ffffff' }}>
            <div className="max-w-7xl mx-auto w-full h-full relative">
                
                {/* Left Column */}
                <div 
                    className="absolute top-[-15%] left-[-2%] xl:left-[3%] w-auto md:w-1/3 -translate-y-1/2"
                    style={{ transform: `translate3d(${leftColX}%, -50%, 0)`, opacity: scrollProgress > 0.1 ? 1 : 0, transition: 'opacity 0.5s' }}
                >
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-black mb-4 leading-tight">
                        <span className="font-stroy uppercase text-5xl md:text-6xl lg:text-7xl block mb-2">BRANDING</span>
                        Identidades distintivas diseñadas para crecer.
                    </h2>
                    <a 
                        href="/proyectos" 
                        onClick={handleNavClick} 
                        className="inline-flex items-center text-black font-semibold group text-base lg:text-lg mt-8 pb-1 border-b-2 border-dotted border-black/70 hover:border-black transition-colors"
                    >
                        Ver Proyectos de Branding
                        <span className="ml-2 transition-transform duration-300 group-hover:translate-x-2">→</span>
                    </a>
                </div>

                {/* Center Phone Mockup */}
                <div 
                    className="absolute top-[-15%] left-1/2 -translate-x-1/2 -translate-y-1/2"
                    style={{ 
                        transform: `translate3d(-40%, calc(-60% + ${phoneY}vh), 0) rotate(${phoneRotate}deg)`,
                        transformOrigin: 'bottom center',
                        transition: 'transform 0.1s linear'
                    }}
                >
                    <div className="w-[290px] h-[580px] md:w-[311px] md:h-[621px] bg-gray-200 rounded-[40px] shadow-2xl flex items-center justify-center p-4 border-4 border-gray-300">
                        <div className="w-full h-full bg-gray-100 rounded-[20px] overflow-hidden relative screen-shine">
                            {/* Render previous image for swipe-out animation */}
                            {activeIndices.previous !== null && (
                                <img
                                    key={activeIndices.previous}
                                    src={slideshowImages[activeIndices.previous]}
                                    alt={`Slideshow image ${activeIndices.previous + 1}`}
                                    className="absolute inset-0 w-full h-full object-cover animate-swipe-out"
                                />
                            )}
                            {/* Render current image for swipe-in animation */}
                            <img
                                key={activeIndices.current}
                                src={slideshowImages[activeIndices.current]}
                                alt={`Slideshow image ${activeIndices.current + 1}`}
                                className="absolute inset-0 w-full h-full object-cover animate-swipe-in"
                            />
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div 
                    className="absolute top-[-15%] right-[-5%] xl:right-[0%] w-auto md:w-1/3 -translate-y-1/2"
                    style={{ transform: `translate3d(${rightColX}%, -50%, 0)`, opacity: scrollProgress > 0.1 ? 1 : 0, transition: 'opacity 0.5s' }}
                >
                    <h3 className="text-xl md:text-2xl font-bold text-black mb-6">Servicios Clave</h3>
                    <div className="flex flex-wrap gap-3">
                        {keyServices.map(service => (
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
            </div>
        </section>
    );
};

export default FeatureShowcase;