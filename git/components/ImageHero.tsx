import React from 'react';
import ParallaxImage from './ParallaxImage';

interface ImageHeroProps {
  imageUrl: string;
  title: string;
}

const ImageHero: React.FC<ImageHeroProps> = ({ imageUrl, title }) => {
    return (
        <div className="h-screen w-full relative flex flex-col justify-center items-center text-white overflow-hidden">
            <div 
                className="absolute inset-0 w-full h-full z-0"
            >
                <ParallaxImage
                    src={imageUrl}
                    alt={title}
                    className="w-full h-full object-cover"
                    speed={0.15}
                />
                <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            </div>
            <div className="relative z-10 text-center px-6">
                {/* Title removed as per user request */}
            </div>
        </div>
    );
};

export default ImageHero;