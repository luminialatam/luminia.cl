import React, { useRef, useEffect } from 'react';
import AnimatedWords from './AnimatedWords';

// Define a type for our carousel item data
interface CarouselItem {
  title: string;
  imageUrl: string;
  videoUrl?: string; // Optional video URL
  widthClass: string;
  aspectRatioClass: string;
}

// Updated data with varied sizes and aspect ratios, matching the dynamic feel of the reference design.
const secondAwardsData: CarouselItem[] = [
  {
    title: 'Avatars RRSS',
    imageUrl: 'https://luminia.cl/content/proyectos/avatar-proyectos-luminia.jpg?auto=format%2Ccompress',
    widthClass: 'w-[72vw] md:w-[30vw]',
    aspectRatioClass: 'aspect-[4/5]',
  },
  {
    title: 'ROSSIGNOL Deportes - Adrenalina',
    imageUrl: 'https://luminia.cl/content/proyectos/rossignol-proyectos-luminia.jpg?auto=format%2Ccompress',
    widthClass: 'w-[80vw] md:w-[40vw]',
    aspectRatioClass: 'aspect-[3/2]',
  },
  {
    title: 'Maui and Sons',
    imageUrl: 'https://images.prismic.io/rejouice-2024/9c9f283c-6231-4835-a447-e17f3001379f_v-10.webp?auto=format%2Ccompress',
    videoUrl: 'https://luminia.cl/content/maui-and-sons.mp4',
    widthClass: 'w-[52vw] md:w-[26vw]',
    aspectRatioClass: 'aspect-[9/16]',
  },
  {
    title: 'Adidas Sample',
    imageUrl: 'https://images.prismic.io/rejouice-2024/9c9f283c-6231-4835-a447-e17f3001379f_v-10.webp?auto=format%2Ccompress',
    videoUrl: 'https://luminia.cl/content/adidas-comercial480-luminia.cl.mp4',
    widthClass: 'w-[120vw] md:w-[48vw]',
    aspectRatioClass: 'aspect-[16/9]',
  },
  {
    title: 'Proyectos Especiales',
    imageUrl: 'https://luminia.cl/content/selva-pura/selva-pura-bolso-tela.jpg?auto=format,compress',
    widthClass: 'w-[72vw] md:w-[30vw]',
    aspectRatioClass: 'aspect-[4/5]',
  },
  {
    title: 'Campañas de Moda',
    imageUrl: 'https://luminia.cl/content/proyectos/salto-libre-redbull-luminia.cl.png?auto=format%2Ccompress',
    widthClass: 'w-[84vw] md:w-[30vw]',
    aspectRatioClass: 'aspect-[3/2]',
  },
  {
    title: 'Branding de Alimentos',
    imageUrl: 'https://luminia.cl/content/proyectos/altocarmen-proyectos-luminia.jpg?auto=format%2Ccompress',
    widthClass: 'w-[61.2vw] md:w-[35.7vw]',
    aspectRatioClass: 'aspect-square',
  },
];

// Updated AwardCard to handle either an image or a video
const AwardCard: React.FC<{ item: CarouselItem }> = ({ item }) => {
  return (
    <div className={`group ${item.widthClass} flex-shrink-0`}>
      <div className={`relative ${item.aspectRatioClass} overflow-hidden bg-gray-200 rounded-xl`}>
        {item.videoUrl ? (
          <video
            src={item.videoUrl}
            autoPlay
            loop
            muted
            playsInline
            poster={item.imageUrl}
            className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
          />
        ) : (
          <img
            src={item.imageUrl}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
          />
        )}
      </div>
      <div className="mt-4">
        <h3 className="font-normal text-lg text-black">{item.title}</h3>
      </div>
    </div>
  );
};


const SecondAwardsSection: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const carouselRef = useRef<HTMLDivElement>(null);
    
    // Use a ref to store animation values to avoid re-renders inside the animation loop
    const animationData = useRef({
        targetX: 0,
        currentX: 0,
        ease: 0.05 // Adjusted for smoother, slower easing
    });

    // This effect calculates the TARGET position on scroll
    useEffect(() => {
        const handleScroll = () => {
            if (!sectionRef.current || !carouselRef.current) return;

            const sectionRect = sectionRef.current.getBoundingClientRect();
            const carouselWidth = carouselRef.current.scrollWidth;
            const windowWidth = window.innerWidth;
            const windowHeight = window.innerHeight;

            const scrollableDist = sectionRect.height - windowHeight;
            if (scrollableDist <= 0) return;

            // Only calculate when the section is sticky
            if (sectionRect.top <= 0 && sectionRect.bottom >= windowHeight) {
                const scrollProgress = Math.min(1, Math.max(0, -sectionRect.top / scrollableDist));
                
                const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
                const easedProgress = easeInOutCubic(scrollProgress);

                const maxTranslateX = carouselWidth - windowWidth;
                animationData.current.targetX = -easedProgress * maxTranslateX;
            } else if (sectionRect.top > 0) {
                // Reset if scrolled above the section
                animationData.current.targetX = 0;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initial check
        
        const handleResize = () => handleScroll();
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    // This effect runs the animation loop for smooth interpolation
    useEffect(() => {
        let animationFrameId: number;

        const animate = () => {
            const { currentX, targetX, ease } = animationData.current;
            const diff = targetX - currentX;
            
            // Only update if there's a significant difference to animate
            if (Math.abs(diff) > 0.1) {
                const newX = currentX + diff * ease;
                animationData.current.currentX = newX;
                if (carouselRef.current) {
                    carouselRef.current.style.transform = `translate3d(${newX}px, 0, 0)`;
                }
            } else if (currentX !== targetX) {
                 // Snap to final position when close enough
                animationData.current.currentX = targetX;
                if (carouselRef.current) {
                    carouselRef.current.style.transform = `translate3d(${targetX}px, 0, 0)`;
                }
            }

            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        return () => cancelAnimationFrame(animationFrameId);
    }, []); // Run only once on mount

    return (
        <section className="bg-white pt-20 md:pt-32 relative z-30">
            <div
                ref={sectionRef}
                className="relative"
                style={{ height: '450vh' }} // Increased height for a more gradual scroll effect
            >
                <div
                    className="sticky top-0 w-full h-screen overflow-hidden flex items-center"
                >
                    <div
                        ref={carouselRef}
                        className="flex w-max items-start gap-4 pl-[10vw] pr-[10rem]"
                        style={{ willChange: 'transform' }} // Performance hint for the browser
                    >
                       {secondAwardsData.map((item, index) => (
                           <AwardCard key={index} item={item} />
                       ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SecondAwardsSection;