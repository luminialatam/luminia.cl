import React from 'react';
import AnimatedWords from './AnimatedWords';

const Footer: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (href) {
        const navigateEvent = new CustomEvent('navigate', { detail: { path: href } });
        window.dispatchEvent(navigateEvent);
    }
  };

  return (
    <footer id="contacto" className="bg-black text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-b border-white/20 pb-12">
          <div className="flex flex-col justify-between">
            <div>
              <AnimatedWords as="h2" text="Hablemos." className="text-5xl md:text-6xl lg:text-7xl font-sans font-normal leading-tight" />
            </div>
            <div>
              <p className="text-gray-400 text-lg">Consultas y Proyectos:</p>
               <a
                href="mailto:hola@luminia.cl"
                className="inline-flex items-center text-white font-normal group text-lg pb-1 mt-1 border-b-2 border-dotted border-white/50 hover:border-white transition-colors"
              >
                hola@luminia.cl
                <span className="ml-2 transition-transform duration-300 group-hover:translate-x-2">→</span>
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="font-normal mb-4 text-xl">Navegación</h3>
              <ul className="space-y-2 text-gray-400 text-base">
                <li><a href="/inicio" onClick={handleNavClick} className="hover:text-white">Inicio</a></li>
                <li><a href="/servicios" onClick={handleNavClick} className="hover:text-white">Servicios</a></li>
                <li><a href="/nosotros" onClick={handleNavClick} className="hover:text-white">Nosotros</a></li>
                <li><a href="/proyectos" onClick={handleNavClick} className="hover:text-white">Proyectos</a></li>
                <li><a href="/apps" onClick={handleNavClick} className="hover:text-white">Apps</a></li>
                <li><a href="/demo" onClick={handleNavClick} className="hover:text-white">Demo</a></li>
                <li><a href="/testimonios" onClick={handleNavClick} className="hover:text-white">Testimonios</a></li>
                <li><a href="/experimentos" onClick={handleNavClick} className="hover:text-white">Experimentos</a></li>
                <li><a href="/wonder" onClick={handleNavClick} className="hover:text-white">Wonder</a></li>
                <li><a href="/menu" onClick={handleNavClick} className="hover:text-white">Menu Demo</a></li>
                <li><a href="/contacto" onClick={handleNavClick} className="hover:text-white">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-normal mb-4 text-xl">Redes Sociales</h3>
              <ul className="space-y-2 text-gray-400 text-lg">
                <li><a href="#" className="hover:text-white flex items-center">Instagram <span>↗</span></a></li>
                <li><a href="#" className="hover:text-white flex items-center">LinkedIn <span>↗</span></a></li>
              </ul>
              <div className="mt-8">
                <p className="font-normal text-lg">Santiago.</p>
                <p className="font-normal text-lg">París—Francia</p>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-12 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-4 text-gray-400 text-lg mb-8 md:mb-0">
            <a href="#" className="hover:text-white">Términos y Condiciones</a>
            <span>©13—25</span>
          </div>
          <div className="w-full md:w-auto">
             <span className="text-5xl font-medium tracking-wide">luminia</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;