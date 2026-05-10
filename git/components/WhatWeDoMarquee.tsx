import React from 'react';

const MarqueeContent = () => (
    <div className="items-center gap-10 inline-flex uppercase font-bold font-stroy !tracking-normal text-[120px]">
        <h2>QUE HACEMOS</h2>
        <div className="bg-black w-10 h-10 aspect-square shrink-0"></div>
    </div>
);

const WhatWeDoMarquee: React.FC = () => {
  return (
    <section className="bg-white text-black">
      {/* Set explicit height to prevent layout shifts and added will-change for performance */}
      <div className="relative flex items-center overflow-x-hidden max-w-full whitespace-nowrap h-[120px]">
        <div className="animate-marquee flex-shrink-0 will-change-transform" style={{ paddingRight: '3rem' }}>
          <MarqueeContent />
        </div>
        <div className="absolute top-0 flex items-center h-full animate-marquee2 flex-shrink-0 will-change-transform" style={{ paddingRight: '3rem' }} aria-hidden="true">
          <MarqueeContent />
        </div>
      </div>
    </section>
  );
};

export default WhatWeDoMarquee;