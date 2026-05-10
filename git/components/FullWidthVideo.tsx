
import React from 'react';

const FullWidthVideo: React.FC = () => {
  return (
    <section className="py-10 md:py-20 px-6">
      <div className="max-w-7xl mx-auto overflow-hidden">
        <div className="w-full aspect-video bg-black">
          <video 
            src="https://luminia.cl/content/reel-works-services.mp4" 
            autoPlay 
            loop 
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default FullWidthVideo;