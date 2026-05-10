import React from 'react';
import AnimatedWords from './AnimatedWords';

const EvokeEmotionsSection: React.FC = () => {
    return (
        <section className="bg-white text-black py-20 md:py-32 relative overflow-hidden z-10 -mt-[5rem] pt-0">
            {/* Faded background number */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 text-black/5 text-[30rem] font-stroy select-none z-0" aria-hidden="true">
                2
            </div>
            
            {/* Video Section - Full Width */}
            <div className="w-full aspect-video bg-white">
                <video 
                  src="https://luminia.cl/content/reel-works-services.mp4" 
                  autoPlay 
                  loop 
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
            </div>
        </section>
    );
};

export default EvokeEmotionsSection;