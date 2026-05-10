import React, { useState, useRef, useEffect } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface WorkItemProps {
  title: string;
  imageUrl: string;
  imageUrls?: readonly string[];
  logoUrl: string;
  videoUrl: string;
  index: number;
  logoSize: 'large' | 'small';
  hasOverlay: boolean;
  featured?: boolean;
  side?: 'left' | 'right';
  isPairHovered?: boolean;
  onHoverStart?: (title: string) => void;
  onHoverEnd?: () => void;
}

const SpeakerPlusIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
        <line x1="17" y1="12" x2="23" y2="12"></line>
        <line x1="20" y1="9" x2="20" y2="15"></line>
    </svg>
);

const SpeakerCrossIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white w-8 h-8">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
        <line x1="23" y1="9" x2="17" y2="15"></line>
        <line x1="17" y1="9" x2="23" y2="15"></line>
    </svg>
);

const SpeakerMutedIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
        <line x1="23" y1="9" x2="17" y2="15"></line>
        <line x1="17" y1="9" x2="23" y2="15"></line>
    </svg>
);


const WorkItem: React.FC<WorkItemProps> = ({ 
  title, 
  imageUrl, 
  imageUrls, 
  logoUrl, 
  videoUrl, 
  index,
  logoSize,
  hasOverlay,
  featured = false,
  side = 'left',
  isPairHovered,
  onHoverStart,
  onHoverEnd 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isCursorRendered, setIsCursorRendered] = useState(false);

  const containerRef = useRef<HTMLDivElement | HTMLAnchorElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });

  const [setNode, entry] = useIntersectionObserver<HTMLAnchorElement | HTMLDivElement>({
    threshold: 0.25,
    freezeOnceVisible: true,
  });

  const isVisible = !!entry?.isIntersecting;

  const combinedRef = (node: HTMLAnchorElement | HTMLDivElement | null) => {
    setNode(node);
    (containerRef as React.MutableRefObject<HTMLAnchorElement | HTMLDivElement | null>).current = node;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    setCursorPosition({ x: e.clientX, y: e.clientY });
    if (!featured && containerRef.current && popupRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      mousePos.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
      popupRef.current.style.transform = `translate(${mousePos.current.x}px, ${mousePos.current.y}px)`;
    }
  };
  
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (href) {
        const navigateEvent = new CustomEvent('navigate', { detail: { path: href } });
        window.dispatchEvent(navigateEvent);
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (featured) {
        setIsCursorRendered(true);
    } else {
      onHoverStart?.(title);
      setIsPopupVisible(true);
      setTimeout(() => setIsRevealed(true), 10);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (featured) {
        setTimeout(() => setIsCursorRendered(false), 400); // Allow time for exit animation
    } else {
      onHoverEnd?.();
      setIsRevealed(false);
      setTimeout(() => {
        setIsPopupVisible(false);
        setIsMuted(true);
      }, 600); // Match longest animation duration
    }
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsMuted(prev => !prev);
  };
  
  const handlePopupClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsMuted(prev => !prev);
  }

  useEffect(() => {
    if (videoRef.current) {
        videoRef.current.muted = isMuted;
    }
  }, [isMuted, isPopupVisible]);

  const containerSizeClass = featured ? 'aspect-video' : 'aspect-[4/5]';
  const logoSizeClass = logoSize === 'large' ? 'h-12' : 'h-6';
  const roundingClass = featured ? '' : 'rounded-2xl';
  const imageScale = isHovered ? 1.05 : 1;

  const imageContainerClasses = `relative w-full ${containerSizeClass} bg-gray-900 overflow-hidden ${roundingClass} transition-all duration-500 ease-elegant`;

  const content = (
    <>
      <div
        className={imageContainerClasses}
        style={{
          clipPath: isVisible ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
          transitionDelay: `${index * 150}ms`,
          transitionDuration: '1500ms',
        }}
      >
        {featured ? (
          <video 
            ref={videoRef} 
            src={videoUrl} 
            autoPlay 
            loop 
            playsInline 
            className="w-full h-full object-cover transition-transform duration-1000 ease-out" 
            style={{ transform: `scale(${imageScale})` }} 
          />
        ) : (
          <img src={imageUrl} alt={title} className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105" />
        )}
        <div 
            className={`absolute inset-0 bg-black transition-opacity duration-500 ease-elegant ${!featured && isPairHovered && !isHovered ? 'opacity-40' : 'opacity-0'}`}
        ></div>
        {hasOverlay && <div className="absolute inset-0 bg-black bg-opacity-10"></div>}
        <div className="absolute bottom-4 right-4">
          <img src={logoUrl} alt={`${title} logo`} className={`${logoSizeClass} filter invert`} />
        </div>
      </div>
      
      {isCursorRendered && featured && (
        <div 
          className="fixed w-24 h-24 bg-black rounded-full flex items-center justify-center text-white pointer-events-none z-30"
          style={{ 
              left: cursorPosition.x, 
              top: cursorPosition.y,
              transform: `translate(-50%, -50%) scale(${isHovered ? 1 : 0})`,
              transition: 'transform 0.4s cubic-bezier(0.76, 0, 0.24, 1)'
          }}
        >
           {isMuted ? <SpeakerPlusIcon /> : <SpeakerCrossIcon />}
        </div>
      )}

      {isPopupVisible && !featured && (
        <div 
          ref={popupRef}
          className="absolute top-0 left-0 w-full h-full pointer-events-auto z-30"
          onClick={handlePopupClick}
        >
          <div
            className={`absolute top-0 left-0 -translate-y-1/2 pointer-events-none ${side === 'right' ? '-translate-x-full' : ''}`}
          >
            <div className={`relative flex items-center gap-4 ${side === 'right' ? 'flex-row-reverse' : ''}`}>
              <div
                  className="w-24 h-24 bg-black rounded-full flex-shrink-0 flex items-center justify-center text-white transition-all duration-[600ms] ease-elegant"
                  style={{ 
                      opacity: isRevealed ? 1 : 0,
                      transform: isRevealed ? 'translateX(0)' : (side === 'left' ? 'translateX(-20px)' : 'translateX(20px)'),
                      transitionDelay: '100ms'
                  }}
                >
                  {isMuted ? <SpeakerPlusIcon /> : <SpeakerCrossIcon />}
              </div>
              <div
                className="transition-all duration-[600ms] ease-elegant"
                style={{
                  opacity: isRevealed ? 1 : 0,
                  transform: isRevealed ? 'translateY(0)' : 'translateY(20px)',
                }}
              >
                <div
                  className="w-[640px] h-[400px] bg-white rounded-2xl overflow-hidden shadow-2xl relative"
                  style={{ border: '2rem solid white' }}
                >
                  <video ref={videoRef} src={videoUrl} autoPlay loop playsInline className="w-full h-full object-cover rounded-2xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );

  if (featured) {
    return (
        <div
          className="block relative group"
          onClick={handleToggleMute}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseMove={handleMouseMove}
          ref={combinedRef as React.Ref<HTMLDivElement>}
          style={{ cursor: isHovered ? 'none' : 'auto' }}
        >
          {content}
        </div>
    );
  }

  return (
    <a 
      href="/proyectos" 
      onClick={handleNavClick}
      className="block relative group"
      onMouseEnter={handleMouseEnter} 
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      ref={combinedRef as React.Ref<HTMLAnchorElement>}
      style={{ cursor: isHovered ? 'none' : 'auto' }}
    >
      {content}
    </a>
  );
};

export default WorkItem;