import React, { useState, useRef, useEffect } from 'react';
import AnimatedPhrases from './AnimatedPhrases';

interface Phrase {
    text: string;
    fontClass: string;
}

interface HeroProps {
  onLoaded: () => void;
  phrases: Phrase[];
}

const Hero: React.FC<HeroProps> = ({ onLoaded, phrases }) => {
    const [isRevealed, setIsRevealed] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
      const video = videoRef.current;
      if (video) {
        const handleVideoLoad = () => {
          onLoaded(); // Signal to App.tsx that the preloader can be removed
          // Trigger the reveal animation after a short delay to ensure preloader is gone
          setTimeout(() => setIsRevealed(true), 200);
        };

        // Check if video is already loaded (e.g., from cache)
        if (video.readyState >= 4) { // HAVE_ENOUGH_DATA
          handleVideoLoad();
        } else {
          video.addEventListener('canplaythrough', handleVideoLoad, { once: true });
        }
        
        return () => {
          if (video) {
            video.removeEventListener('canplaythrough', handleVideoLoad);
          }
        };
      }
    }, [onLoaded]);

    return (
        <>
            <div id="inicio" className="h-screen w-full relative text-white overflow-hidden">
                 {/* Masked container for the reveal animation */}
                <div 
                    className="absolute inset-0 w-full h-full transition-[clip-path] duration-[1500ms] ease-elegant"
                    style={{ clipPath: isRevealed ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' }}
                >
                    {/* Background Video */}
                    <video 
                        ref={videoRef}
                        src="https://luminia.cl/content/luminia.cl-reel-hero.mp4"
                        autoPlay 
                        loop 
                        muted 
                        playsInline
                        className="w-full h-full object-cover"
                    />
                    {/* Overlay removed */}
                </div>
            </div>

            {/* Hero Content container - moved below the video container */}
            <div className={`relative z-10 text-center bg-black px-6 py-24 transition-opacity duration-1000 delay-500 ${isRevealed ? 'opacity-100' : 'opacity-0'}`}>
                <AnimatedPhrases phrases={phrases} textColorClass="text-white" duration={1200} uppercase />
            </div>
        </>
    );
};

export default Hero;