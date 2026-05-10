import React from 'react';

interface VideoHeroProps {
  videoUrl: string;
  title: string;
}

const VideoHero: React.FC<VideoHeroProps> = ({ videoUrl, title }) => {
    return (
        <div className="h-screen w-full relative flex flex-col justify-center items-center text-white overflow-hidden">
            <div className="absolute inset-0 w-full h-full z-0">
                <video 
                    src={videoUrl}
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    title={title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-30"></div>
            </div>
            <div className="relative z-10 text-center px-6">
                 {/* Title removed as per user request */}
            </div>
        </div>
    );
};

export default VideoHero;