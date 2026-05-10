import React, { useState, useEffect, useRef } from 'react';

interface AnimatedWordsProps {
  text: string;
  as?: React.ElementType;
  className?: string;
  stagger?: number;
  style?: React.CSSProperties;
}

const AnimatedWords: React.FC<AnimatedWordsProps> = ({ text, as: Component = 'div', className, stagger = 20, style }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.15,
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  // A simple and safe way to handle potential HTML in text
  const createMarkup = (htmlString: string) => {
    // This is a basic sanitizer, consider a more robust library like DOMPurify for production
    const sanitizedHtml = htmlString.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
    return { __html: sanitizedHtml };
  };

  const lines = text.split('<br />');
  
  // FIX: Cast the dynamic component to 'any' to resolve TypeScript errors related to passing props
  // like 'ref', 'children', 'className', and 'style' to a polymorphic component.
  const AnyComponent = Component as any;

  return (
    <AnyComponent ref={ref} className={className} style={style}>
      {lines.map((line, lineIndex) => (
        <React.Fragment key={lineIndex}>
          {line.split(' ').map((word, wordIndex) => {
            const overallIndex = lines.slice(0, lineIndex).reduce((acc, l) => acc + l.split(' ').length, 0) + wordIndex;
            return (
              <React.Fragment key={wordIndex}>
                <span className="inline-block overflow-hidden">
                  <span
                    className={`inline-block transition-transform duration-700 ease-out pb-5 -mb-5`}
                    style={{
                      transform: isVisible ? 'translateY(0)' : 'translateY(100%)',
                      transitionDelay: `${overallIndex * stagger}ms`
                    }}
                    dangerouslySetInnerHTML={createMarkup(word)}
                  >
                  </span>
                </span>
                {' '}
              </React.Fragment>
            );
          })}
          {lineIndex < lines.length - 1 && <br />}
        </React.Fragment>
      ))}
    </AnyComponent>
  );
};

export default AnimatedWords;