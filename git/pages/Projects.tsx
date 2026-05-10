import React, { useState, useMemo } from 'react';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import AnimatedWords from '../components/AnimatedWords';
import ProjectListItem from '../components/ProjectListItem';
import AnimatedArrowLink from '../components/AnimatedArrowLink';
import VideoHero from '../components/VideoHero';

const allProjects = [
  {
    id: 'adidas',
    category: 'Photografía',
    date: '8 ENERO 25.',
    title: 'adidas (Running) - shot\nPhotografía Revista Ed',
    imageUrl: 'https://luminia.cl/content/adidas-running-luminia.cl.jpg?auto=format,compress',
    projectUrl: '#',
  },
  {
    id: 'RayBan',
    category: 'Photografía',
    date: '5 DICIEMBRE 25.',
    title: 'Our Marin Bikes Product Film wins x2 Gold at\nthe MUSE Awards',
    imageUrl: 'https://luminia.cl/content/proyectos/rayban-proyectos-luminia.jpg?auto=format,compress',
    projectUrl: '#',
  },
  {
    id: 'gemma',
    category: 'News',
    date: '13 MAR 25.',
    title: 'Gemma Garman Steps Up as Executive\nProducer at Inertia Studios',
    imageUrl: 'https://luminia.cl/content/proyectos/selva-proyectos-luminia.jpg?auto=format,compress',
    projectUrl: '#',
  },
{
    id: 'veuve',
    category: 'News',
    date: '13 MAR 25.',
    title: 'Veuve Clicquot Social Media Campaign\nLaunch for Summer Collection',
    imageUrl: 'https://luminia.cl/content/proyectos/clicquot-proyectos-luminia.jpg?auto=format,compress',
    projectUrl: '#',
  },
  {
    id: 'landrover',
    category: 'News',
    date: '13 MAR 25.',
    title: 'Land Rover Adventure Series: A Cinematic\nJourney Through the Andes',
    imageUrl: 'https://luminia.cl/content/proyectos/landrover-proyectos-luminia.jpg?auto=format,compress',
    projectUrl: '#',
  },
  {
    id: 'corporate-rebrand',
    category: 'Branding',
    date: '22 ABRIL 25.',
    title: 'Rebranding corporativo para una startup\ntecnológica global',
    imageUrl: 'https://luminia.cl/content/proyectos/puma-proyectos-luminia.jpg?auto=format,compress',
    projectUrl: '#',
  },
  {
    id: 'ecommerce-launch',
    category: 'Web Design',
    date: '15 MAYO 25.',
    title: 'Lanzamiento de e-commerce para marca\nde moda sostenible',
    imageUrl: 'https://luminia.cl/content/proyectos/rossignol-proyectos-luminia.jpg?auto=format,compress',
    projectUrl: '#',
  },
  {
    id: 'video-campaign',
    category: 'Content',
    date: '01 JUNIO 25.',
    title: 'Campaña de video viral para una nueva\nbebida energética',
    imageUrl: 'https://luminia.cl/content/proyectos/andesorganics-proyectos-luminia.jpg?auto=format,compress',
    projectUrl: '#',
  },
  {
    id: 'packaging-design',
    category: 'Branding',
    date: '10 JULIO 25.',
    title: 'Diseño de packaging innovador para\nproductos de cosmética',
    imageUrl: 'https://luminia.cl/content/proyectos/avatar-proyectos-luminia.jpg?auto=format,compress',
    projectUrl: '#',
  },
  {
    id: 'ux-app-redesign',
    category: 'Web Design',
    date: '25 JULIO 25.',
    title: 'Rediseño UX/UI para aplicación móvil\nde fitness y bienestar',
    imageUrl: 'https://luminia.cl/content/proyectos/altocarmen-proyectos-luminia.jpg?auto=format,compress',
    projectUrl: '#',
  },
  
  
];

const taglineText = "       Desafiamos lo inesperado y lo transformamos en experiencias únicas, siempre con pasión y dedicación para materializar cada idea.";

const Projects: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState('All');

    const filteredProjects = useMemo(() => {
        if (activeFilter === 'All') {
            return allProjects;
        }
        return allProjects.filter(p => p.category === activeFilter);
    }, [activeFilter]);

    const categories = ['All', ...Array.from(new Set(allProjects.map(p => p.category)))];
    
    const getCategoryCount = (category: string) => {
        if (category === 'All') return allProjects.length;
        return allProjects.filter(p => p.category === category).length;
    };

    return (
        <div className="bg-white text-black projects-page">
            <SEO
                title="Proyectos & Insights"
                description="Explora nuestros proyectos y conoce cómo la creatividad y la estrategia impulsan nuestros resultados."
                keywords="proyectos, insights, portfolio, casos de éxito, diseño, creatividad, estrategia"
            />
            
            <VideoHero 
                videoUrl="https://luminia.cl/content/reel-works-services.mp4"
                title="Proyectos de Luminia"
            />
            
            <section className="py-20 md:py-32 bg-white px-6">
              <div className="w-[90%] max-w-7xl mx-auto">
                <AnimatedWords
                  as="p"
                  text={taglineText}
                  className="text-[27px] md:text-[34px] lg:text-[40px] leading-none text-gray-800 font-light"
                />
              </div>
            </section>

            <div className="project-filters-container">
                <div className="project-filters-horizontal no-scrollbar">
                    <ul>
                       {categories.map(cat => (
                           <li key={cat}>
                               <button 
                                 onClick={() => setActiveFilter(cat)}
                                 className={activeFilter === cat ? 'active' : ''}
                               >
                                   {cat} ({getCategoryCount(cat)})
                               </button>
                           </li>
                       ))}
                    </ul>
                </div>
            </div>
            
            <div className="px-8 pb-[200px]">
                <main className="projects-list">
                    {filteredProjects.map(project => (
                        <ProjectListItem key={project.id} project={project} />
                    ))}
                </main>
            </div>

            <Footer />
        </div>
    );
};

export default Projects;