import React from 'react';

const BookingMarquee: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const navigateEvent = new CustomEvent('navigate', { detail: { path: '/contacto' } });
    window.dispatchEvent(navigateEvent);
  };

  const MarqueeText: React.FC = () => (
    <span 
        className="text-[150px] md:text-[140px] leading-[1.1] md:leading-[200px] tracking-[-0.05em] font-stroy group-hover:text-yellow-300 transition-colors duration-500 ease-in-out whitespace-nowrap pr-8"
        style={{ color: 'rgb(255, 255, 255)' }}
    >
        Qué hacemos? BRANDING + WEB + CONTENIDOS + CRECIMIENTO
    </span>
  );

  return (
    <a 
      href="/contacto" 
      onClick={handleNavClick} 
      className="block relative overflow-hidden h-[140px] md:h-[130px] bg-black cursor-pointer group"
      aria-label="Qué hacemos? BRANDING + WEB + CONTENIDOS + CRECIMIENTO"
    >
      <div className="absolute inset-0 flex items-center">
        <div className="flex">
          <div className="animate-marquee-slow flex-shrink-0 flex">
            <MarqueeText />
            <MarqueeText />
          </div>
          <div className="animate-marquee-slow flex-shrink-0 flex" aria-hidden="true">
            <MarqueeText />
            <MarqueeText />
          </div>
        </div>
      </div>
    </a>
  );
};

export default BookingMarquee;