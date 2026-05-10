import React from 'react';
import Footer from '../components/Footer';
import AnimatedWords from '../components/AnimatedWords';
import ParallaxImage from '../components/ParallaxImage';
import SEO from '../components/SEO';
import AnimatedPhrases from '../components/AnimatedPhrases';

// Team data
const teamMembers = [
    { name: 'Elara Vance', role: 'AI Strategist & CEO', imageUrl: 'https://i.pravatar.cc/300?u=elara' },
    { name: 'Kaelen Corr', role: 'Creative Director', imageUrl: 'https://i.pravatar.cc/300?u=kaelen' },
    { name: 'Jaxon Rive', role: 'Lead AI Engineer', imageUrl: 'https://i.pravatar.cc/300?u=jaxon' },
    { name: 'Lyra Synch', role: 'Head of Content', imageUrl: 'https://i.pravatar.cc/300?u=lyra' }
];

// Pillars data
const pillars = [
    { title: 'IA como Copiloto Creativo', description: 'Utilizamos la inteligencia artificial para amplificar la creatividad humana, no para sustituirla. Es el motor que impulsa nuestras ideas a nuevas fronteras.' },
    { title: 'Diseño Centrado en el Usuario', description: 'Cada estrategia, diseño y línea de código se concibe pensando en el usuario final, garantizando experiencias digitales intuitivas y memorables que convierten.' },
    { title: 'Innovación Tecnológica Continua', description: 'Nos mantenemos a la vanguardia de la tecnología. Investigamos, experimentamos y aplicamos las últimas innovaciones en IA para ofrecer a nuestros clientes una ventaja competitiva sostenible.' },
    { title: 'Estrategias Basadas en Datos', description: 'La creatividad debe generar resultados. Nos enfocamos en estrategias de marketing y branding que no solo son estéticamente impecables, sino que impulsan el crecimiento medible y el ROI.' }
];

const About: React.FC = () => {
    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const href = e.currentTarget.getAttribute('href');
        if (href) {
            const navigateEvent = new CustomEvent('navigate', { detail: { path: href } });
            window.dispatchEvent(navigateEvent);
        }
    };
    
    const aboutPhrases = [
      { text: 'creatividad que conecta', fontClass: 'font-sans font-bold' },
      { text: 'impacto que perdura', fontClass: 'font-sans font-bold' },
      { text: 'innovación que impulsa', fontClass: 'font-sans font-bold' },
      { text: 'huellas que permanecen', fontClass: 'font-sans font-bold' }
    ];

    return (
        <div className="bg-white text-black overflow-hidden">
            <SEO
                title="Nosotros - Innovación y Estrategia para Marcas"
                description="Conoce a Luminia, la agencia que fusiona creatividad, estrategia y tecnología de IA para construir experiencias de marca impactantes y duraderas."
                keywords="agencia de marketing, equipo de expertos, misión, visión, estrategia de marca, innovación, IA"
            />
            <main>
                <div className="container mx-auto px-6 pt-32 md:pt-40">
                    {/* Animated Text Section */}
                    <section className="mb-24 md:mb-32">
                       <AnimatedPhrases phrases={aboutPhrases} textColorClass="text-gray-600" duration={1200} uppercase />
                    </section>
                    
                    {/* Hero Section */}
                    <section className="mb-24 md:mb-32">
                        <AnimatedWords 
                            as="h1"
                            text="       Somos una agencia de marketing digital especializada en la fusión de estrategia, creatividad y tecnología de IA para construir experiencias de marca impactantes y duraderas."
                            className="text-[27px] md:text-[34px] lg:text-[40px] leading-none text-gray-800 font-light"
                        />
                    </section>

                    {/* Mission & Vision Section */}
                    <section className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-8 items-center mb-24 md:mb-40">
                        <div className="md:col-span-2">
                            <AnimatedWords as="h2" text="Nuestra Misión" className="text-3xl md:text-4xl font-light mb-4 text-black" />
                            <AnimatedWords
                                as="p"
                                text="Nacimos en la confluencia de la creatividad humana y la inteligencia artificial con una misión clara: empoderar a las marcas para que lideren la vanguardia digital, no solo para que formen parte de ella."
                                className="text-lg md:text-xl leading-relaxed text-gray-600"
                            />
                        </div>
                        <div className="md:col-span-3 md:pl-12">
                            <div className="relative p-8">
                                 <AnimatedWords as="h2" text="Nuestra Visión" className="text-3xl md:text-4xl font-light mb-4 text-black" />
                                 <AnimatedWords
                                    as="p"
                                    text="Creemos que la tecnología de IA más sofisticada debe estar al servicio de las narrativas más humanas. Nuestro equipo de estrategas, creativos y tecnólogos utiliza la IA para crear branding, contenido y experiencias que conectan, inspiran y generan lealtad."
                                    className="text-lg md:text-xl leading-relaxed text-gray-600"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Team Section */}
                    <section className="mb-24 md:mb-40">
                        <AnimatedWords as="h2" text="Nuestro Equipo de Expertos" className="text-4xl md:text-5xl font-light text-center mb-16" />
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                            {teamMembers.map((member) => (
                                <div key={member.name} className="text-center group">
                                    <div className="relative aspect-square overflow-hidden mb-4 transform group-hover:scale-105 transition-transform duration-300">
                                        <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300" />
                                    </div>
                                    <AnimatedWords as="h3" text={member.name} className="text-xl font-normal" />
                                    <AnimatedWords as="p" text={member.role} className="text-gray-500" />
                                </div>
                            ))}
                        </div>
                    </section>
                    
                    {/* Pillars Section */}
                    <section className="mb-24 md:mb-40">
                        <AnimatedWords as="h2" text="Nuestros Pilares Fundamentales" className="text-4xl md:text-5xl font-light text-left mb-16" />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                            {pillars.map((pillar) => (
                                <div key={pillar.title} className="border-t border-gray-200 pt-6">
                                    <AnimatedWords as="h3" text={pillar.title} className="text-2xl md:text-3xl font-normal mb-3" />
                                    <AnimatedWords as="p" text={pillar.description} className="text-lg text-gray-500" />
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* --- DUPLICATED SECTION --- */}
                <section className="py-20 md:py-32 px-6 overflow-hidden">
                    <div className="max-w-7xl mx-auto">
                        <div className="max-w-3xl mb-16 md:mb-24">
                            <AnimatedWords
                                as="h2"
                                text="LUMINIA: Tu Socio Estratégico en Marketing."
                                className="text-4xl md:text-5xl lg:text-6xl font-light !leading-tight"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-16 md:mb-24">
                            <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                                <ParallaxImage 
                                    src="https://luminia.cl/content/luminia-equipo-ux.jpeg" 
                                    alt="Equipo de Luminia en una sesión de estrategia"
                                    className="w-full h-full object-cover"
                                    speed={0.1}
                                />
                            </div>
                            <div className="aspect-[4/5] overflow-hidden mt-0 md:mt-24 rounded-2xl">
                                 <ParallaxImage 
                                    src="https://luminia.cl/content/fotografo-luminia.jpg" 
                                    alt="Fotógrafo de Luminia capturando una sesión de producto"
                                    className="w-full h-full object-cover" 
                                    speed={0.15}
                                />
                            </div>
                        </div>
                        
                        <div>
                            <AnimatedWords
                                as="p"
                                text="          Marketing de precisión, aseguramos el éxito y el crecimiento de tu marca en el competitivo entorno digital."
                                className="text-[27px] md:text-[34px] lg:text-[40px] leading-none text-gray-800 mb-10 text-justify font-light"
                            />
                            <a href="/proyectos" onClick={handleNavClick} className="inline-block text-black group text-2xl">
                                <span className="flex items-center space-x-2">
                                   <span>Explora nuestros proyectos</span>
                                   <span className="transition-transform group-hover:translate-x-1">↗</span>
                                </span>
                                 <span className="block max-w-0 group-hover:max-w-full transition-all duration-300 h-0.5 bg-black"></span>
                            </a>
                        </div>

                    </div>
                </section>

                {/* Parallax Image Section */}
                <section className="my-24 md:my-40">
                    <div className="container mx-auto px-6 text-center mb-16 md:mb-20">
                        <AnimatedWords
                            as="h2"
                            text="Innovación y Estrategia<br />para Marcas del Futuro."
                            className="text-4xl md:text-6xl font-light !leading-tight"
                        />
                    </div>
                    <div className="h-[450px] w-full overflow-hidden">
                         <ParallaxImage
                            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG9by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                            alt="Equipo colaborando en un proyecto innovador"
                            className="w-full h-full object-cover"
                            speed={0.1}
                         />
                    </div>
                </section>

                <div className="container mx-auto px-6 pb-32 md:pb-40">
                    {/* CTA Section */}
                    <section className="flex flex-col items-center justify-center text-center">
                        <AnimatedWords as="h2" text="¿Listo para transformar tu marca?" className="text-3xl md:text-5xl font-light mb-6" />
                        <AnimatedWords as="p" text="Conversemos sobre cómo nuestras estrategias de IA y marketing digital pueden llevar tu negocio al siguiente nivel." className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl" />
                        <a 
                            href="/contacto" 
                            onClick={handleNavClick} 
                            className="inline-block text-2xl font-normal text-black group"
                        >
                            <span className="flex items-center space-x-2">
                               <span>Agendar una consulta</span>
                               <span className="transform transition-transform group-hover:translate-x-2">→</span>
                            </span>
                             <span className="block max-w-0 group-hover:max-w-full transition-all duration-500 h-0.5 bg-black"></span>
                        </a>
                    </section>
                </div>

            </main>
            <Footer />
        </div>
    );
};

export default About;