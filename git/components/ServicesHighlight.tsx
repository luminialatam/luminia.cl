

import React, { useState } from 'react';
import ScrollAnimator from './ScrollAnimator';

// Define la estructura de un servicio
interface Service {
  id: number;
  title: string;
  imageUrl: string;
  href: string;
  description: string;
}

// Datos para la lista de servicios
const services: Service[] = [
  {
    id: 1,
    title: "Estrategia de Marca y Branding",
    imageUrl: "https://images.prismic.io/inertia-website/Z8ruwhsAHJWomOsK_TP_ThirdFloor_JW_R%26D_07_0191.png?auto=format%2Ccompress&w=750",
    href: "/servicios",
    description: "Definimos la esencia de tu marca, creando una identidad visual y narrativa sólida que resuena con tu audiencia y te posiciona como líder en el mercado."
  },
  {
    id: 2,
    title: "WEB DESIGN + UX/UI + CONTENIDOS",
    imageUrl: "https://images.prismic.io/inertia-website/Z8R1PhsAHJWomB7n_01.png?auto=format%2Ccompress&w=750",
    href: "/servicios",
    description: "Diseñamos y desarrollamos sitios web centrados en el usuario, combinando una estética impecable con una funcionalidad intuitiva para crear experiencias digitales memorables."
  },
  {
    id: 3,
    title: "Desarrollo Web con IA Integrada",
    imageUrl: "https://images.prismic.io/inertia-website/Z8RrrBsAHJWomB6G_62166f3c4cb3b29f0fac975c_JoMalone_Website_23.jpg?auto=format%2Ccompress&w=750",
    href: "/servicios",
    description: "Potenciamos tu presencia online con soluciones web a medida que integran inteligencia artificial para personalizar la experiencia del usuario y optimizar la conversión."
  },
  {
    id: 4,
    title: "IA GENERATIVA + AVATARS",
    imageUrl: "https://images.prismic.io/rejouice-2024/Z1r5Y5bqstJ98aaF_rivian.jpg?auto=format,compress",
    href: "/servicios",
    description: "Llevamos tu comunicación al siguiente nivel con avatares digitales realistas e IA generativa, creando contenido dinámico y personalizado a una escala sin precedentes."
  },
  {
    id: 5,
    title: "Producción de Contenido Multimedia",
    imageUrl: "https://images.prismic.io/rejouice-2024/Z2AYnZbqstJ98i2G_oura-abdul-ovaice-photography-cd-21.png?auto=format,compress",
    href: "/servicios",
    description: "Producimos contenido audiovisual de alto impacto, desde videos corporativos hasta animaciones y motion graphics, diseñados para captar la atención y contar tu historia."
  }
];

const ServicesHighlight: React.FC = () => {
    const [openServiceId, setOpenServiceId] = useState<number | null>(null);

    const handleToggle = (id: number) => {
        setOpenServiceId(openServiceId === id ? null : id);
    };

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
        e.preventDefault();
        const navigateEvent = new CustomEvent('navigate', { detail: { path } });
        window.dispatchEvent(navigateEvent);
    };

    return (
        <section id="servicios" className="bg-white py-24 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <ScrollAnimator>
                    <div className="md:col-span-1 mb-16">
                        <h2 className="text-sm md:text-base uppercase tracking-widest text-gray-500">NUESTROS SERVICIOS</h2>
                    </div>
                </ScrollAnimator>
                
                <div className="border-t border-gray-200">
                    {services.map((service, index) => {
                        const isOpen = openServiceId === service.id;
                        return (
                            <ScrollAnimator key={service.id} delay={index * 100}>
                                <div className="border-b border-gray-200">
                                    <button
                                        onClick={() => handleToggle(service.id)}
                                        className="w-full text-left py-8 flex justify-between items-center group"
                                        aria-expanded={isOpen}
                                        aria-controls={`service-content-${service.id}`}
                                    >
                                        <span className="flex items-baseline">
                                            <span className="text-xl font-normal text-gray-400 mr-4">({String(index + 1).padStart(2, '0')})</span>
                                            <span className="text-[29px] md:text-[45px] leading-none font-medium uppercase">{service.title}</span>
                                        </span>
                                        <span className={`transform transition-transform duration-500 ease-elegant text-gray-800 flex-shrink-0 ml-4 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                                           <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg>
                                        </span>
                                    </button>
                                    <div
                                        id={`service-content-${service.id}`}
                                        className="transition-[grid-template-rows] duration-500 ease-in-out grid"
                                        style={{
                                            gridTemplateRows: isOpen ? '1fr' : '0fr',
                                        }}
                                    >
                                        <div className="overflow-hidden">
                                            <div className={`pb-8 md:pr-12 transition-opacity duration-300 delay-150 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
                                                <div className="flex flex-col md:flex-row gap-6 items-start">
                                                    <div className="w-full md:w-[250px] flex-shrink-0">
                                                        <div className="relative w-full aspect-video overflow-hidden rounded-lg">
                                                            <img 
                                                                src={service.imageUrl}
                                                                alt={service.title}
                                                                className="w-full h-full object-cover"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="flex-grow">
                                                        <p className="text-base text-gray-700 leading-relaxed mb-4">
                                                            {service.description}
                                                        </p>
                                                        <a 
                                                            href={service.href} 
                                                            onClick={(e) => handleNavClick(e, service.href)} 
                                                            className="inline-block text-black group text-lg"
                                                        >
                                                            <span className="flex items-center space-x-2">
                                                                <span>Saber más</span>
                                                                <span className="transition-transform group-hover:translate-x-1">→</span>
                                                            </span>
                                                            <span className="block max-w-0 group-hover:max-w-full transition-all duration-300 h-0.5 bg-black"></span>
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </ScrollAnimator>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ServicesHighlight;