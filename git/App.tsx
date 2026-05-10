import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import PageTransition from './components/PageTransition';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader'; // Import the new Preloader component

// Import pages
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Projects from './pages/Projects';
import TestimonialsPage from './pages/TestimonialsPage';
import Contact from './pages/Contact';
import Apps from './pages/Apps';
import Demo from './pages/Demo';
import Experiments from './pages/Experiments';
import Wonder from './pages/Wonder';
import Menu from './pages/Menu';

const App: React.FC = () => {
    const getPathFromHash = () => window.location.hash.substring(1) || '/';

    const [currentPath, setCurrentPath] = useState(getPathFromHash());
    const [transitionState, setTransitionState] = useState<{ stage: 'idle' | 'in' | 'covered' | 'out', path: string | null }>({ stage: 'idle', path: null });
    const [isLoading, setIsLoading] = useState(true);
    const isInitialLoad = useRef(true);

    // Effect to handle the transition sequencing
    useEffect(() => {
        const animationDuration = 500; // Match this with CSS transition duration

        if (transitionState.stage === 'in') {
            const inTimer = setTimeout(() => {
                setTransitionState(prevState => ({ ...prevState, stage: 'covered' }));
            }, animationDuration);
            return () => clearTimeout(inTimer);
        } else if (transitionState.stage === 'covered' && transitionState.path) {
            setCurrentPath(transitionState.path!);
            window.location.hash = `#${transitionState.path}`;
            window.scrollTo(0, 0);
            const prepOutTimer = setTimeout(() => {
                setTransitionState(prevState => ({ ...prevState, stage: 'out' }));
            }, 10);
            return () => clearTimeout(prepOutTimer);
        } else if (transitionState.stage === 'out') {
            const outTimer = setTimeout(() => {
                setTransitionState({ stage: 'idle', path: null });
            }, animationDuration);
            return () => clearTimeout(outTimer);
        }
    }, [transitionState]);
    
    // Effect to handle initial loading for non-home pages
    useEffect(() => {
        if (isInitialLoad.current && currentPath !== '/' && currentPath !== '/inicio') {
            const timer = setTimeout(() => setIsLoading(false), 1000); // Fallback for other pages
            return () => clearTimeout(timer);
        }
        isInitialLoad.current = false;
    }, [currentPath]);

    // Effect to set up and tear down global event listeners
    useEffect(() => {
        const onLocationChange = () => {
            const newPath = getPathFromHash();
            if (transitionState.stage === 'idle') {
                setCurrentPath(newPath);
            }
        };
        
        window.addEventListener('hashchange', onLocationChange);

        const handleNavigate = (e: Event) => {
            const { detail } = e as CustomEvent<{path: string}>;
            const newPath = detail.path;
            
            if (newPath === getPathFromHash() || transitionState.stage !== 'idle') {
                return;
            }
            
            setTransitionState({ stage: 'in', path: newPath });
        };
        window.addEventListener('navigate', handleNavigate);

        onLocationChange(); // Set initial path on load

        return () => {
            window.removeEventListener('hashchange', onLocationChange);
            window.removeEventListener('navigate', handleNavigate);
        };
    }, [transitionState.stage]);

    // Effect for smooth scrolling anchor links
    useEffect(() => {
        const handleSmoothScroll = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            // Find the anchor tag that was clicked
            const link = target.closest('a');
            
            if (link) {
                const href = link.getAttribute('href');
                
                // Only act on in-page anchor links (e.g., href="#some-id")
                if (href && href.startsWith('#') && href.length > 1) {
                    event.preventDefault();
                    event.stopPropagation(); // Stop other listeners from firing, like the page transition handler
                    
                    const elementId = href.substring(1);
                    const element = document.getElementById(elementId);
                    
                    if (element) {
                        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
                        
                        window.scrollTo({
                            top: elementPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            }
        };

        // Add listener in the capture phase to run before React's event handlers
        document.addEventListener('click', handleSmoothScroll, true);

        return () => {
            document.removeEventListener('click', handleSmoothScroll, true);
        };
    }, []); // Empty dependency array ensures this runs only once on mount

    const renderPage = (path: string) => {
        switch (path) {
            case '/':
            case '/inicio':
                return <Home onLoaded={() => setIsLoading(false)} />;
            case '/servicios': return <Services />;
            case '/nosotros': return <About />;
            case '/proyectos': return <Projects />;
            case '/apps': return <Apps />;
            case '/demo': return <Demo />;
            case '/testimonios': return <TestimonialsPage />;
            case '/experimentos': return <Experiments />;
            case '/wonder': return <Wonder />;
            case '/menu': return <Menu />;
            case '/contacto': return <Contact />;
            default: return <Home onLoaded={() => setIsLoading(false)} />; // Fallback to Home
        }
    };

    return (
        <>
            <Preloader isLoading={isLoading} />
            <CustomCursor />
            <Header currentPath={currentPath} />
            <main>
              {renderPage(currentPath)}
            </main>
            <PageTransition stage={transitionState.stage} />
        </>
    );
};

export default App;