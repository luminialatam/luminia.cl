import React from 'react';
import AnimatedWords from './AnimatedWords';

const ApproachSection: React.FC = () => {
  return (
    <section className="py-20 md:pt-20 md:pb-28 px-6">
      <div className="max-w-7xl mx-auto">
        <AnimatedWords as="h2" text="NUESTRA METODOLOGÍA" className="text-gray-500 text-sm md:text-base uppercase tracking-widest mb-12" />
        
        <div className="border-t border-gray-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 py-10">
            <div>
              <AnimatedWords as="h3" text="Una filosofía boutique: <br />calidad y dedicación." className="text-2xl md:text-3xl leading-snug" />
            </div>
            <div>
              <AnimatedWords as="p" text="Colaboramos con un número selecto de clientes anualmente para garantizar una dedicación total y un impacto excepcional. Cada estrategia es meticulosamente diseñada y cada ejecución es precisa, asegurando resultados transformadores y medibles." className="text-xl md:text-2xl text-gray-700" />
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 py-10">
            <div>
              <AnimatedWords as="h3" text="Conexión Emocional y Crecimiento.<br />El equilibrio perfecto." className="text-2xl md:text-3xl leading-snug" />
            </div>
            <div>
              <AnimatedWords as="p" text="Construimos marcas líderes que trascienden el producto. Forjamos una conexión emocional profunda con la audiencia, combinada con estrategias de crecimiento sostenible. Este es el pilar para impulsar la lealtad del cliente y el valor de marca a largo plazo." className="text-xl md:text-2xl text-gray-700" />
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default ApproachSection;