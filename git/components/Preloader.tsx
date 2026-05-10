import React from 'react';

interface PreloaderProps {
  isLoading: boolean;
}

const Preloader: React.FC<PreloaderProps> = ({ isLoading }) => {
  const rayCount = 8;
  const rays = Array.from({ length: rayCount });

  return (
    <div 
      className={`fixed inset-0 bg-black z-[9999] flex flex-col items-center justify-center transition-all duration-700 ease-elegant ${!isLoading ? 'opacity-0 scale-110 pointer-events-none' : 'opacity-100 scale-100'}`}
      aria-hidden={!isLoading}
    >
      <div className="sun-container-v2 mb-8">
        {rays.map((_, i) => (
          <div
            key={i}
            className="sun-ray-v2"
            style={{
              // @ts-ignore
              '--angle': `${(360 / rayCount) * i}deg`,
              animationDelay: `${i * 0.05}s`,
            }}
          ></div>
        ))}
      </div>
      <h1 className={`text-white text-7xl font-medium preloader-text-v2`}>
        luminia
      </h1>
    </div>
  );
};

export default Preloader;