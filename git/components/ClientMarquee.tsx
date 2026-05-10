import React from 'react';

const ClientMarquee: React.FC = () => {
  return (
    <div className="relative flex overflow-x-hidden text-5xl md:text-8xl lg:text-9xl font-bold whitespace-nowrap py-10 uppercase">
        <div className="animate-marquee whitespace-nowrap">
            <span> Somos Luminia = Branding + IA + Diseño Web + </span>
        </div>
        <div className="absolute top-0 animate-marquee2 whitespace-nowrap py-10 uppercase">
            <span> Estrategia Digital + Creatividad = Resultados </span>
        </div>
    </div>
  );
};

export default ClientMarquee;