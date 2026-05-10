import React, { useState, useRef, useEffect } from 'react';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  tags: string[];
  imageUrl: string;
  projectUrl: string;
  pillColor: string;
  videoUrl: string;
}

interface ProjectCardStickyProps {
  projects: Project[];
}

const ProjectItem: React.FC<{ project: Project }> = ({ project }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const containerRef = useRef<HTMLAnchorElement>(null);
    const [parallaxY, setParallaxY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            if (containerRef.current) {
                const { top, height } = containerRef.current.getBoundingClientRect();
                const screenHeight = window.innerHeight;

                // Only calculate if the element is in the viewport
                if (top < screenHeight && top + height > 0) {
                    const elementMid = top + height / 2;
                    const screenMid = screenHeight / 2;
                    // The '0.2' is the parallax speed factor. A larger number means a more pronounced effect.
                    const offset = (elementMid - screenMid) * 0.2;
                    setParallaxY(-offset); // Negative to move against the scroll direction
                }
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initial calculation on mount

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);


    const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            setMousePosition({
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            });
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

    return (
        <div className="project-section mb-24 md:mb-32 grid">
            {/* Image container now defines the grid cell's height and scrolls in the background. */}
            <div className="image-container relative [grid-area:1/1]">
                <a
                    href={project.projectUrl}
                    onClick={handleNavClick}
                    className="block group overflow-hidden shadow-2xl shadow-black/30"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    onMouseMove={handleMouseMove}
                    ref={containerRef}
                >
                    <img
                        src={project.imageUrl}
                        alt={`Screenshot of ${project.title}`}
                        loading="lazy"
                        className="w-full h-auto object-cover transition-transform duration-1000 ease-out"
                        style={{ transform: `scale(${isHovered ? 1.05 : 1}) translateY(${parallaxY}px)` }}
                    />
                </a>
                {isHovered && (
                    <div
                        className="absolute top-0 left-0 w-64 h-40 pointer-events-none z-20 overflow-hidden rounded-lg shadow-2xl transition-opacity duration-300"
                        style={{
                            transform: `translate(${mousePosition.x - 128}px, ${mousePosition.y - 80}px)`,
                            opacity: isHovered ? 1 : 0,
                        }}
                    >
                        <video
                            src={project.videoUrl}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}
            </div>

            {/* Text content sits in the same grid cell, but is sticky and has a higher z-index. */}
            <div className="sticky top-24 z-10 [grid-area:1/1] self-start h-min">
                <div className="bg-white/60 backdrop-blur-lg p-3 rounded-xl">
                    <div className="flex justify-between items-start gap-4">
                        {/* Left side: Title and Subtitle */}
                        <div className="flex-grow">
                            <h2 className="text-xl md:text-2xl font-light text-black">{project.title}</h2>
                            <p className="text-xs md:text-sm text-gray-600 mt-1">{project.subtitle}</p>
                        </div>
                        
                        {/* Right side: Tags */}
                        <div className="flex flex-wrap gap-1.5 justify-end max-w-[60%] shrink-0">
                            {project.tags.map((tag, tagIndex) => (
                                <span key={tagIndex} className="px-2.5 py-1 rounded-full text-[11px] md:text-xs font-normal bg-black/10 text-black">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ProjectCardSticky: React.FC<ProjectCardStickyProps> = ({ projects }) => {
    return (
        <>
            {projects.map((project) => (
                <ProjectItem key={project.id} project={project} />
            ))}
        </>
    );
};

export default ProjectCardSticky;