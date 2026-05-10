import React from 'react';
import AnimatedWords from './AnimatedWords';

const textContent = "Somos una agencia de marketing digital especializada en la fusión de estrategia, creatividad y tecnología de IA para construir experiencias de marca impactantes y duraderas.";

const Tagline: React.FC = () => {
  return (
    <section className="pt-8 md:pt-20 pb-24 md:pb-36 bg-black px-6">
      <div className="max-w-6xl mx-auto text-center">
        <AnimatedWords
          as="p"
          text={textContent}
          className="text-[27px] md:text-[34px] lg:text-[40px] leading-none text-gray-200 font-sans font-light"
        />
      </div>
    </section>
  );
};

export default Tagline;