import React, { useState, useEffect, useRef } from 'react';
import Hero from '../components/Hero';
import Tagline from '../components/Tagline';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import FeatureShowcase from '../components/FeatureShowcase';
import PunchlineShowcase from '../components/PunchlineShowcase';
import CenteredPunchline from '../components/CenteredPunchline';
import PortfolioProof from '../components/PortfolioProof';
import EvokeEmotionsSection from '../components/EvokeEmotionsSection';
import SecondAwardsSection from '../components/SecondAwardsSection';
import LoopingHeadline from '../components/LoopingHeadline';
import ClientLogoMarquee from '../components/ClientLogoMarquee';
import AnimatedWords from '../components/AnimatedWords';
import FeaturedWorks from '../components/FeaturedWorks';
import BookingMarquee from '../components/BookingMarquee';
import FranchiseBanner from '../components/FranchiseBanner';

interface HomeProps {
  onLoaded: () => void;
}

const PacmanAndGhosts: React.FC = () => {
    return (
        <div className="ghost_loader_wrap">
            <div className="ghosts">
                <div className="ghost four blinky"></div>
                <div className="ghost two clyde"></div>
                <div className="ghost one inky"></div>
                <div className="ghost three pinky"></div>
            </div>
            <div className="pacman-loader" aria-live="polite"></div>
        </div>
    );
};


const Home: React.FC<HomeProps> = ({ onLoaded }) => {
  const homePhrases = [
      { text: 'creatividad que conecta', fontClass: 'font-stroy' },
      { text: 'impacto que perdura', fontClass: 'font-stroy' },
      { text: 'innovación que impulsa', fontClass: 'font-stroy' },
      { text: 'huellas que permanecen', fontClass: 'font-stroy' }
  ];
  
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (href) {
        const navigateEvent = new CustomEvent('navigate', { detail: { path: href } });
        window.dispatchEvent(navigateEvent);
    }
  };

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const slidingWords = [
      { text: 'CONECTA', color: '#1fc2ed' }, // azul
      { text: 'PROVOCA', color: '#fce42d' }, // amarillo
      { text: 'EMOCIONA', color: '#d137e5' }  // fucsia
  ];
  
  const [visionWordIndex, setVisionWordIndex] = useState(0);
  const visionWords = [
      { text: 'VISION', color: '#fce42d' },
      { text: 'NEGOCIO', color: '#d137e5' },
      { text: 'PRODUCTO', color: '#1fc2ed' },
  ];

  const parallaxSectionRef = useRef<HTMLElement>(null);
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
        if (parallaxSectionRef.current) {
            const { top } = parallaxSectionRef.current.getBoundingClientRect();
            // Start effect when the element is in view
            if (top < window.innerHeight && top > -parallaxSectionRef.current.clientHeight) {
                const speed = 0.15; // Parallax speed factor
                setParallaxOffset(top * -speed);
            }
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial position

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
      const interval = setInterval(() => {
          setCurrentWordIndex(prevIndex => (prevIndex + 1) % slidingWords.length);
      }, 2500);

      const visionInterval = setInterval(() => {
        setVisionWordIndex(prevIndex => (prevIndex + 1) % visionWords.length);
      }, 2000);

      return () => {
        clearInterval(interval);
        clearInterval(visionInterval);
      };
  }, [slidingWords.length, visionWords.length]);
  
  return (
    <div className="bg-black text-white font-sans antialiased relative">
      <SEO 
        title="Agencia de Crecimiento Digital con IA"
        description="Luminia combina branding estratégico, diseño web y IA generativa para posicionar marcas líderes. Aceleramos tu crecimiento en la era digital."
        keywords="agencia digital, IA generativa, branding, diseño web, marketing digital, crecimiento empresarial"
      />
      <main>
        <Hero onLoaded={onLoaded} phrases={homePhrases} />
        
        <Tagline />
        <BookingMarquee />
        <div><FeatureShowcase /></div>
        <div className="relative">
            <CenteredPunchline />
        </div>
        <div><PunchlineShowcase /></div>
        <div><PortfolioProof /></div>
        
        <section 
          className="looping-headline-section bg-black looping-headline-home relative z-20"
        >
            <LoopingHeadline />
        </section>
        
        <FeaturedWorks />

        <ClientLogoMarquee />

        <section className="bg-white pt-20 md:pt-32 pb-16">
            <div className="max-w-3xl mx-auto text-center px-6">
                 <div className="max-w-lg mx-auto">
                    <AnimatedWords
                        as="p"
                        text="Utilizamos la tecnología de IA más avanzada para crear narrativas de marca auténticas."
                        className="text-md md:text-lg font-light text-gray-500 mb-8"
                    />
                 </div>
                 <h2 className="text-6xl md:text-8xl lg:text-9xl font-stroy !leading-none text-black flex flex-wrap justify-center items-center gap-x-4">
                    <span>INSPIRA Y</span>
                    <div className="relative w-[8.5ch] h-[1em] text-left">
                        {slidingWords.map((word, index) => (
                            <span
                                key={index}
                                className="absolute inset-0 transition-all duration-1000 ease-elegant text-center"
                                style={{
                                    transform: currentWordIndex === index ? 'translateX(0)' : (index < currentWordIndex ? 'translateX(-100%)' : 'translateX(100%)'),
                                    opacity: currentWordIndex === index ? 1 : 0,
                                    color: word.color,
                                }}
                            >
                                {word.text}
                            </span>
                        ))}
                    </div>
                </h2>
                <AnimatedWords
                    as="p"
                    text="Proyectos Visuales y Creatividad Sin limites."
                    className="text-xl md:text-2xl font-light text-gray-700 mt-8"
                />
            </div>
        </section>
        
        <SecondAwardsSection />

        <section className="bg-white text-black py-20 md:py-24 px-6">
            <div className="max-w-7xl mx-auto">
                <p className="font-stroy text-xl md:text-2xl opacity-80 uppercase tracking-widest">Clientes y Colaboraciones</p>
                <h2 className="font-marfa text-4xl md:text-5xl max-w-4xl mt-4">Impulsamos tu marca para que deje de competir y comience a conquistar.</h2>
            </div>
        </section>

        <EvokeEmotionsSection />

        <section ref={parallaxSectionRef} className="relative bg-white text-black py-20 md:py-40 flex flex-col items-center justify-center text-center px-6 overflow-hidden">
            <div style={{ transform: `translateY(${parallaxOffset}px)` }}>
                <div className="overflow-hidden">
                    <AnimatedWords
                        as="h2"
                        text="SOMOS ARQUITECTOS<br />DE MARCAS"
                        className="text-[43px] md:text-[46px] lg:text-[6.5rem] font-stroy uppercase leading-none"
                    />
                </div>

                <div className="mt-12">
                    <a href="/contacto" onClick={handleNavClick} className="relative inline-block group">
                        <div className="relative z-10 px-10 py-5 bg-white text-black text-2xl md:text-3xl font-normal border-2 border-black rounded-full transition-transform duration-300 ease-elegant group-hover:-translate-y-1 group-hover:-translate-x-1">
                            Iniciemos tu proximo proyecto
                        </div>
                        <div className="absolute inset-0 bg-black rounded-full"></div>
                    </a>
                </div>
            </div>
            <div className="mt-20 transform scale-150">
                <PacmanAndGhosts />
            </div>
        </section>
        
        <FranchiseBanner />
        
        <section className="bg-white text-black py-20 md:py-32 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                {/* Left Column: Text */}
                <div className="text-left">
                    <AnimatedWords
                        as="p"
                        text="Proyectos Visuales y Creatividad"
                        className="text-xl md:text-2xl font-light text-gray-700 mb-8"
                    />
                    <div className="text-5xl md:text-6xl lg:text-7xl font-stroy !leading-none text-black">
                        <AnimatedWords as="h2" text="HABLEMOS DE" className="text-5xl md:text-6xl lg:text-7xl font-stroy !leading-none text-black" />
                        <div className="flex items-center gap-x-4">
                            <AnimatedWords as="span" text="TU" className="text-5xl md:text-6xl lg:text-7xl font-stroy !leading-none text-black" />
                            <div className="looping-words">
                                <div className="looping-words__containers" style={{ fontSize: 'inherit' }}>
                                    <div className="looping-words__hidden" style={{ transform: `translateY(-${visionWordIndex * (100 / visionWords.length)}%)` }}>
                                        {visionWords.map((word, index) => (
                                            <p key={index} className="looping-words__p" style={{ color: word.color, fontSize: 'inherit', fontFamily: 'inherit', justifyContent: 'flex-start' }}>
                                                {word.text}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="max-w-lg">
                        <AnimatedWords
                            as="p"
                            text="Convirtamos tus ideas + Tecnología + creatividad para darle vida a tu marca."
                            className="text-md md:text-lg font-light text-gray-500 mt-8"
                        />
                    </div>
                </div>

                {/* Right Column: Form */}
                <div>
                    <form 
                        name="homepage-contact" 
                        method="POST" 
                        data-netlify="true"
                        className="contact-form"
                    >
                        <input type="hidden" name="form-name" value="homepage-contact" />

                        <div className="form-group">
                            <input type="text" id="home-name" name="name" className="form-input" placeholder=" " required />
                            <label htmlFor="home-name" className="form-label">Nombre</label>
                        </div>

                        <div className="form-group">
                            <input type="email" id="home-email" name="email" className="form-input" placeholder=" " required />
                            <label htmlFor="home-email" className="form-label">Email</label>
                        </div>

                        <div className="form-group">
                            <textarea id="home-message" name="message" className="form-input" placeholder=" " rows={3} required></textarea>
                            <label htmlFor="home-message" className="form-label">Cuéntanos tu idea</label>
                        </div>

                        <div className="text-left mt-12">
                            <button type="submit" className="relative inline-block group border-none bg-transparent p-0 cursor-pointer">
                                <div className="relative z-10 px-8 py-4 bg-white text-black text-lg border-2 border-black rounded-full transition-transform duration-300 ease-elegant group-hover:-translate-y-1 group-hover:-translate-x-1 flex items-center gap-2">
                                    Empecemos ahora
                                    <span className="arrow transition-transform duration-300 group-hover:translate-x-1">→</span>
                                </div>
                                <div className="absolute inset-0 bg-black rounded-full"></div>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default Home;