import React, { useState } from 'react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

// --- SVG Icon Components ---
const ServiceToolsIcon = () => (
    <svg role="img" viewBox="0 0 48 48" preserveAspectRatio="xMinYMin meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Design Support" className="w-10 h-10">
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
            <path d="m12.4 13.3 8.3 8.4m-8.3-8.4H7L5 7.8l2-1.9 5.5 1.9Zm24.5-6-4.8 4.9a4.6 4.6 0 0 0-1.3 1.5 1.8 1.8 0 0 0 0 1.1 4.6 4.6 0 0 0 1.3 1.6l.4.4A4.6 4.6 0 0 0 34 18a1.8 1.8 0 0 0 1.2 0 4.6 4.6 0 0 0 1.5-1.2l4.5-4.5A10.2 10.2 0 0 1 29.8 26a7.4 7.4 0 0 0-1.6-.2 1.5 1.5 0 0 0-.7.2 5 5 0 0 0-1 .8L13.4 40.2a4 4 0 0 1-5.5-5.6L21 21.4a5 5 0 0 0 .9-1 1.5 1.5 0 0 0 .2-.7 7.4 7.4 0 0 0-.3-1.6A10.2 10.2 0 0 1 37 7.3ZM23.5 30l10.2 10.2a4 4 0 1 0 5.5-5.6l-8.4-8.4a10.1 10.1 0 0 1-1.7-.3 2 2 0 0 0-2 .5Z"></path>
        </g>
    </svg>
);

const ArrowRightIcon = () => (
    <svg role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" preserveAspectRatio="xMidYMin meet" className="w-6 h-6">
        {/* FIX: Changed strokeLinejoin from "square" to "miter" to fix invalid SVG attribute value. */}
        <path d="M4.77 11.943h13.321m1.025 0L11.943 4.77m7.173 7.173-7.173 7.173" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter"></path>
    </svg>
);

const PlusIcon = () => (
     <svg role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" preserveAspectRatio="xMidYMin meet" className="w-6 h-6">
        {/* FIX: Changed strokeLinejoin from "square" to "miter" to fix invalid SVG attribute value. */}
        <path d="M12 4.5v15M4.5 12h15" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter"></path>
    </svg>
);


// --- Reusable Components ---
const ExtrudeChar: React.FC<{ char: string, index: number }> = ({ char, index }) => (
    <span className="--char --extrude" style={{ zIndex: 10 - index, opacity: 1 }}>
        <span className="--base">{char}</span>
        {[...Array(8)].map((_, i) => (
            <span key={i} className="--faux" aria-hidden="true" style={{ transform: `translateX(${i * 0.01}em) translateY(-${i * 0.01}em)` }}>{char}</span>
        ))}
        <span className="--top" style={{ transform: `translateX(0.08em) translateY(-0.08em)` }}>
            <span className="--faux" aria-hidden="true">{char}</span>
            <span className="--light" aria-hidden="true">{char}</span>
        </span>
    </span>
);


const ExtrudeText: React.FC<{ text: string }> = ({ text }) => (
    <span className="part-extrude" data-nosnippet="">
        {text.split(' ').map((word, wordIndex) => (
            <React.Fragment key={wordIndex}>
                <span className="--word">
                    {word.split('').map((char, charIndex) => (
                        <ExtrudeChar key={charIndex} char={char} index={charIndex} />
                    ))}
                </span>
                {wordIndex < text.split(' ').length - 1 && ' '}
            </React.Fragment>
        ))}
    </span>
);

const AccordionItem: React.FC<{ title: string; content: string; isOpen: boolean; onClick: () => void; }> = ({ title, content, isOpen, onClick }) => (
    <li className="ui-accordion_item">
        <button className={`ui-accordion_trigger --grid-b ${isOpen ? '--active' : ''}`} onClick={onClick}>
            <div className="ui-accordion_icon"><PlusIcon /></div>
        </button>
        <article className="--ui-grow --grid-b">
            <button className="ui-accordion_header --input-reset w-full text-left" onClick={onClick}>
                <header><p className="--type-subtitle">{title}</p></header>
            </button>
            <div className={`ui-accordion_area ${isOpen ? '--active' : ''}`}>
                <p className="--type-subtext">{content}</p>
            </div>
        </article>
    </li>
);

// --- Page Component ---
const Wonder: React.FC = () => {
    const [openAccordion, setOpenAccordion] = useState<number | null>(0);

    const handleAccordionClick = (index: number) => {
        setOpenAccordion(openAccordion === index ? null : index);
    };

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const href = e.currentTarget.getAttribute('href');
        if (href) {
            const navigateEvent = new CustomEvent('navigate', { detail: { path: href } });
            window.dispatchEvent(navigateEvent);
        }
    };
    
    const faqs = [
        { q: "What kind of things can you help support on?", a: "As a small team with a broad range of skills, we're well positioned to assist with almost any creative requirement. From website or digital product updates or feature development to content or campaign creation. We also have a strong network, so if we can't do something in house, we almost certainly will know someone who can help us deliver!" },
        { q: "Can you help me work out how to get everything done?", a: "Establishing a good plan of action is the first step in any of our engagements. We want the maximum impact in the shortest timeframe, so establishing the priority of your needs and any dependencies is key. We will do this with any key stakeholders to ensure everyone in your team is on board." },
        { q: "What if I run out of work for you to do?", a: "Generally our engagements are rolling, meaning you can cancel whenever. If you've run out of predefined tasks but still want our assistance, we will be able to suggest further work or conduct an audit to see where our input would be valuable." },
        { q: "What happens at the end of our engagement?", a: "If the time has come for us to part ways, we'll hand over any remaining deliverables or working files and send any last invoices." }
    ];

    const carouselImages1 = [
        "https://wondermake.xyz/thumbs/support-06-4009_showcase-media-retina.jpg",
        "https://wondermake.xyz/thumbs/support-12-49188_showcase-media-retina.png",
        "https://wondermake.xyz/thumbs/support-16-15701_showcase-media-retina.png",
        "https://wondermake.xyz/thumbs/support-15-82783_showcase-media-retina.png",
        "https://wondermake.xyz/thumbs/support-08-6382_showcase-media-retina.jpg",
        "https://wondermake.xyz/thumbs/support-13-24490_showcase-media-retina.png",
    ];

    const carouselImages2 = [
        "https://wondermake.xyz/thumbs/support-05-82882_showcase-media-retina.png",
        "https://wondermake.xyz/thumbs/support-11-80406_showcase-media-retina.png",
        "https://wondermake.xyz/thumbs/support-01-81572_showcase-media-retina.png",
        "https://wondermake.xyz/thumbs/support-07-7782_showcase-media-retina.png",
        "https://wondermake.xyz/thumbs/support-14-34184_showcase-media-retina.png",
    ];


    return (
        <div className="wonder-page-body">
            <SEO
              title="Soporte de Diseño Creativo"
              description="Piensa en nosotros como una extensión de tu equipo. Te ayudaremos con tus diversas necesidades creativas, desde contenido social hasta consultoría de diseño."
              keywords="soporte de diseño, agencia creativa, diseño ad-hoc, suscripción de diseño, consultoría creativa"
            />
            <main className="template-service">
                <article className="--ui-px-lg">
                    <div className="--ui-x --ui-space-xl">
                        <section>
                            <div className="--ui-relative">
                                <div className="part-box"><span></span><span></span><span></span><span></span></div>
                                <div className="p-8 md:p-12">
                                    <header className="part-title --type-center --ui-space-sm">
                                        <p className="part-title_label"><ServiceToolsIcon/></p>
                                        <div className="--ui-space">
                                            <h1 className="--type-heading --type-cms --type-balance">
                                                <ExtrudeText text="Design Support" />
                                            </h1>
                                            <p className="--ui-x-narrow --type-opening --type-balance">Piensa en nosotros como una extensión de tu equipo y te ayudaremos con tus variadas necesidades creativas.</p>
                                        </div>
                                    </header>
                                    <div className="part-showcase">
                                      <div className="ui-carousel">
                                        <div className="ui-carousel_container">
                                          {[...carouselImages1, ...carouselImages1].map((src, i) => <img key={i} src={src} className="part-showcase_media" alt={`Showcase image ${i+1}`}/>)}
                                        </div>
                                      </div>
                                      <div className="ui-carousel">
                                        <div className="ui-carousel_container">
                                          {[...carouselImages2, ...carouselImages2].map((src, i) => <img key={i} src={src} className="part-showcase_media" alt={`Showcase image ${i+1}`}/>)}
                                        </div>
                                      </div>
                                    </div>
                                </div>
                            </div>
                            <div className="--grid mt-8">
                                <a href="/proyectos" onClick={handleNavClick} className="ui-button --icon-right --grid-span-2 md:--grid-span-1 md:--grid-start-3">
                                  <span className="ui-button_inner">
                                    <span className="ui-button_text">Ver nuestro trabajo</span>
                                    <ArrowRightIcon />
                                  </span>
                                </a>
                            </div>
                        </section>

                        <section className="mt-20 md:mt-40">
                             <div className="--grid-b --ui-px-sm --ui-py --fx-glass">
                                <h2 className="--type-heading --type-cms --type-center">
                                    <ExtrudeText text="Your new creative partners" />
                                </h2>
                            </div>
                            <div className="--grid mt-8">
                                <div className="--grid-span-4 md:--grid-span-2">
                                    <div className="--grid-b --ui-p-sm --fx-glass">
                                        <p className="--ui-x-reduced --type-subtitle --type-cms">Un gran diseño eleva a grandes empresas. Asóciate con nosotros y concéntrate en lo que haces mejor, con la seguridad de que tus requisitos de diseño están en buenas manos.</p>
                                    </div>
                                </div>
                                <div className="--grid-span-4 md:--grid-span-2">
                                    <div className="--grid-b --ui-p-sm --ui-space --fx-glass">
                                        <p className="--ui-x-reduced --type-opening --type-cms">Desde la creación de contenido social hasta la consultoría general de diseño, ya sea un proyecto en curso o una sola presentación, estamos aquí para actuar como tu equipo interno adaptable.</p>
                                        <p className="--ui-x-reduced --type-text --type-cms mt-4">En Luminia, simplificaremos tu proceso de diseño. A medida que tu negocio crece y cambia, nuestro amplio conjunto de habilidades garantiza que podamos apoyarte en tu viaje.</p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="template-service_faq --grid mt-20 md:mt-40">
                             <div className="--grid-span-4 md:--grid-span-2">
                                <ul className="ui-accordion --fx-glass">
                                    {faqs.map((faq, index) => (
                                        <AccordionItem 
                                            key={index}
                                            title={faq.q}
                                            content={faq.a}
                                            isOpen={openAccordion === index}
                                            onClick={() => handleAccordionClick(index)}
                                        />
                                    ))}
                                </ul>
                            </div>
                            <div className="--grid-span-4 md:--grid-span-2 md:sticky top-24 h-fit">
                                <div className="--grid-b --ui-p --ui-space-sm --fx-glass">
                                    <p className="--type-heading --type-cms --type-center --type-balance">
                                        <ExtrudeText text="Common Questions" />
                                    </p>
                                    <p className="--ui-x-narrow --type-text --type-center --type-balance">Algunos de los aspectos comunes de nuestros proyectos de diseño web y construcción digital.</p>
                                </div>
                                <div className="--grid mt-4">
                                    <a href="/contacto" onClick={handleNavClick} className="ui-button --icon-right --grid-span-4 md:--grid-span-2 md:--grid-start-2">
                                        <span className="ui-button_inner">
                                            <span className="ui-button_text">Ponte en contacto</span>
                                            <ArrowRightIcon />
                                        </span>
                                    </a>
                                </div>
                            </div>
                        </section>
                    </div>
                </article>
            </main>
            <Footer />
        </div>
    );
};

export default Wonder;