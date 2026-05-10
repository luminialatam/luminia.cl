import React from 'react';
import ParallaxImage from './ParallaxImage';
import AnimatedWords from './AnimatedWords';
import CaseHighlight from './CaseHighlight';

const PraxismarketingContent: React.FC = () => {
    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const href = e.currentTarget.getAttribute('href');
        if (href) {
            const navigateEvent = new CustomEvent('navigate', { detail: { path: href } });
            window.dispatchEvent(navigateEvent);
        }
    };

    return (
        <main>
            {/* Hero Section */}
            <section className="h-screen w-full relative overflow-hidden">
                 <div className="absolute inset-0 w-full h-full z-0">
                    <video 
                        src="https://assets.lumen-praxismarketing.de/stilhaus-responsive.mp4"
                        autoPlay 
                        loop 
                        muted 
                        playsInline
                        className="w-full h-full object-cover"
                    />
                </div>
            </section>

            {/* Intro Section */}
            <section className="py-20 md:py-32 px-6">
                <div className="max-w-7xl mx-auto">
                    <AnimatedWords
                        as="h2"
                        text="SOLUCIONES DIGITALES A MEDIDA"
                        className="text-gray-500 text-sm md:text-base uppercase tracking-widest mb-6"
                    />
                    <AnimatedWords
                        as="p"
                        text="En luminia creemos que la verdadera magia ocurre cuando la tecnología se encuentra con la emoción.La Inteligencia Artificial nos permite crear contenidos más rápidos, precisos y personalizados, pero lo que realmente conecta con las personas es la Inteligencia Emocional: mensajes que inspiran, imágenes que generan confianza, experiencias que hacen vibrar a una marca con su público."
                        className="text-[27px] md:text-[34px] lg:text-[40px] leading-none text-gray-800 text-justify font-light"
                    />
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 md:py-32 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-start">
                    <div>
                        <AnimatedWords
                            as="h2"
                            text="Estrategias Digitales Efectivas."
                            className="text-4xl md:text-5xl lg:text-6xl font-light !leading-tight"
                        />
                    </div>
                    <div className="text-lg md:text-xl text-gray-600 space-y-6">
                        <AnimatedWords
                            as="p"
                            text="Desarrollamos estrategias de branding y marketing personalizadas que reflejan la excelencia de su práctica y conectan auténticamente con los clientes."
                        />
                        <AnimatedWords
                            as="p"
                            text="IA para procesar datos, optimizar y escalar a través de campañas innovadoras y segmentadas, aumentamos su visibilidad, fortalecemos la confianza del cliente."
                        />
                        <a href="mailto:hola@luminia.cl" className="inline-block mt-4 text-black group text-xl">
                            <span className="flex items-center space-x-2">
                               <span>Contáctanos</span>
                               <span className="transition-transform group-hover:translate-x-1">↗</span>
                            </span>
                             <span className="block max-w-0 group-hover:max-w-full transition-all duration-300 h-0.5 bg-black"></span>
                        </a>
                    </div>
                </div>
            </section>
            
            {/* Agency Teaser Section */}
            <section className="py-20 md:py-32 px-6 overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-3xl mb-16 md:mb-24">
                        <AnimatedWords
                            as="h2"
                            text="LUMINIA: Tu Socio Estratégico en Marketing."
                            className="text-4xl md:text-5xl lg:text-6xl font-light !leading-tight"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-24">
                        <div className="aspect-[4/5] overflow-hidden">
                            {/* FIX: Added missing 'alt' prop to ParallaxImage component for accessibility. */}
                            <ParallaxImage 
                                src="https://luminia.cl/content/luminia-equipo-ux.jpeg" 
                                alt="Equipo de Luminia en una sesión de estrategia"
                                className="w-full h-full object-cover"
                                speed={0.1}
                            />
                        </div>
                        <div className="aspect-[4/5] overflow-hidden mt-0 md:mt-24">
                             {/* FIX: Added missing 'alt' prop to ParallaxImage component for accessibility. */}
                             <ParallaxImage 
                                src="https://luminia.cl/content/fotografo-luminia.jpg" 
                                alt="Fotógrafo de Luminia capturando una sesión de producto"
                                className="w-full h-full object-cover" 
                                speed={0.15}
                            />
                        </div>
                    </div>
                    
                    <div>
                        <AnimatedWords
                            as="p"
                            text="          Marketing de precisión, aseguramos el éxito y el crecimiento de tu marca en el competitivo entorno digital."
                            className="text-[27px] md:text-[34px] lg:text-[40px] leading-none text-gray-800 mb-10 text-justify font-light"
                        />
                        <a href="/nosotros" onClick={handleNavClick} className="inline-block text-black group text-2xl">
                            <span className="flex items-center space-x-2">
                               <span>Sobre LUMINIA</span>
                               <span className="transition-transform group-hover:translate-x-1">↗</span>
                            </span>
                             <span className="block max-w-0 group-hover:max-w-full transition-all duration-300 h-0.5 bg-black"></span>
                        </a>
                    </div>

                </div>
            </section>
            <CaseHighlight />
        </main>
    );
};

export default PraxismarketingContent;