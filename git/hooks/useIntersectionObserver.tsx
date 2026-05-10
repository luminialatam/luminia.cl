
import { useState, useEffect, useRef, useCallback } from 'react';

type IntersectionObserverCallback = (entry: IntersectionObserverEntry) => void;

interface IntersectionObserverOptions extends IntersectionObserverInit {
  freezeOnceVisible?: boolean;
}

export const useIntersectionObserver = <T extends HTMLElement>(
  options: IntersectionObserverOptions = {}
): [React.Dispatch<React.SetStateAction<T | null>>, IntersectionObserverEntry | undefined] => {
  const { threshold = 0.1, root = null, rootMargin = '0%', freezeOnceVisible = true } = options;
  const [entry, setEntry] = useState<IntersectionObserverEntry>();
  const [node, setNode] = useState<T | null>(null);

  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (observer.current) {
      observer.current.disconnect();
    }

    observer.current = new IntersectionObserver(([entry]) => {
      setEntry(entry);
      if (entry.isIntersecting && freezeOnceVisible && node) {
        observer.current?.unobserve(node);
      }
    }, {
      threshold,
      root,
      rootMargin
    });

    const { current: currentObserver } = observer;
    if (node) {
      currentObserver.observe(node);
    }

    return () => {
      currentObserver.disconnect();
    };
  }, [node, threshold, root, rootMargin, freezeOnceVisible]);

  return [setNode, entry];
};
