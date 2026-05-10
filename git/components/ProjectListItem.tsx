import React, { useState, useRef, useEffect } from 'react';

const ExpandIcon: React.FC = () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="black">
        <path d="M12 20L20 12" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 12H20V17" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 6H26V10" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 26H6V22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


interface Project {
  id: string;
  category: string;
  date: string;
  title: string;
  imageUrl: string;
  projectUrl: string;
}

const ProjectListItem: React.FC<{ project: Project }> = ({ project }) => {
    const imageWrapperRef = useRef<HTMLDivElement>(null);
    const [parallaxY, setParallaxY] = useState(0);

    useEffect(() => {
        const isDesktop = () => window.innerWidth >= 768;

        const handleScroll = () => {
            if (imageWrapperRef.current && isDesktop()) {
                const { top, height } = imageWrapperRef.current.getBoundingClientRect();
                const screenHeight = window.innerHeight;
                if (top < screenHeight && top + height > 0) {
                    const scrollPercent = (screenHeight - top) / (screenHeight + height);
                    const y = (scrollPercent - 0.5) * - (height * 0.4); 
                    setParallaxY(y);
                }
            } else {
                setParallaxY(0);
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleScroll, { passive: true });
        handleScroll();
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, []);

    const titleLines = project.title.split('\n');

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const path = e.currentTarget.getAttribute('href');
        if (path) {
            const navigateEvent = new CustomEvent('navigate', { detail: { path } });
            window.dispatchEvent(navigateEvent);
        }
    };

    return (
        <div className="project-item">
            <div className="project-item-top">
                <span>( {project.category} )</span>
                <span>{project.date}</span>
            </div>
            <a href={project.projectUrl} onClick={handleNavClick} className="project-item-center">
                <div ref={imageWrapperRef} className="project-item-image-wrapper">
                    <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="project-item-image"
                        style={{ transform: `scale(1.2) translateY(${parallaxY}px)` }}
                    />
                </div>
                <div className="project-item-cta">
                     <ExpandIcon />
                </div>
            </a>
            <a href={project.projectUrl} onClick={handleNavClick} className="project-item-bottom">
                <h3 className="project-item-title">
                    {titleLines.map((line, index) => (
                        <span key={index} className="project-item-title-line" style={{ transitionDelay: `${index * 60}ms` }}>
                            {line}
                        </span>
                    ))}
                </h3>
            </a>
        </div>
    );
};

export default ProjectListItem;