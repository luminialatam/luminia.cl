import React from 'react';
import ScrollAnimator from './ScrollAnimator';

const ServiceList: React.FC<{title: string, services: string[]}> = ({ title, services }) => (
    <div>
        <h3 className="text-2xl font-normal mb-6">
            <ScrollAnimator>{title}</ScrollAnimator>
        </h3>
        <ul className="space-y-3">
            {services.map((service, index) => (
                <li key={index} className="text-xl text-gray-700">
                    <ScrollAnimator>{service}</ScrollAnimator>
                </li>
            ))}
        </ul>
    </div>
);

const ServicesGrid: React.FC = () => {
    const brandingServices = [
        "Taller de estrategia", "Arquitectura de marca", "Auditoría de marca", "Naming", "Voz de marca", "Sistemas de identidad visual", "Guías de marca"
    ];
    const websiteServices = [
        "Estrategia UX", "Diseño UI", "Copywriting", "Diseño web", "Desarrollo web", "Animación", "SEO"
    ];
    const graphicDesignServices = [
        "Material de marketing", "Presentaciones", "Packaging", "Catálogos", "Revistas", "Ilustración", "Señalética"
    ];

    return (
        <section className="py-20 md:pt-20 md:pb-28 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16">
                  <ScrollAnimator>
                    <h2 className="text-5xl md:text-7xl font-light">Nuestros Servicios Creativos:</h2>
                  </ScrollAnimator>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
                    <ServiceList title="Branding" services={brandingServices} />
                    <ServiceList title="Sitios Web" services={websiteServices} />
                    <ServiceList title="Diseño Gráfico" services={graphicDesignServices} />
                </div>
            </div>
        </section>
    );
};

export default ServicesGrid;