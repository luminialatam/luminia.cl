import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface ScrollAnimatorProps {
    children: React.ReactNode;
    className?: string;
    duration?: string;
    delay?: number;
}

const ScrollAnimator: React.FC<ScrollAnimatorProps> = ({ children, className, duration = 'duration-700', delay = 0 }) => {
    const [ref, entry] = useIntersectionObserver<HTMLDivElement>({
        threshold: 0.1,
        freezeOnceVisible: true,
    });

    const isVisible = entry?.isIntersecting;

    const classes = [
        className,
        'transition-all',
        'ease-elegant',
        duration,
        isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-sm'
    ].filter(Boolean).join(' ');

    return (
        <div
            ref={ref}
            className={classes}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};

export default ScrollAnimator;