import React, { useState, useRef, useEffect } from 'react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import AnimatedWords from '../components/AnimatedWords';
import Breadcrumb from '../components/Breadcrumb';
import ParallaxImage from '../components/ParallaxImage';

// --- Sub-componentes y datos para la página Demo ---

// Componente para cada tarjeta de proyecto
const ProjectCard: React.FC<{ project: any }> = ({ project }) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <a href="#" className="relative block w-80 md:w-96 flex-shrink-0" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        <img src={project.imageUrl} alt={project.title} className={`w-full h-full object-cover transition-transform duration-500 ease-in-out ${isHovered ? 'scale-105' : 'scale-100'}`} />
      </div>
      <div className="mt-4">
        <h3 className="font-medium text-lg">{project.title}</h3>
        <p className="text-gray-500">Ver proyecto</p>
      </div>
    </a>
  );
};


// --- Página Demo principal ---

const Demo: React.FC = () => {

  const projects = [
    { title: 'Branding y Diseño de Marca', imageUrl: 'https://luminia.cl/content/selva-pura/selva-pura-mockup-vertical.jpg' },
    { title: 'Identidad Visual', imageUrl: 'https://luminia.cl/content/selva-pura/selva-pura-branding.jpg' },
    { title: 'Diseño de Packaging', imageUrl: 'https://luminia.cl/content/selva-pura/selva-pura-moringa.jpg' },
    { title: 'Papelería Corporativa', imageUrl: 'https://luminia.cl/content/selva-pura/selva-pura-tarjetas.jpg' },
    { title: 'Packaging Secundario', imageUrl: 'https://luminia.cl/content/im-home-videos-luminia.cl.jpg' },
    { title: 'Packaging', imageUrl: 'https://luminia.cl/content/selva-pura/selva-pura-doypack.jpg' },
    { title: 'Merchandising', imageUrl: 'https://luminia.cl/content/selva-pura/selva-pura-bolsa.jpg' },
    { title: 'Material Promocional', imageUrl: 'https://luminia.cl/content/selva-pura/selva-pura-bolso-tela.jpg' },
  ];
  
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      const href = e.currentTarget.getAttribute('href');
      if (href) {
          const navigateEvent = new CustomEvent('navigate', { detail: { path: href } });
          window.dispatchEvent(navigateEvent);
      }
  };

  return (
    <div className="bg-white text-black">
      <SEO
        title="Caso de Éxito: Branding para Selva Pura"
        description="Descubre cómo Luminia desarrolló la identidad de marca, diseño web, packaging y más para Selva Pura, una marca de superalimentos y productos naturales."
        keywords="branding, diseño de marca, diseño web, packaging, papelería, merchandising, superalimentos, Selva Pura, caso de éxito, agencia digital"
      />

      {/* Hero Section */}
      <section className="h-screen w-full relative flex items-center justify-center text-white overflow-hidden">
          <div className="absolute inset-0 z-0">
              <ParallaxImage
                  src="https://luminia.cl/content/selva-pura/header-mockup-selva-pura-luminia.jpg"
                  alt="Productos de Selva Pura en un entorno natural"
                  className="w-full h-full object-cover"
                  speed={0.2}
              />
              <div className="absolute inset-0 bg-black/30"></div>
          </div>
           <div className="relative z-10 text-center">
               {/* Title removed as per request */}
           </div>
      </section>

      {/* Intro Block Section */}
      <section className="py-24 md:py-40 px-6">
        <div className="max-w-5xl mx-auto mb-12">
          <Breadcrumb crumbs={[{ label: 'Inicio', path: '/' }, { label: 'Proyectos', path: '/proyectos' }, { label: 'Selva Pura' }]} />
        </div>
        <div className="max-w-5xl mx-auto">
          <AnimatedWords
              as="p"
              text="Para Selva Pura, una marca nacida de la riqueza de la naturaleza, creamos una identidad que evoca pureza y vitalidad. Nuestro desafío fue traducir la esencia de sus superalimentos —maqui, matcha, moringa— en un lenguaje visual que conectara con un público consciente y moderno. Fusionamos estrategia de marca con un diseño orgánico para construir una experiencia auténtica desde el primer contacto."
              className="text-[27px] md:text-[34px] lg:text-[40px] leading-none text-gray-800 text-justify font-light"
          />
        </div>
      </section>

      {/* Projects Carousel Section */}
      <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 mb-12 w-full flex justify-between items-center">
            <AnimatedWords as="h3" text="Dando forma a marcas con estrategia e identidad." className="text-xl"/>
            <div className="flex items-center gap-4">
                <a href="/proyectos" onClick={handleNavClick} className="group text-lg">
                  Ver todo el trabajo
                  <span className="block max-w-0 group-hover:max-w-full transition-all duration-300 h-0.5 bg-black"></span>
                </a>
            </div>
          </div>
          <div
            className="w-full overflow-x-hidden"
          >
            <div className="flex animate-marquee-slow hover:[animation-play-state:paused] w-max">
               {/* Render projects twice for a seamless loop */}
               {projects.map(p => <div key={p.title} className="px-4"><ProjectCard project={p} /></div>)}
               {projects.map(p => <div key={`${p.title}-clone`} className="px-4"><ProjectCard project={p} /></div>)}
            </div>
          </div>
      </section>

      {/* Detail Section 1 */}
      <section className="py-24 md:pt-20 md:pb-28 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
              <div className="h-[600px] overflow-hidden">
                  <ParallaxImage src="https://luminia.cl/content/selva-pura/selva-pura-mockup-vertical.jpg" alt="Packaging y branding de Selva Pura" speed={0.15}/>
              </div>
              <div className="md:pl-12">
                  <AnimatedWords as="h3" text="Una Identidad Visual que Florece en Cada Detalle." className="text-3xl md:text-5xl font-light !leading-tight mb-8" />
                  <AnimatedWords as="p" text="Desarrollamos un ecosistema de marca completo para Selva Pura. Desde el logotipo hasta el packaging de sus superalimentos en polvo y aceites esenciales, cada elemento fue diseñado para comunicar calidad y origen natural. Creamos una papelería cohesiva y un merchandising atractivo que extiende la experiencia de marca más allá del producto, construyendo una comunidad leal y comprometida." className="text-lg text-gray-600 mb-8" />
                  <a href="/servicios" onClick={handleNavClick} className="text-xl group">
                      Explora nuestros servicios de branding
                      <span className="block max-w-0 group-hover:max-w-full transition-all duration-300 h-0.5 bg-black"></span>
                  </a>
              </div>
          </div>
      </section>
      
      {/* Detail Section 2 */}
       <section className="py-24 md:pt-20 md:pb-28 px-6">
          <div className="max-w-5xl mx-auto text-left">
               <AnimatedWords as="h3" text="En Luminia, construimos marcas con propósito. Para Selva Pura, no solo diseñamos una cara bonita, sino que contamos una historia de bienestar y conexión con la tierra. Creemos que el diseño excepcional, aplicado con estrategia, es la herramienta más poderosa para que las marcas auténticas prosperen en el mercado actual." className="text-[27px] md:text-[34px] lg:text-[40px] leading-none text-gray-800 text-justify mb-12 font-light" />
               <a href="/nosotros" onClick={handleNavClick} className="text-xl group inline-block">
                  Sobre Luminia
                  <span className="block max-w-0 group-hover:max-w-full transition-all duration-300 h-0.5 bg-black"></span>
              </a>
          </div>
      </section>

      {/* Impact Banner Section */}
      <section className="py-32 md:py-48 px-6 relative text-white text-center">
          <div className="absolute inset-0 z-0 h-full w-full">
              <ParallaxImage src="https://luminia.cl/content/selva-pura/hero-banner.jpeg" alt="Ingredientes naturales y puros de Selva Pura" speed={0.2} />
              <div className="absolute inset-0 bg-black/0"></div>
          </div>
          <div className="relative z-10 max-w-4xl mx-auto">
              <AnimatedWords as="h2" text="El Bienestar Nace de la Tierra." className="text-5xl md:text-7xl font-medium mb-8" />
              <AnimatedWords as="p" text="Nuestra filosofía es simple: ingredientes puros y procesos honestos. Creemos que la vitalidad que buscas se encuentra en el poder y la simplicidad de la naturaleza." className="text-lg md:text-xl" />
          </div>
      </section>

      <Footer />
    </div>
  );
};

export default Demo;