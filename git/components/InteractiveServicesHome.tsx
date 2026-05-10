import React, { useState } from 'react';
import AnimatedWords from './AnimatedWords';

const servicesData = [
  {
    id: 1,
    title: 'Estrategia de Marca y Branding',
    category: 'Branding',
    description: 'Creamos identidades de marca sólidas y memorables que conectan con tu audiencia y construyen lealtad a largo plazo.',
    imageUrl: 'https://images.prismic.io/inertia-website/Z8ruwhsAHJWomOsK_TP_ThirdFloor_JW_R%26D_07_0191.png?auto=format%2Ccompress&w=750',
  },
  {
    id: 2,
    title: 'web design + ux/ui + contenidos',
    category: 'Diseño Web',
    description: 'Diseñamos experiencias web intuitivas y atractivas, optimizadas para la conversión y la máxima satisfacción del usuario.',
    imageUrl: 'https://images.prismic.io/inertia-website/Z8R1PhsAHJWomB7n_01.png?auto=format%2Ccompress&w=750',
  },
  {
    id: 3,
    title: 'Desarrollo Web con IA Integrada',
    category: 'Desarrollo',
    description: 'Integramos inteligencia artificial para potenciar sitios web con personalización, análisis predictivo y funcionalidades avanzadas.',
    imageUrl: 'https://images.prismic.io/inertia-website/Z8RrrBsAHJWomB6G_62166f3c4cb3b29f0fac975c_JoMalone_Website_23.jpg?auto=format%2Ccompress&w=750',
  },
  {
    id: 4,
    title: 'ia generativa + avatars',
    category: 'Inteligencia Artificial',
    description: 'Utilizamos IA para crear avatares y contenido dinámico que revolucionan la interacción digital y la comunicación de marca.',
    imageUrl: 'https://images.prismic.io/rejouice-2024/Z1r5Y5bqstJ98aaF_rivian.jpg?auto=format,compress',
  },
  {
    id: 5,
    title: 'Producción de Contenido Multimedia',
    category: 'Contenido',
    description: 'Producimos videos, animaciones y contenido visual de alto impacto que cuentan tu historia y capturan la atención de tu audiencia.',
    imageUrl: 'https://images.prismic.io/rejouice-2024/Z2AYnZbqstJ98i2G_oura-abdul-ovaice-photography-cd-21.png?auto=format,compress',
  },
];

interface InteractiveServicesHomeProps {
  showTitle?: boolean;
}

const InteractiveServicesHome: React.FC<InteractiveServicesHomeProps> = ({ showTitle = true }) => {
    const [hoveredId, setHoveredId] = useState<number | null>(null);

    return (
        <section className="bg-white text-black py-20 md:py-32 w-full">
            <div className="max-w-7xl mx-auto px-6">
                {showTitle && (
                    <div className="mb-16">
                        <AnimatedWords
                            as="h2"
                            text="Nuestros Servicios"
                            className="text-gray-500 text-sm md:text-base uppercase tracking-widest"
                        />
                    </div>
                )}
                <div 
                    className="border-t border-gray-200"
                    onMouseLeave={() => setHoveredId(null)}
                >
                    {servicesData.map((service, index) => {
                        const isHovered = hoveredId === service.id;
                        return (
                            <div
                                key={service.id}
                                onMouseEnter={() => setHoveredId(service.id)}
                                className="border-b border-gray-200 transition-opacity duration-300 ease-in-out cursor-pointer"
                                style={{ opacity: hoveredId !== null && !isHovered ? 0.4 : 1 }}
                            >
                                <div className="flex justify-between items-center py-8 w-full">
                                    <span className="flex items-baseline">
                                        <span className="text-lg font-normal text-gray-400 mr-4">({String(index + 1).padStart(2, '0')})</span>
                                        <span className="text-2xl md:text-4xl leading-none font-medium uppercase">{service.title}</span>
                                    </span>
                                    <span className={`transform transition-transform duration-500 ease-elegant text-gray-800 flex-shrink-0 ml-4 ${isHovered ? 'rotate-180' : 'rotate-0'}`}>
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </span>
                                </div>
                                <div
                                    className="transition-all duration-500 ease-elegant overflow-hidden"
                                    style={{ maxHeight: isHovered ? '500px' : '0px' }}
                                >
                                    <div className={`py-8 flex flex-col md:flex-row items-center justify-center gap-12 transition-opacity duration-500 ease-elegant ${isHovered ? 'opacity-100' : 'opacity-0'}`}
                                         style={{ transitionDelay: isHovered ? '150ms' : '0ms' }}
                                    >
                                        <div className="w-64 h-64 md:w-80 md:h-80 flex-shrink-0">
                                            <img src={service.imageUrl} alt={service.title} className="w-full h-full object-cover shadow-lg" />
                                        </div>
                                        <div className="max-w-md text-center md:text-left">
                                            <h3 className="text-xl font-normal mb-4 text-black">{service.category}</h3>
                                            <p className="text-base text-gray-600 leading-relaxed">{service.description}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default InteractiveServicesHome;