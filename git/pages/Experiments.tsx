import React from 'react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import LoopingHeadline from '../components/LoopingHeadline';
import AnimatedPhrases from '../components/AnimatedPhrases';
import FeaturedWorks from '../components/FeaturedWorks';
import AnimatedTextSection from '../components/AnimatedTextSection';
import Testimonials from '../components/Testimonials';
import ApproachSection from '../components/ApproachSection';
import FullWidthVideo from '../components/FullWidthVideo';
import GetToKnowUs from '../components/GetToKnowUs';
import ScrollAnimator from '../components/ScrollAnimator';
import ClientLogoMarquee from '../components/ClientLogoMarquee';
import AwardsSection from '../components/AwardsSection';
import PunchlineShowcase from '../components/PunchlineShowcase';
import CenteredPunchline from '../components/CenteredPunchline';
import ConectaMarquee from '../components/ConectaMarquee';
import PacmanBanner from '../components/PacmanBanner';

// --- Sub-componentes para la página de Experimentos ---

// Card para la sección "Our bread and butter" y "How we work"
const InfoCard: React.FC<{
  icon: string;
  title: string;
  description: string;
}> = ({ icon, title, description }) => (
  <div className="flex flex-col gap-4 p-6 text-left text-black rounded-lg bg-black/5">
    <div className="flex items-center md:items-start gap-2 md:gap-4 md:flex-col">
      <img alt="" loading="lazy" width="40" height="40" decoding="async" data-nimg="1" className="object-contain size-10" src={icon} style={{color: 'transparent'}} />
      <h3 className="text-xl md:text-2xl font-marfa">{title}</h3>
    </div>
    <div className="pt-4 relative">
      <div className="w-full absolute top-0">
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="1px">
          <line x1="0" y1="0.5" x2="100%" y2="0.5" stroke="currentColor" strokeWidth="1" strokeDasharray="3, 3"></line>
        </svg>
      </div>
      <p className="text-sm">{description}</p>
    </div>
  </div>
);

const Experiments: React.FC = () => {
    
    const breadAndButterItems = [
        { icon: 'https://cdn.sanity.io/images/zob55qdr/production/952877fd2e98a896333aa32006a66b808aa86b86-40x40.svg?w=40&auto=format', title: 'Ideas Audaces', description: 'Personas que exploran nuevas direcciones, desafían las normas de la industria y persiguen la distinción con propósito. Porque lo mismo = aburrido. Y lo aburrido = olvidable.' },
        { icon: 'https://cdn.sanity.io/images/zob55qdr/production/5aad0abd58559f6b91b6943dc5de60e5e52cdfaf-40x40.svg?w=40&auto=format', title: 'Equipos Entusiastas', description: 'Equipos impulsados por la curiosidad y la ambición, que se entusiasman con la creación de oportunidades a través del buen diseño... y que no parpadean dos veces cuando usamos la palabra "entusiasmar".' },
        { icon: 'https://cdn.sanity.io/images/zob55qdr/production/d70bdd6b5b22ecf3dd440354aaccb1168d45e16a-40x40.svg?w=40&auto=format', title: 'Productos con Propósito', description: 'Productos imaginados por personas que resuelven problemas reales y buscan un comercio más consciente, mejorando vidas mientras cuidan tanto de las personas como del planeta.' },
    ];

    const howWeWorkItems = [
      { icon: 'https://cdn.sanity.io/images/zob55qdr/production/977a480de2d80fe7e607853082ff099d723eeb9f-18x18.svg?w=18&auto=format', title: 'Proyectos', description: 'El acuerdo de agencia típico. Creamos una iniciativa de proyecto específica con un cronograma, presupuesto y equipo predeterminados y lo hacemos realidad.' },
      { icon: 'https://cdn.sanity.io/images/zob55qdr/production/a3df1aa8892cb2420dc9ad609e00b3a016050e18-18x18.svg?w=18&auto=format', title: 'Programas Continuos', description: 'Una variedad de suscripciones diseñadas con opciones flexibles para apoyar la gestión de marca, web y digital para marcas de diferentes tamaños y necesidades.' },
      { icon: 'https://cdn.sanity.io/images/zob55qdr/production/348d58e5f927287d9320f2fc22f189349ddc6189-18x18.svg?w=18&auto=format', title: 'Asociaciones', description: 'Para socios y startups seleccionados, creamos asociaciones de riesgo personalizadas para construir y hacer crecer marcas como un socio invertido durante un período de tiempo determinado.' },
    ];

    const creativePhrases = [
        { text: 'creatividad que conecta', fontClass: 'font-playfair' },
        { text: 'impacto que perdura', fontClass: 'font-playfair' },
        { text: 'innovación que impulsa', fontClass: 'font-playfair' },
        { text: 'huellas que permanecen', fontClass: 'font-playfair' }
    ];

    return (
        <div className="font-marfa">
            <SEO
                title="Experimentos & Capacidades"
                description="Explora el laboratorio de Luminia. Descubre cómo fusionamos branding, web, contenido y crecimiento para construir marcas amadas."
                keywords="experimentos, branding, diseño web, crecimiento, estrategia de marca, marketing digital"
            />
            
            <main>
                {/* Hero Section */}
                <section className="py-24 md:py-40 relative overflow-hidden min-h-[70vh] md:min-h-screen flex items-center justify-center" style={{backgroundColor: 'rgb(255, 214, 236)', color: 'rgb(16, 15, 20)'}}>
                    <div className="flex flex-col gap-6 px-6">
                        <h1 className="text-3xl md:text-6xl lg:text-9xl uppercase font-stroy font-bold !leading-[.95] text-center mx-auto max-w-[90rem] w-full relative">
                            Somos <span className="px-3 rounded-md text-nowrap inline-block scale-[.9]" style={{backgroundColor: 'rgb(16, 15, 20)', color: 'rgb(255, 214, 236)'}}><span className="mt-0.5 md:mt-1 inline-block">creativos</span></span> que construyen las emociones detrás de <span className="px-3 rounded-md text-nowrap inline-block scale-[.9]" style={{backgroundColor: 'rgb(16, 15, 20)', color: 'rgb(255, 214, 236)'}}><span className="mt-0.5 md:mt-1 inline-block">marcas memorables</span></span>
                        </h1>
                    </div>
                    <div className="absolute bottom-4 w-full" style={{color: 'rgb(242, 52, 0)'}}>
                        <div className="relative flex overflow-hidden max-w-full whitespace-nowrap font-stroy uppercase text-sm">
                            <div className="animate-marquee flex-shrink-0" style={{paddingRight: '1rem'}}>
                                <p>Actualmente <span className="px-3 rounded-md" style={{backgroundColor: 'rgb(242, 52, 0)', color: 'rgb(255, 214, 236)'}}>modernizando</span> una marca premium de ropa outdoor • Trabajando en el <span className="px-3 rounded-md" style={{backgroundColor: 'rgb(242, 52, 0)', color: 'rgb(255, 214, 236)'}}>lanzamiento</span> de una mezcla para pasteles única para personas con alergias severas • </p>
                            </div>
                           <div className="animate-marquee flex-shrink-0" style={{paddingRight: '1rem'}} aria-hidden="true">
                                <p>Actualmente <span className="px-3 rounded-md" style={{backgroundColor: 'rgb(242, 52, 0)', color: 'rgb(255, 214, 236)'}}>modernizando</span> una marca premium de ropa outdoor • Trabajando en el <span className="px-3 rounded-md" style={{backgroundColor: 'rgb(242, 52, 0)', color: 'rgb(255, 214, 236)'}}>lanzamiento</span> de una mezcla para pasteles única para personas con alergias severas • </p>
                            </div>
                        </div>
                    </div>
                </section>
                
                {/* Bread and Butter Section */}
                <section className="py-24 px-6 flex flex-col gap-16" style={{backgroundColor: 'rgb(255, 214, 236)', color: 'rgb(16, 15, 20)'}}>
                    <div className="flex flex-col gap-4 md:gap-8 max-w-7xl mx-auto">
                        <div className="text-sm md:text-lg uppercase opacity-60 font-stroy">Nuestro Pan de Cada Día</div>
                        <h2 className="font-marfa text-2xl md:text-5xl max-w-5xl text-left">
                            Trabajamos con ideas audaces, equipos entusiastas y productos con propósito para construir conexiones duraderas entre marcas y personas.
                        </h2>
                    </div>
                    <div className="max-w-7xl mx-auto grid gap-4 md:gap-8 md:grid-cols-3">
                        {breadAndButterItems.map(item => <InfoCard key={item.title} {...item} />)}
                    </div>
                </section>

                <ConectaMarquee text="qué hacemos" theme="light" />
                
                <section className="py-12 overflow-hidden bg-white text-black">
                    <div className="relative flex overflow-hidden max-w-full whitespace-nowrap">
                        <div className="animate-marquee flex-shrink-0" style={{ paddingRight: '3.5rem' }}>
                            <div className="items-center gap-16 inline-flex uppercase font-bold font-stroy !tracking-normal text-9xl md:text-[12.5rem]">
                                <h2>NUESTROS SERVICIOS</h2><div className="bg-black size-8 aspect-square shrink-0"></div>
                            </div>
                        </div>
                        <div className="animate-marquee flex-shrink-0" style={{ paddingRight: '3.5rem' }} aria-hidden="true">
                           <div className="items-center gap-16 inline-flex uppercase font-bold font-stroy !tracking-normal text-9xl md:text-[12.5rem]">
                                <h2>NUESTROS SERVICIOS</h2><div className="bg-black size-8 aspect-square shrink-0"></div>
                            </div>
                        </div>
                    </div>
                </section>
                
                <ClientLogoMarquee />

                <section className="looping-headline-section">
                    <LoopingHeadline />
                </section>

                <section className="animated-phrases-section">
                    <AnimatedPhrases phrases={creativePhrases} />
                </section>

                {/* How we work Section */}
                <section className="py-24 px-6 flex flex-col gap-16 bg-white text-black">
                    <div className="max-w-7xl mx-auto flex flex-col gap-4 md:gap-8">
                        <div className="text-sm md:text-lg uppercase opacity-60 font-stroy">Cómo trabajamos</div>
                        <h2 className="font-marfa text-2xl md:text-5xl max-w-5xl text-left">
                            Piensa en nosotros como tu pequeño pero poderoso equipo de ensueño con una canasta inagotable de conocimientos y una amplia gama de capacidades.
                        </h2>
                    </div>
                    <div className="max-w-7xl mx-auto grid gap-4 md:gap-8 md:grid-cols-3">
                        {howWeWorkItems.map(item => <InfoCard key={item.title} {...item} />)}
                    </div>
                </section>

                {/* MOVED CONTENT FROM HOME */}
                <div className="font-sans bg-white text-black">
                    <FeaturedWorks />
                    <AnimatedTextSection />
                    <Testimonials />
                    <div className="bg-white text-black">
                      <ApproachSection />
                      <ScrollAnimator>
                        <FullWidthVideo />
                      </ScrollAnimator>
                      <ScrollAnimator>
                        <GetToKnowUs />
                      </ScrollAnimator>
                    </div>
                </div>
                <AwardsSection />
                <PunchlineShowcase />
                <CenteredPunchline />
            </main>

            <PacmanBanner />
            <ConectaMarquee text="CREA + CONECTA + INSPIRA" theme="dark" textClassName="opacity-20" />
            <Footer />
        </div>
    );
};

export default Experiments;