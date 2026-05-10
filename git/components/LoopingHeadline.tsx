import React, { useState, useEffect } from 'react';

const words = [
    { text: 'Everything', color: '#fce42d' },
    { text: 'Impact', color: '#52d33a' },
    { text: 'Growth', color: '#d137e5' },
    { text: 'Relevance', color: '#1fc2ed' },
    { text: 'Growth', color: '#d137e5' },
    { text: 'Relevance', color: '#1fc2ed' },
];

const LoopingHeadline: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurrentIndex(prevIndex => (prevIndex + 1) % words.length);
        }, 2000); // Change word every 2 seconds

        return () => clearInterval(intervalId);
    }, []);

    // Each word takes up 1 unit of height (e.g., 1em)
    // We translate by currentIndex * height-of-one-item
    const itemHeight = 100 / words.length; // Percentage height of one item relative to the container

    return (
        <div className="hero_layout">
            <div className="hero-wrap_top">
                <h1 className="home-hero_title">Creativity</h1>
                <h1 className="home-hero_title">Elevates</h1>
            </div>
            <div className="looping-words">
                <div className="looping-words__containers">
                    <div className="looping-words__hidden" style={{ transform: `translateY(-${currentIndex * itemHeight}%)` }}>
                        {words.map((word, index) => (
                            <p key={index} className="looping-words__p" style={{ color: word.color }}>
                                {word.text}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoopingHeadline;