import React, { useState, useEffect } from 'react';

interface Phrase {
    text: string;
    fontClass: string;
}

interface AnimatedPhrasesProps {
    phrases: Phrase[];
    className?: string; // Allow custom class for the container
    textColorClass?: string;
    duration?: number; // in milliseconds
    uppercase?: boolean;
}

const AnimatedPhrases: React.FC<AnimatedPhrasesProps> = ({ phrases, className, textColorClass = 'text-gray-900', duration = 600, uppercase = false }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitionDisabled, setIsTransitionDisabled] = useState(false);

    useEffect(() => {
        if (phrases.length <= 1) return;

        const intervalId = setInterval(() => {
            setCurrentIndex(prevIndex => prevIndex + 1);
        }, 3000); // Change phrase every 3 seconds

        return () => clearInterval(intervalId);
    }, [phrases.length]);

    const handleTransitionEnd = () => {
        // When the animation to the cloned (last) element finishes
        if (currentIndex === phrases.length) {
            setIsTransitionDisabled(true); // Disable transitions for the instant jump
            setCurrentIndex(0); // Jump back to the first element
        }
    };

    useEffect(() => {
        // This effect runs after a render where isTransitionDisabled might have been set to true.
        if (isTransitionDisabled) {
            // We need to re-enable transitions for the next animation cycle.
            // requestAnimationFrame ensures the browser has time to process the 'transition: none'
            // style before we switch it back.
            requestAnimationFrame(() => {
                setIsTransitionDisabled(false);
            });
        }
    }, [isTransitionDisabled]);

    if (phrases.length === 0) {
        return null;
    }

    // Clone the first item and append it to the end to create a seamless loop
    const phrasesWithClone = [...phrases, phrases[0]];
    const totalItems = phrasesWithClone.length;
    const itemHeightPercent = 100 / totalItems;
    const translateYValue = currentIndex * itemHeightPercent;

    return (
        <div className={`animated-phrases-container ${className || ''}`}>
            <div className="animated-phrases__mask">
                <div 
                    className="animated-phrases__slider" 
                    onTransitionEnd={handleTransitionEnd}
                    style={{ 
                        transform: `translateY(-${translateYValue}%)`,
                        transition: isTransitionDisabled ? 'none' : `transform ${duration}ms cubic-bezier(0.76, 0, 0.24, 1)`,
                    }}
                >
                    {phrasesWithClone.map((phrase, index) => (
                        <p key={index} className={`animated-phrases__p ${phrase.fontClass} ${textColorClass} ${uppercase ? 'uppercase' : ''}`}>
                            {phrase.text}
                        </p>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AnimatedPhrases;