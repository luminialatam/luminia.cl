

import React, { useState, useEffect, useRef } from 'react';
import AnimatedWords from './AnimatedWords';

const CaseHighlight: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            if (sectionRef.current) {
                const { top, height } = sectionRef.current.getBoundingClientRect();
                const screenHeight = window.innerHeight;
                // Calculate progress from 0 when top is at bottom of viewport, to 1 when bottom is at top of viewport
                const progress = Math.max(0, Math.min(1, (screenHeight - top) / (screenHeight + height)));
                setScrollProgress(progress);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Set initial state on mount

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

    // Interpolate values based on scroll progress
    const media1X = 5 + scrollProgress * 50; // Moves from 5% to 55%
    const media2X = 10 + scrollProgress * 70; // Moves from 50% to 40%
    const media3X = -10 - scrollProgress * 40; // Moves from -10% to -50%
    const articleX = -5 + scrollProgress * 30; // Moves from -5% to 25%

    return (
        <section ref={sectionRef} className="bg-white py-20 md:pt-20 md:pb-28 px-6 overflow-hidden relative min-h-[160vh]">
            <div className="max-w-7xl mx-auto relative h-[100vh]">
                <div className="absolute top-[-100px] left-0 w-full z-10">
                    <AnimatedWords 
                        as="h2"
                        text="Casos de Éxito en IA y Branding"
                        className="text-4xl md:text-5xl lg:text-6xl font-medium w-full md:w-1/2"
                    />
                </div>

                <div className="absolute inset-0">
                    {/* Media 1 */}
                    <div className="absolute top-[10%] left-[25%] w-[30%]" style={{ transform: `translateX(${media1X}%)` }}>
                        <figure className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                            <img src="https://luminia.cl/content/luminia-3.4-diseno-web-design.jpg" alt="Caso de estudio Dove" className="w-full h-full object-cover" />
                        </figure>
                    </div>

                    {/* Media 2 */}
                    <div className="absolute top-[20%] left-[60%] w-[25%]" style={{ transform: `translateX(${media2X}%)` }}>
                        <figure className="aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl">
                            <video 
                        src="https://luminia.cl/content/maui-and-sons.mp4"
                        autoPlay 
                        loop 
                        muted 
                        playsInline
                        className="w-full h-full object-cover" />
                        </figure>
                    </div>

                    {/* Media 3 */}
                    <div className="absolute top-[70%] left-[10%] w-[25%]" style={{ transform: `translateX(${media3X}%)` }}>
                        <figure className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                            <img src="https://luminia.cl/content/equipo-luminia-reunion.jpg" alt="Equipo Luminia" className="w-full h-full object-cover" />
                        </figure>
                    </div>
                    
                   
                    
                    {/* Article */}
                    <article className="absolute top-[80%] left-[30%] w-full md:w-1/3 p-4" style={{ transform: `translateX(${articleX}%)` }}>
                        <p className="text-lg text-gray-500 mb-2">El Equipo</p>
                        <AnimatedWords
                            as="h3"
                            text="Somos arquitectos digitales, soñadores y constructores de realidades que inspiran."
                            className="text-xl md:text-2xl mb-6"
                        />
                         <a href="/proyectos" onClick={handleNavClick} className="inline-block text-black group text-lg">
                            <span className="flex items-center space-x-2">
                                <span>Ver Caso de Estudio</span>
                                <span className="transition-transform group-hover:translate-x-1">↗</span>
                            </span>
                            <span className="block max-w-0 group-hover:max-w-full transition-all duration-300 h-0.5 bg-black"></span>
                        </a>
                    </article>
                </div>
            </div>
        </section>
    );
};

export default CaseHighlight;