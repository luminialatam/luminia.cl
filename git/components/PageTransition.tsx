import React from 'react';

interface PageTransitionProps {
  stage: 'idle' | 'in' | 'covered' | 'out';
}

const PageTransition: React.FC<PageTransitionProps> = ({ stage }) => {
  let combinedClasses = 'fixed inset-0 bg-white z-[99] transform-gpu';
  
  // Set transition property only when animating
  if (stage === 'in' || stage === 'out') {
    combinedClasses += ' transition-transform duration-500 ease-elegant';
  }

  // Set transform origin and scale based on stage
  switch (stage) {
    case 'idle':
      combinedClasses += ' origin-bottom scale-y-0';
      break;
    case 'in':
      combinedClasses += ' origin-bottom scale-y-100';
      break;
    case 'covered':
      // No transition class here, so origin flips instantly
      combinedClasses += ' origin-top scale-y-100';
      break;
    case 'out':
      combinedClasses += ' origin-top scale-y-0';
      break;
  }

  const isPointerActive = stage !== 'idle';

  return (
    <div
      className={combinedClasses}
      style={{
        pointerEvents: isPointerActive ? 'auto' : 'none',
      }}
    />
  );
};

export default PageTransition;
