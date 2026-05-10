import React from 'react';
import AnimatedWords from './AnimatedWords';
import ParallaxImage from './ParallaxImage';

const CaseHighlightAbout: React.FC = () => {

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const href = e.currentTarget.getAttribute('href');
        if (href) {
            const navigateEvent = new CustomEvent('navigate', { detail: { path: href } });
            window.dispatchEvent(navigateEvent);
        }
    };

    return (
        <section className="py-20 md:py-32 px-6 overflow-hidden relative min-h-[120vh] md:min-h-[140vh]">
            <div className="max-w-7xl mx-auto">
                {/* Title */}
                <div className="relative z-20 w-full md:w-2/5 mb-24 md:mb-0">
                    <AnimatedWords
                        as="h2"
                        text="Estrategia de Contenido: Precisión, Relevancia y Oportunidad."
                        className="text-4xl md:text-5xl lg:text-6xl font-light"
                    />
                </div>

                

                {/* Media and Article Container */}
                <div className="absolute inset-0 w-full h-full">
                    <div className="relative w-full h-full max-w-7xl mx-auto">
                        
                        {/* Media 1 */}
                        <div className="absolute top-[15%] left-[5%] w-[40%] md:w-[25%] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl transform -rotate-6 transition-transform hover:scale-105 hover:rotate-0 duration-300">
                            <ParallaxImage src="https://www.monks.com/data/styles/autox490/s3/2025-03/Media_Headspace%20case%20study_brand%20graphic_Feb%202025.png?VersionId=5yCrPnqZSOUJDQ_1PZqKNbtjy.0Bui32&itok=dmJM7Hrm" alt="Headspace brand graphic" className="w-full h-full object-cover" speed={0.1} />
                        </div>

                        {/* Media 2 */}
                        <div className="absolute top-[30%] left-[50%] md:left-[60%] w-[55%] md:w-[35%] aspect-video rounded-2xl overflow-hidden shadow-2xl transform rotate-3 transition-transform hover:scale-105 hover:rotate-0 duration-300">
                            <ParallaxImage src="https://www.monks.com/data/styles/autox490/s3/2025-03/Media_Headspace%20case%20study_February%202025%201920x1080.jpg?VersionId=eFMmvX7s37HuD3wYDA_4k7z8fBJJpA31&itok=9B3vCAQR" alt="Woman meditating with headphones" className="w-full h-full object-cover" speed={0.15} />
                        </div>
                        
                        {/* Media 3 */}
                        <div className="absolute top-[60%] left-[10%] w-[30%] md:w-[18%] aspect-square rounded-2xl overflow-hidden shadow-2xl transform rotate-6 transition-transform hover:scale-105 hover:rotate-0 duration-300">
                             <ParallaxImage src="https://www.monks.com/data/styles/autox490/s3/2025-06/headspacelogo.png?VersionId=v585sH8oG_.NtsoEq7b7VFRQY7OXxjWc&itok=1Pyiv9M2" alt="Headspace logo" className="w-full h-full object-cover" speed={0.2} />
                        </div>

                        {/* Article */}
                        <article className="absolute top-[65%] md:top-[60%] left-[45%] md:left-[50%] w-full max-w-md md:max-w-sm p-4 z-10">
                             <p className="text-lg text-gray-500 mb-2">Caso de Estudio</p>
                             <AnimatedWords
                                as="h3"
                                text="Personalización a Escala • Optimizamos la captación de usuarios para Headspace, logrando un 62% de mejora en la tasa de conversión (CVR) mediante insights generados por IA y publicidad segmentada."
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
            </div>
        </section>
    );
};

export default CaseHighlightAbout;