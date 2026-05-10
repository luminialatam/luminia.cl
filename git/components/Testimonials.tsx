import React, { useState } from 'react';
import AnimatedWords from './AnimatedWords';

const testimonialsData = [
  {
    id: 1,
    name: 'Margot Helfter',
    job: 'Directora Creativa Executiva, Homerun',
    quote:
      'Trabajar con LUMINIA en la creación de nuestro sitio fue una experiencia excelente. El equipo supo escuchar, aportando ideas hiper creativas y pertinentes en cada etapa. El resultado está a la altura: un sitio que es a la vez impresionante, funcional... ¡y premiado!',
    imageUrl: 'https://images.prismic.io/leoleo-v2/aAeTFvIqRLdaBdxW_MargotHelfter-min.jpg',
    tags: ['Sitio Web', 'UX/UI'],
  },
  {
    id: 2,
    name: 'Mathieu Mola',
    job: 'CEO, Airporting',
    quote:
      'LUMINIA entendió rápidamente nuestro posicionamiento en un sector donde el rigor y la innovación deben coexistir. Construimos un sitio y una plataforma a medida, con un verdadero espíritu de co-creación, lo que nos permitió diferenciarnos claramente en nuestro mercado.',
    imageUrl: 'https://images.prismic.io/leoleo-v2/aAeTBfIqRLdaBdxT_MathieuMola-min.jpg',
    tags: ['Branding', 'Sitio Web', 'Diseño de Servicios'],
  },
  {
    id: 3,
    name: 'Dino Dimov',
    job: 'Gerente de Marketing, Agorespace',
    quote:
      'Supieron captar profundamente la esencia de nuestra marca para entregar un resultado increíble. Al talento y la empatía se suman la pasión, el trabajo, el respeto por los plazos y la disponibilidad. No hay secretos detrás de un proyecto exitoso.',
    imageUrl: 'https://images.prismic.io/leoleo-v2/Z8gj2hsAHJWomIhF_Frame82.png',
    tags: ['Branding', 'Sitio Web', 'Configurador 3D'],
  },
  {
    id: 4,
    name: 'Pauline Jurado',
    job: 'Directora de Marketing y Comunicación',
    quote:
      '¡Un equipo de ensueño! Estoy encantada con nuestra colaboración. El equipo es tan creativo como agradable. Superamos un desafío en tiempo récord manteniendo una gran dinámica, una excelente relación y mucha escucha. Acertaron en todo momento.',
    imageUrl: 'https://images.prismic.io/leoleo-v2/aAeTTPIqRLdaBdxe_PaulineJurado-min.jpg',
    tags: ['Branding', 'Sitio Web'],
  },
];

const ArrowButton = ({ direction, onClick }: { direction: 'up' | 'down', onClick: () => void }) => {
    const isUp = direction === 'up';
    return (
        <button onClick={onClick} className="w-16 h-16 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white transition-colors duration-300 ease-in-out" aria-label={isUp ? 'Testimonio anterior' : 'Siguiente testimonio'}>
            <svg className={`w-6 h-6 transform ${isUp ? '-rotate-90' : 'rotate-90'}`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" strokeWidth="2">
                <path d="M7 11.5H17.0635M17.0635 11.5L12.5635 7M17.0635 11.5L12.5635 16"></path>
            </svg>
        </button>
    );
}

const Testimonials: React.FC<{ noTopPadding?: boolean }> = ({ noTopPadding = false }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
    };
    
    const paddingClass = noTopPadding ? 'pb-20 md:pb-28' : 'py-20 md:pt-20 md:pb-28';

    return (
        <section id="testimonios" className={`bg-gray-50 px-6 overflow-hidden ${paddingClass}`}>
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-start mb-16">
                    <AnimatedWords 
                        as="h2" 
                        text="Lo que dicen nuestros clientes."
                        className="text-4xl md:text-5xl lg:text-6xl font-light w-full md:w-1/2"
                    />
                    <div className="hidden md:flex items-center gap-4">
                        <ArrowButton direction="up" onClick={handlePrev} />
                        <ArrowButton direction="down" onClick={handleNext} />
                    </div>
                </div>

                <div className="relative h-[480px] md:h-[400px]">
                    {testimonialsData.map((testimonial, index) => {
                        const offset = index - activeIndex;
                        const isVisible = Math.abs(offset) <= 2; // Show active, and 2 cards behind

                        const bgColors = ['#FFFFFF', '#FAFAFA', '#F5F5F5'];
                        const backgroundColor = (offset >= 0 && offset < bgColors.length) ? bgColors[offset] : '#FFFFFF';

                        const style: React.CSSProperties = {
                            transform: `translateY(${offset * 2.5}rem) scale(${1 - Math.abs(offset) * 0.05})`,
                            zIndex: testimonialsData.length - Math.abs(offset),
                            opacity: isVisible ? 1 : 0,
                            transition: 'all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
                            visibility: isVisible ? 'visible' : 'hidden',
                            backgroundColor: isVisible ? backgroundColor : '#FFFFFF',
                            boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)',
                        };
                        
                        if (offset < 0) {
                             style.transform = `translateY(${-3}rem) scale(0.9)`;
                             style.opacity = 0;
                        } else if (offset === 0) {
                            style.transform = 'translateY(0) scale(1)';
                        }
                        
                        return (
                            <div
                                key={testimonial.id}
                                className={`absolute top-0 left-0 w-full h-full p-8 md:p-12 flex flex-col md:flex-row gap-8 ${offset > 0 && isVisible ? 'border-t-2 border-gray-200' : ''}`}
                                style={style}
                            >
                                <div className="flex-1">
                                    <p className="text-xl md:text-2xl lg:text-3xl leading-snug text-gray-700">{testimonial.quote}</p>
                                </div>
                                <div className="w-full md:w-1/3 flex flex-col justify-between items-start md:items-end">
                                    <div className="flex flex-col items-start md:items-end mb-4">
                                        <img src={testimonial.imageUrl} alt={testimonial.name} className="w-24 h-24 object-cover mb-4" />
                                        <p className="font-medium text-lg">{testimonial.name}</p>
                                        <p className="text-gray-500 text-right">{testimonial.job}</p>
                                    </div>
                                    <div className="flex flex-wrap gap-2 justify-start md:justify-end">
                                        {testimonial.tags.map(tag => (
                                            <span key={tag} className="px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded-full">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
                 <div className="flex md:hidden items-center justify-center gap-4 mt-8">
                    <ArrowButton direction="up" onClick={handlePrev} />
                    <ArrowButton direction="down" onClick={handleNext} />
                </div>
            </div>
        </section>
    );
};

export default Testimonials;