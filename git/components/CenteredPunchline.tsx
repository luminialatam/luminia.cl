import React, { useState, useEffect, useRef } from 'react';

// Placeholder icon for the cards
const LandscapeIcon: React.FC = () => (
    <svg className="w-full h-full text-gray-400" fill="none" viewBox="0 0 40 40" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" transform="scale(1.5) translate(-4, -4)" />
    </svg>
);

// Reusable card component
const ImageCard: React.FC<{ className: string, style: React.CSSProperties }> = ({ className, style }) => (
    <div 
        className={`absolute bg-gray-800/30 backdrop-blur-md rounded-3xl shadow-lg flex items-center justify-center p-3 border border-gray-600/40 ${className}`}
        style={style}
    >
        <div className="w-full h-full bg-gray-700/40 rounded-2xl flex items-center justify-center">
            <div className="w-1/2 h-1/2 bg-gray-600/50 rounded-xl p-1">
                <LandscapeIcon />
            </div>
        </div>
    </div>
);

const CenteredPunchline: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [scrollProgress, setScrollProgress] = useState(0);

    const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;

    useEffect(() => {
        const handleScroll = () => {
            if (sectionRef.current) {
                const { top, height } = sectionRef.current.getBoundingClientRect();
                const screenHeight = window.innerHeight;
                // Progress from 0 to 1 as the section is visible in the viewport
                const progress = Math.max(0, Math.min(1, (screenHeight - top) / (screenHeight + height * 0.5)));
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
    
    const webServices = [
        'Diseño y UX',
        'Diseño y Desarrollo Shopify',
        'E-commerce Headless',
        'Landing Pages',
        'CMS y No-Code',
        'Estrategia Técnica',
        'SEO'
    ];

    const easedProgress = easeInOutCubic(scrollProgress);

    // Parallax calculations for each image card
    const card1Y = -40 + easedProgress * 50;
    const card1X = -45 + easedProgress * 30;
    
    const card2Y = -25 + easedProgress * 40;
    const card2X = 45 - easedProgress * 25;

    const card3Y = 30 - easedProgress * 45;
    const card3X = -50 + easedProgress * 35;

    const card4Y = 45 - easedProgress * 55;
    const card4X = 50 - easedProgress * 30;

    const card5Y = 5 - easedProgress * 20; // Central top card

    const textOpacity = Math.min(1, easedProgress * 1.5);
    const textScale = 0.9 + easedProgress * 0.1;

    return (
        <section 
            ref={sectionRef} 
            className="min-h-screen w-full relative py-20 md:pt-20 md:pb-28 px-6 flex items-center justify-center overflow-hidden" 
            style={{ backgroundColor: '#000000' }}
        >
            <div className="max-w-7xl mx-auto w-full h-[60vh] relative">
                
                {/* Image Cards in the background */}
                {/* Card 1 (small) is now top-left */}
                <ImageCard 
                    className="w-24 h-24 top-0 left-0"
                    style={{ transform: `translate(${card1X}%, ${card1Y}%) rotate(5deg)` }}
                />
                <ImageCard 
                    className="w-32 h-32 top-0 right-0"
                    style={{ transform: `translate(${card2X}%, ${card2Y}%) rotate(10deg)` }}
                />
                <ImageCard 
                    className="w-36 h-36 bottom-0 left-0"
                    style={{ transform: `translate(${card3X}%, ${card3Y}%) rotate(8deg)` }}
                />
                 <ImageCard 
                    className="w-28 h-28 bottom-0 right-0"
                    style={{ transform: `translate(${card4X}%, ${card4Y}%) rotate(-12deg)` }}
                />
                {/* Card 5 (large) is now center-top */}
                <ImageCard 
                    className="w-40 h-40 top-1/2 left-1/2 -translate-x-1/2 -translate-y-[250%]"
                    style={{ transform: `translate(-50%, calc(-250% + ${card5Y}vh)) rotate(-15deg)` }}
                />

                {/* Centered Text Content */}
                <div 
                    className="absolute inset-0 flex flex-col items-center justify-center text-center text-gray-200 z-10"
                    style={{ opacity: textOpacity, transform: `scale(${textScale})` }}
                >
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-200 mb-8 leading-tight max-w-3xl">
                        <span className="font-stroy uppercase text-5xl md:text-6xl lg:text-8xl block mb-2">
                            Web
                        </span>
                        Experiencias digitales líderes que convierten.
                    </h2>
                    <a 
                        href="/proyectos" 
                        onClick={handleNavClick}
                        className="inline-flex items-center text-gray-200 font-semibold group text-base lg:text-lg pb-1 border-b-2 border-dotted border-gray-400/70 hover:border-gray-200 transition-colors"
                    >
                        Ver Proyectos Web
                        <span className="ml-2 transition-transform duration-300 group-hover:translate-x-2">→</span>
                    </a>
                    
                    <div className="flex flex-wrap gap-3 mt-8 justify-center max-w-2xl">
                        {webServices.map(service => (
                            <a 
                                key={service}
                                href="#"
                                onClick={(e) => e.preventDefault()}
                                className="inline-block text-gray-200 border-2 border-dotted border-gray-400 rounded-full px-4 py-2 text-sm lg:text-base hover:bg-gray-200 hover:text-black hover:border-gray-200 transition-colors duration-300"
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

export default CenteredPunchline;