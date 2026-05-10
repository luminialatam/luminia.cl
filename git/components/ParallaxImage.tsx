import React, { useState, useEffect, useRef } from 'react';

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  speed?: number;
  width?: number | string;
  height?: number | string;
  sizes?: string;
  srcSet?: string;
}

const ParallaxImage: React.FC<ParallaxImageProps> = ({ src, alt, className, speed = 0.1, ...props }) => {
  const [offsetY, setOffsetY] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isDesktop = () => window.innerWidth >= 768;

    const handleScroll = () => {
      if (ref.current && isDesktop()) {
        const { top, height } = ref.current.getBoundingClientRect();
        const screenHeight = window.innerHeight;

        // Only apply effect when component is in viewport
        if (top < screenHeight && top + height > 0) {
          // The image is translated up as the element scrolls into view.
          // This makes it look like it's revealing from the top and moving slower.
          // At top=0, offsetY is 0. No more empty space for hero images.
          setOffsetY(top * -speed);
        }
      } else {
        setOffsetY(0);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll(); // Initial position

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [speed]);

  return (
    <div ref={ref} className="overflow-hidden h-full">
      <img
        src={src}
        alt={alt}
        className={`${className} transition-transform duration-500 ease-out`}
        style={{ transform: `scale(1.15) translateY(${offsetY}px)` }}
        {...props}
      />
    </div>
  );
};

export default ParallaxImage;