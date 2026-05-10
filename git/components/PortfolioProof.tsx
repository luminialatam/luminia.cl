import React, { useState, useEffect, useRef } from 'react';

// Reusable component for the portfolio images
const PortfolioImage: React.FC<{ src: string, alt: string, className: string, style: React.CSSProperties }> = ({ src, alt, className, style }) => (
    <div
        className={`absolute overflow-hidden rounded-2xl shadow-xl border-2 border-black/50 ${className}`}
        style={style}
    >
        <img src={src} alt={alt} className="w-full h-full object-cover" />
    </div>
);

const PortfolioProof: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [scrollProgress, setScrollProgress] = useState(0);

    const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;

    useEffect(() => {
        const handleScroll = () => {
            if (sectionRef.current) {
                const { top, height } = sectionRef.current.getBoundingClientRect();
                const screenHeight = window.innerHeight;
                // Progress from 0 to 1 as the section is visible in the viewport
                const progress = Math.max(0, Math.min(1, (screenHeight - top) / (screenHeight + height * 0.75)));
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

    const growthServices = [
        'Roadmaps y Consultoría', 
        'Publicidad Pagada', 
        'Marketing Digital', 
        'Email Marketing', 
        'Influencer y UGC', 
        'Campañas Digitales', 
        'Investigación de Mercado'
    ];

    const easedProgress = easeInOutCubic(scrollProgress);

    // Parallax calculations for each image
    const p1 = { x: -25 + easedProgress * 50, y: -28 + easedProgress * 30, r: 10 - easedProgress * 15 };
    const p2 = { x: 30 - easedProgress * 40, y: -60 + easedProgress * 60, r: -8 + easedProgress * 12 };
    const p5 = { x: -60 + easedProgress * 70, y: 40 + easedProgress * 20, r: 15 - easedProgress * 20 };
    const p6 = { x: 65 - easedProgress * 70, y: -30 + easedProgress * 50, r: -10 + easedProgress * 15 };

    const textOpacity = Math.min(1, easedProgress * 2.5);
    const textScale = 0.95 + easedProgress * 0.05;

    const portfolioItems = [
        { src: 'https://luminia.cl/content/adidas-running-luminia.cl.jpg', alt: 'Adidas Project', className: 'w-[38%] md:w-[24%] aspect-[4/5] top-[-5%] left-[-20%] md:left-[-5%]', transform: p1 },
        { src: 'https://luminia.cl/content/proyectos/clicquot-proyectos-luminia.jpg', alt: 'Veuve Clicquot Campaign', className: 'w-[28%] md:w-[16%] aspect-square top-[-10%] right-[-5%] md:right-[5%]', transform: p2 },
        { src: 'https://luminia.cl/content/proyectos/mockup-crecimiento-luminia.cl.jpg', alt: 'SaaS Dashboard', className: 'w-[40%] md:w-[28%] aspect-video bottom-[-22%] right-[5%] md:right-[6%]', transform: p6 },
        { src: 'https://luminia.cl/content/proyectos/landrover-proyectos-luminia.jpg', alt: 'Land Rover Adventure', className: 'w-[30%] md:w-1/5 aspect-video top-[80%] left-[5%] md:left-[15%]', transform: p5 }
    ];

    return (
        <section
            ref={sectionRef}
            className="min-h-screen w-full relative py-20 md:pt-20 md:pb-28 px-6 flex items-center justify-center overflow-hidden"
            style={{ backgroundColor: '#000000' }}
        >
            <div className="max-w-7xl mx-auto w-full h-[70vh] md:h-[60vh] relative">
                {/* Background images */}
                {portfolioItems.map((item, index) => (
                    <PortfolioImage
                        key={index}
                        src={item.src}
                        alt={item.alt}
                        className={item.className}
                        style={{
                            transform: `translate(${item.transform.x}%, ${item.transform.y}%) rotate(${item.transform.r}deg)`,
                            transition: 'transform 0.2s linear'
                        }}
                    />
                ))}

                {/* Centered Text Content */}
                <div
                    className="absolute inset-0 flex flex-col items-center justify-center text-center text-gray-200 z-10"
                    style={{ opacity: textOpacity, transform: `scale(${textScale})` }}
                >
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-200 mb-8 leading-tight max-w-3xl">
                        <span className="font-stroy uppercase text-5xl md:text-6xl lg:text-8xl block mb-2">
                            CRECIMIENTO
                        </span>
                        Estrategias y servicios para acelerar el crecimiento.
                    </h2>
                    
                    <div className="flex flex-wrap gap-3 mb-8 justify-center max-w-2xl">
                        {growthServices.map(service => (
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

                    <a 
                        href="/proyectos" 
                        onClick={handleNavClick}
                        className="inline-flex items-center text-gray-200 font-semibold group text-base lg:text-lg pb-1 border-b-2 border-dotted border-gray-400/70 hover:border-gray-200 transition-colors"
                    >
                        Ver Proyectos de Crecimiento
                        <span className="ml-2 transition-transform duration-300 group-hover:translate-x-2">→</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default PortfolioProof;