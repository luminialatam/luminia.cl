import React, { useState } from 'react';
import AnimatedWords from './AnimatedWords';
import ScrollAnimator from './ScrollAnimator';

const archiveProjects = [
  {
    id: 1,
    title: 'Estrategia de Marca y Branding',
    category: 'Branding',
    description: 'Creamos identidades de marca sólidas y memorables que conectan con tu audiencia y construyen lealtad a largo plazo.',
    images: [
      'https://images.prismic.io/inertia-website/Z8ruwhsAHJWomOsK_TP_ThirdFloor_JW_R%26D_07_0191.png?auto=format%2Ccompress&w=750',
      'https://images.prismic.io/rejouice-2024/Z1r5Y5bqstJ98aaF_rivian.jpg?auto=format,compress',
      'https://images.prismic.io/rejouice-2024/Z2AYnZbqstJ98i2G_oura-abdul-ovaice-photography-cd-21.png?auto=format,compress',
    ]
  },
  {
    id: 2,
    title: 'web design + ux/ui + contenidos',
    category: 'Web Design',
    description: 'Diseñamos experiencias web intuitivas y atractivas, optimizadas para la conversión y la máxima satisfacción del usuario.',
    images: [
      'https://images.prismic.io/inertia-website/Z8R1PhsAHJWomB7n_01.png?auto=format%2Ccompress&w=750',
      'https://martinbriceno.xyz/uploads/os2.jpg.webp',
      'https://martinbriceno.xyz/uploads/os3.jpg.webp',
    ]
  },
  {
    id: 3,
    title: 'Desarrollo Web con IA Integrada',
    category: 'Development',
    description: 'Integramos inteligencia artificial para potenciar sitios web con personalización, análisis predictivo y funcionalidades avanzadas.',
    images: [
      'https://images.prismic.io/inertia-website/Z8RrrBsAHJWomB6G_62166f3c4cb3b29f0fac975c_JoMalone_Website_23.jpg?auto=format%2Ccompress&w=750',
      'https://martinbriceno.xyz/uploads/686abc4f5a82c_ds2.jpg.webp',
      'https://martinbriceno.xyz/uploads/ds3.jpg.webp',
    ]
  },
  {
    id: 4,
    title: 'ia generativa + avatars',
    category: 'AI',
    description: 'Utilizamos IA para crear avatares y contenido dinámico que revolucionan la interacción digital y la comunicación de marca.',
    images: [
      'https://martinbriceno.xyz/uploads/686ab062156ed_a1.jpg.webp',
      'https://martinbriceno.xyz/uploads/686ab070b3729_a2.jpg.webp',
      'https://martinbriceno.xyz/uploads/686ab08079b80_a3.jpg.webp',
    ]
  },
  {
    id: 5,
    title: 'Producción de Contenido Multimedia',
    category: 'Content',
    description: 'Producimos videos, animaciones y contenido visual de alto impacto que cuentan tu historia y capturan la atención de tu audiencia.',
    images: [
      'https://martinbriceno.xyz/uploads/b1.jpg.webp',
      'https://martinbriceno.xyz/uploads/b2.jpg.webp',
      'https://martinbriceno.xyz/uploads/b3.jpg.webp',
    ]
  },
];

const ArchivesSection: React.FC = () => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const hoveredProject = hoveredIndex !== null ? archiveProjects[hoveredIndex] : null;

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        // Placeholder for navigation logic if needed in the future
    };

    return (
        <div className="about_rel">
            <div className="about_rel_content">
                <div className="about_rel_tt">
                    <AnimatedWords
                        as="h2"
                        text="NUESTROS SERVICIOS"
                        className="text-gray-500 text-sm md:text-base uppercase tracking-widest"
                    />
                </div>
                <ul className="about_rel_list">
                    {archiveProjects.map((project, index) => (
                        <ScrollAnimator key={project.id} delay={100 + index * 75}>
                            <li 
                                className="about_rel_el"
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                            >
                                <a href="#" onClick={handleNavClick}>
                                    <span className="h5">({String(project.id).padStart(2, '0')})</span>
                                    <span className="h5">{project.title}</span>
                                    <span className="h5">{project.category}</span>
                                </a>
                            </li>
                        </ScrollAnimator>
                    ))}
                </ul>
            </div>
            <div className="about_rel_images_container">
                 <div className={`archive_visuals ${hoveredProject ? 'visible' : ''}`}>
                    {hoveredProject && (
                        <>
                            <div className="archive_image_strip">
                                {hoveredProject.images.map((imgSrc, imgIndex) => (
                                    <div 
                                        key={imgIndex} 
                                        className="archive_image_wrapper"
                                        style={{ transitionDelay: `${imgIndex * 75}ms` }}
                                    >
                                        <img 
                                            src={imgSrc} 
                                            alt={`${hoveredProject.title} archive image ${imgIndex + 1}`} 
                                            loading="lazy"
                                            className="archive_image"
                                        />
                                    </div>
                                ))}
                            </div>
                            <p className="archive_description">
                                {hoveredProject.description}
                            </p>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ArchivesSection;