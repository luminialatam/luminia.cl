import React, { useRef, useEffect, useState } from 'react';

const ScrollMaskVideo: React.FC = () => {
    const videoContainerRef = useRef<HTMLDivElement>(null);
    const [clipPathValue, setClipPathValue] = useState('inset(100% 0% 0% 0%)');

    useEffect(() => {
        const handleScroll = () => {
            if (videoContainerRef.current) {
                const { top, height } = videoContainerRef.current.getBoundingClientRect();
                const screenHeight = window.innerHeight;

                const startReveal = screenHeight;
                const endReveal = screenHeight / 2;

                const progress = Math.max(0, Math.min(1, (startReveal - top) / (startReveal - endReveal)));

                const insetPercentage = 100 - (progress * 100);

                setClipPathValue(`inset(${insetPercentage}% 0% 0% 0%)`);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initial check

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <section className="py-10 md:py-20 px-6 bg-white">
            <div 
                ref={videoContainerRef} 
                className="max-w-7xl mx-auto overflow-hidden" 
                style={{ 
                    clipPath: clipPathValue, 
                    transition: 'clip-path 0.2s linear'
                }}
            >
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

export default ScrollMaskVideo;