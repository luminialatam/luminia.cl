import React from 'react';
import AnimatedWords from './AnimatedWords';

const text1 = "Tu presencia digital es tu carta de presentación. Nos especializamos en construir una identidad de marca profesional, confiable y vanguardista que cautiva desde el primer contacto.";
const text2 = "A través de estrategias de marketing digital integrales, optimizamos tu posicionamiento SEO, aumentamos tu visibilidad y convertimos prospectos en clientes leales.";
const text3 = "Hacemos que tu marca no sea solo una opción, sino la elección definitiva.";

const AnimatedTextSection: React.FC = () => {
  return (
    <section className="py-20 md:pt-20 md:pb-28 bg-white px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        <AnimatedWords
          as="p"
          text={text1}
          className="text-[27px] md:text-[34px] lg:text-[40px] leading-none text-gray-800 font-light"
        />
        <AnimatedWords
          as="p"
          text={text2}
          className="text-[27px] md:text-[34px] lg:text-[40px] leading-none text-gray-800 font-light"
        />
        <AnimatedWords
          as="p"
          text={text3}
          className="text-[27px] md:text-[34px] lg:text-[40px] leading-none text-gray-800 font-light"
        />
      </div>
    </section>
  );
};

export default AnimatedTextSection;