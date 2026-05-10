

import React from 'react';

// Card for each service section
const ServiceCard: React.FC<{
  index: number;
  title: string;
  description: string;
  tags: string[];
  images: string[];
  bgColor: string;
  textColor: string;
  tagBorderColor: string;
  tagTextColor: string;
}> = ({ index, title, description, tags, images, bgColor, textColor, tagBorderColor, tagTextColor }) => {

  const imageAspectRatio = 'aspect-[3/2]';

  const tagBaseClasses = 'text-xl rounded-full px-5 py-2';
  const tagStyles: React.CSSProperties = {
    backgroundColor: 'transparent',
    border: `2px dotted ${tagBorderColor}`,
    color: tagTextColor
  };

  return (
    <div 
      className="min-h-screen flex flex-col justify-center rounded-t-3xl shadow-[0_-4px_12px_rgba(0,0,0,0.05)] border-4 border-white" 
      style={{ 
        background: bgColor, 
        color: textColor,
      }}
    >
      <div className="w-full flex flex-col justify-between px-6 py-14">
        <div className="flex flex-col gap-6">
          <h2 className="flex flex-row items-center gap-4 mt-[4vh]">
            <div className="size-14 inline-flex items-center justify-center shrink-0 rounded-full border-2 border-dotted" style={{ borderColor: textColor }}>
                <span className="font-sans text-2xl font-light">{index + 1}.</span>
            </div>
            <span className="font-playfair text-4xl md:text-6xl -mb-1 font-light">{title}</span>
          </h2>
          <div className="w-full opacity-60 my-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="1px">
              <line x1="0" y1="0.5" x2="100%" y2="0.5" stroke="currentColor" strokeWidth="1" strokeDasharray="3, 3"></line>
            </svg>
          </div>
          <div className="flex flex-col gap-4 md:gap-6">
            <div className="flex flex-col gap-2 max-w-2xl mb-4">
              <h3 className="font-sans text-2xl font-light">{description}</h3>
            </div>
            <ul className="flex flex-wrap gap-4">
              {tags.map(tag => (
                <li 
                  key={tag}
                  className={tagBaseClasses}
                  style={tagStyles}
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="w-full overflow-hidden mt-6">
            <div className="flex gap-8 w-full px-12">
              {images.map((src, i) => (
                <div key={i} className={`${imageAspectRatio} overflow-hidden flex-1`}>
                  <img
                    alt={`${title} example ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                    src={src}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
        </div>
      </div>
    </div>
  );
};

const serviceData = [
  // div 1
  { id: 1, title: 'branding', description: 'Identidades distintivas diseñadas para crecer.', tags: ['Naming', 'Estrategia y Posicionamiento', 'Identidad Visual', 'Diseño de Packaging', 'Voz y Tono', 'Mensajería de Marca', 'Guías y Plantillas', 'IA y Herramientas'], images: ['https://luminia.cl/content/brand2.jpg', 'https://luminia.cl/content/brand4.jpg' ,'https://luminia.cl/content/brand6.jpg'], bgColor: '#c0eeb7', textColor: '#111827', accentColor: '#111827', tagBorderColor: '#6b7280', tagTextColor: '#111827' },
  // div 2
  { id: 3, title: 'contenido', description: 'Creatividad que conecta e impulsa.', tags: ['Diseño de Anuncios', 'Landing Pages', 'Diseño Gráfico', 'Copywriting', 'Ilustración', 'Producción Creativa', 'Motion y Animación', 'Dirección de Arte'], images: ['https://picsum.photos/seed/innovative4/800/600', 'https://picsum.photos/seed/innovative5/800/600', 'https://picsum.photos/seed/innovative6/800/600'], bgColor: '#ffffff', textColor: '#111827', accentColor: '#111827', tagBorderColor: '#6b7280', tagTextColor: '#111827' },
  // div 3
  { id: 2, title: 'web', description: 'Experiencias digitales líderes que convierten.', tags: ['Diseño y UX', 'Diseño y Desarrollo Shopify', 'E-commerce Headless', 'Landing Pages', 'CMS y No-Code', 'Estrategia Técnica', 'SEO'], images: ['https://picsum.photos/seed/marketing1/800/600', 'https://picsum.photos/seed/marketing2/800/600', 'https://picsum.photos/seed/marketing3/800/600'], bgColor: 'linear-gradient(45deg, #f1c40f, #2ecc71, #3498db)', textColor: '#ffffff', accentColor: '#ffffff', tagBorderColor: 'rgba(255, 255, 255, 0.5)', tagTextColor: '#ffffff' },
  // div 4
  { id: 4, title: 'crecimiento', description: 'Estrategias y servicios para acelerar el crecimiento.', tags: ['Roadmaps y Consultoría', 'Publicidad Pagada', 'Marketing Digital', 'Email Marketing', 'Influencer y UGC', 'Campañas Digitales', 'Investigación de Mercado'], images: ['https://picsum.photos/seed/growth7/800/600', 'https://picsum.photos/seed/growth8/800/600', 'https://picsum.photos/seed/growth9/800/600'], bgColor: '#ffffff', textColor: '#111827', accentColor: '#111827', tagBorderColor: '#6b7280', tagTextColor: '#111827' },
];

const StickyServices: React.FC = () => {
    return (
        <section>
           {serviceData.map((service, i) => {
               // The accentColor prop is not used in the card, so we can omit it.
               const { accentColor, ...cardProps } = service;
               return <ServiceCard key={service.id} index={i} {...cardProps} />;
           })}
        </section>
    );
};

export default StickyServices;