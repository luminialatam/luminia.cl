import React from 'react';

const PacmanBanner: React.FC = () => {
  const dotCount = 11;
  const animationDuration = 10; // 10s total animation time

  return (
    <div className="pacman-scroll-banner">
      <div className="pacman-scroll-dots">
        {Array.from({ length: dotCount }).map((_, i) => {
          // Calculate when Pac-Man reaches the dot.
          // The dots are distributed by `space-around`, so the i-th dot (0-indexed)
          // is at roughly the (i + 0.5) / dotCount position along the width.
          // A small adjustment factor is added for visual timing.
          const delayFactor = (i + 0.65) / dotCount;
          const delay = delayFactor * animationDuration;
          
          return (
            <div
              key={i}
              className="pacman-scroll-dot"
              style={{ animationDelay: `${delay}s` }}
            />
          );
        })}
      </div>
      <div className="pacman-loader" aria-live="polite"></div>
    </div>
  );
};

export default PacmanBanner;