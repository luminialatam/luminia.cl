import React from 'react';

const AnimatedArrowLink: React.FC<{ href: string; children: React.ReactNode; className?: string }> = ({ href, children, className }) => {
    
    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const path = e.currentTarget.getAttribute('href');
        if (path) {
            const navigateEvent = new CustomEvent('navigate', { detail: { path } });
            window.dispatchEvent(navigateEvent);
        }
    };

    return (
        <a href={href} onClick={handleNavClick} className={`animated-arrow-link ${className}`}>
            <div className="animated-arrow-icon">
                <svg className="arrow-border" viewBox="0 0 80 80">
                    <circle cx="40" cy="40" r="39" />
                </svg>
                <svg className="arrow-main" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.5 19.5L19.5 4.5" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M4.5 4.5H19.5V19.5" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
                 <svg className="arrow-secondary" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.5 19.5L19.5 4.5" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M4.5 4.5H19.5V19.5" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
            </div>
            <span>{children}</span>
        </a>
    );
};

export default AnimatedArrowLink;
