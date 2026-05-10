import React from 'react';

const GetToKnowUs: React.FC = () => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (href) {
        const navigateEvent = new CustomEvent('navigate', { detail: { path: href } });
        window.dispatchEvent(navigateEvent);
    }
  };

  return (
    <section className="py-20 md:py-40 flex items-center justify-center">
      <a href="/nosotros" onClick={handleLinkClick} className="text-[54px] md:text-[86px] lg:text-[9.5rem] font-medium group relative text-black">
        <span className="relative z-10 block">Conócenos</span>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-black origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></div>
      </a>
    </section>
  );
};

export default GetToKnowUs;