import React from 'react';
import Footer from '../components/Footer';
import ImageHero from '../components/ImageHero';
import AnimatedWords from '../components/AnimatedWords';
import SEO from '../components/SEO';
import WomanKindCallout from '../components/WomanKindCallout';
import ParallaxImage from '../components/ParallaxImage';
import InteractiveServicesHome from '../components/InteractiveServicesHome';

const newTaglineText = "Ofrecemos un portafolio de servicios de marketing digital, branding e inteligencia artificial, diseñados para acelerar el crecimiento y posicionar tu marca como líder en el mercado.";

const Services: React.FC = () => {
    return (
        <div className="bg-white text-black">
            <SEO
                title="Servicios de Marketing Digital e IA"
                description="Descubre nuestro portafolio de servicios: consultoría en IA, branding, desarrollo web, producción de contenido, SEO y más para impulsar tu marca."
                keywords="servicios de IA, consultoría estratégica, branding, desarrollo web, avatares digitales, SEO, SEM"
            />
            <ImageHero 
                imageUrl="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                title="Servicios de Marketing Digital e IA"
            />
            
            <section className="py-20 md:pt-20 md:pb-28 bg-white px-6">
              <div className="w-[90%] max-w-7xl mx-auto">
                <AnimatedWords
                  as="p"
                  text={newTaglineText}
                  className="text-[27px] md:text-[34px] lg:text-[40px] leading-none text-gray-800 font-light"
                />
              </div>
            </section>

            <InteractiveServicesHome showTitle={false} />

            <WomanKindCallout />

            <section className="py-10 md:py-20 px-6">
                <div className="h-[450px] md:h-[600px] w-full overflow-hidden rounded-2xl">
                    <ParallaxImage
                        src="https://cdn.sanity.io/images/yy4n24b1/production/ef4b9ce2bf27607d0c801f2ac17210df4f5a3b95-2752x1546.jpg"
                        alt="Mujer leyendo la revista Aisle"
                        className="w-full h-full object-cover"
                        speed={0.1}
                    />
                </div>
            </section>
            
            <section className="py-10 md:py-20 px-6">
                 <div className="h-[450px] md:h-[600px] w-full overflow-hidden rounded-2xl">
                    <ParallaxImage
                        src="https://cdn.sanity.io/images/yy4n24b1/production/4fe5582cb9225b2cb30f0d1e6d9b92addd549211-3000x2000.jpg"
                        alt="Material publicitario de marca"
                        className="w-full h-full object-cover"
                        speed={0.1}
                    />
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Services;