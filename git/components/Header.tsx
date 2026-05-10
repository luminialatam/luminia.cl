import React, { useState, useEffect } from 'react';

// Data for the products dropdown menu
const products = [
  {
    title: 'Portafolio de Proyectos',
    description: 'Explora nuestros casos de éxito en diseño y desarrollo.',
    imageUrl: 'https://images.prismic.io/rejouice-2024/Z1r5Y5bqstJ98aaF_rivian.jpg?auto=format,compress',
    href: '/proyectos'
  },
  {
    title: 'Luminia Salud (Apps)',
    description: 'Marketing digital especializado para el sector de la salud.',
    imageUrl: 'https://luminia.cl/content/luminia-equipo-ux.jpeg',
    href: '/apps'
  },
  {
    title: 'Selva Pura (Demo)',
    description: 'Caso de éxito: Branding integral para superalimentos.',
    imageUrl: 'https://luminia.cl/content/selva-pura/selva-pura-mockup-vertical.jpg',
    href: '/demo'
  },
];

const NavLink: React.FC<{ href: string, onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void, children: React.ReactNode, isMobile?: boolean }> = ({ href, onClick, children, isMobile }) => (
    <a href={href} onClick={onClick} className={`font-normal transition-colors duration-300 ${isMobile ? 'text-3xl text-gray-800' : 'px-4 py-2 text-gray-600 hover:text-black'}`}>
        {children}
    </a>
);


const Header: React.FC<{ currentPath: string }> = ({ currentPath }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeMenu, setActiveMenu] = useState<string | null>(null);
    const [hoveredLink, setHoveredLink] = useState<string | null>(null);
    const [isScrolled, setIsScrolled] = useState(false);
    let menuTimeout: number;

    // Define paths that have a light background at the top
    const lightBackgroundPaths = ['/nosotros', '/contacto', '/wonder'];
    const isLightPage = lightBackgroundPaths.includes(currentPath);

    useEffect(() => {
        const handleScroll = () => {
            // Set a default threshold
            let threshold = 100;

            // For pages with a fullscreen hero, change header color after scrolling 90% of the hero (viewport height)
            if (currentPath === '/proyectos' || currentPath === '/inicio' || currentPath === '/' || currentPath === '/demo') {
                threshold = window.innerHeight * 0.9;
            }

            if (window.scrollY > threshold) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Check scroll position on mount/navigation

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [currentPath]); // Re-run this effect when the page changes

    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMenuOpen]);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path?: string) => {
        e.preventDefault();
        const href = path || e.currentTarget.getAttribute('href');
        if (href) {
            const navigateEvent = new CustomEvent('navigate', { detail: { path: href } });
            window.dispatchEvent(navigateEvent);
        }
        setIsMenuOpen(false);
    };

    const handleMouseEnter = (menu: string) => {
        clearTimeout(menuTimeout);
        setActiveMenu(menu);
    };

    const handleMouseLeave = () => {
        menuTimeout = window.setTimeout(() => {
            setActiveMenu(null);
        }, 75);
    };

    const navItems = [
        { href: '/inicio', label: 'Inicio' },
        { href: '/servicios', label: 'Servicios' },
        { href: '/nosotros', label: 'Nosotros' },
        { href: '/proyectos', label: 'Proyectos', menu: 'proyectos' },
        { href: '/experimentos', label: 'Experimentos' },
        { href: '/wonder', label: 'Wonder' },
    ];
    
    // For Desktop Menu
    const leftNavItems = [
        { href: '/inicio', label: 'INICIO' },
        { href: '/nosotros', label: 'NOSOTROS' },
        { href: '/apps', label: 'APPS' },
    ];
    const rightNavItems = [
        { href: '/servicios', label: 'SERVICIOS' },
        { href: '/proyectos', label: 'PROYECTOS' },
        { href: '/demo', label: 'DEMO' },
        { href: '/experimentos', label: 'EXPERIMENTOS' },
        { href: '/wonder', label: 'WONDER' },
        { href: '/menu', label: 'MENU DEMO' },
    ];
    const contactItem = { href: '/contacto', label: 'CONTACTO' };
    const allNavItemsForMobile = [...leftNavItems, ...rightNavItems, contactItem];
    const totalMainNavItems = leftNavItems.length + rightNavItems.length;

    // Header should be dark (black text/icons) if on a light page OR if scrolled down.
    const showDarkHeader = isLightPage || isScrolled;

    // When the fullscreen menu is open, logo and close icon are white.
    // Otherwise, color depends on page and scroll.
    const logoColorClass = isMenuOpen 
        ? 'text-white' 
        : showDarkHeader 
            ? 'text-black' 
            : 'text-white mix-blend-difference';

    // New logic for menu button classes
    const buttonBlendClass = !isMenuOpen && !showDarkHeader ? 'mix-blend-difference' : '';
    const pseudoElementColorClass = isMenuOpen || !showDarkHeader ? 'menu-lines-light' : 'menu-lines-dark';
    const menuLineColorClass = isMenuOpen || !showDarkHeader ? 'bg-white' : 'bg-black';


    return (
        <>
            {/* --- Tablet and Mobile Header (< lg) --- */}
            <header className="fixed top-4 left-0 w-full z-50 px-4 lg:hidden">
                <div className="relative flex justify-between items-center bg-white/90 backdrop-blur-lg rounded-full shadow-lg p-2 max-w-fit mx-auto">
                    {/* Logo */}
                    <a href="/" onClick={(e) => handleNavClick(e, '/')} className="flex items-center pl-4 pr-2">
                        <span className="text-2xl font-medium tracking-wide">luminia</span>
                    </a>

                    {/* Tablet Nav */}
                    <nav className="hidden md:flex items-center">
                        {navItems.map(item => (
                            <div 
                                key={item.label} 
                                className="relative"
                                onMouseEnter={() => item.menu && handleMouseEnter(item.menu)}
                                onMouseLeave={() => item.menu && handleMouseLeave()}
                            >
                                <NavLink href={item.href} onClick={handleNavClick}>
                                    {item.label}
                                </NavLink>
                            </div>
                        ))}
                    </nav>
                    
                    {/* Dropdown Menu for Tablet */}
                    <div
                      onMouseEnter={() => handleMouseEnter('proyectos')}
                      onMouseLeave={handleMouseLeave}
                      className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 w-auto transition-all transform duration-300 ease-elegant ${activeMenu === 'proyectos' ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'}`}
                    >
                        <div className="bg-white rounded-2xl shadow-xl p-6">
                            <div className="flex gap-8">
                                {products.map(product => (
                                     <a href={product.href} key={product.title} onClick={(e) => handleNavClick(e, product.href)} className="flex items-start gap-4 group w-80">
                                         <div className="w-40 h-28 bg-gray-100 overflow-hidden flex-shrink-0">
                                             <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                         </div>
                                         <div className="pt-1">
                                             <h3 className="font-medium text-gray-800">{product.title}</h3>
                                             <p className="text-sm text-gray-500">{product.description}</p>
                                         </div>
                                     </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Contacto Button & Mobile Menu Toggle */}
                    <div className="flex items-center gap-2">
                         <a href="/contacto" onClick={(e) => handleNavClick(e, '/contacto')} className="hidden md:block bg-black text-white px-5 py-2 rounded-full font-normal hover:bg-gray-800 transition-colors">
                            Contacto
                        </a>
                        <button
                            className="md:hidden z-50 flex flex-col justify-center items-center w-12 h-12"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                            aria-expanded={isMenuOpen}
                        >
                            <span className={`block w-6 h-0.5 bg-black transition-transform duration-300 ease-in-out ${isMenuOpen ? 'rotate-45 translate-y-1' : ''}`}></span>
                            <span className={`block w-6 h-0.5 bg-black my-1.5 transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                            <span className={`block w-6 h-0.5 bg-black transition-transform duration-300 ease-in-out ${isMenuOpen ? '-rotate-45 -translate-y-1' : ''}`}></span>
                        </button>
                    </div>
                </div>
            </header>
            
            {/* Mobile Menu Panel */}
            <div className={`fixed inset-0 bg-white z-40 transition-transform duration-300 ease-in-out md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <nav className="flex flex-col items-center justify-center h-full gap-8">
                    {allNavItemsForMobile.map(item => (
                        <NavLink key={item.label} href={item.href} onClick={handleNavClick} isMobile>
                            {item.label}
                        </NavLink>
                    ))}
                </nav>
            </div>


            {/* --- Desktop Header (>= lg) --- */}
            <header className="hidden lg:block fixed top-0 left-0 w-full z-50 p-8 pointer-events-none">
                <div className="flex justify-between items-center w-full">
                    <a href="/" onClick={(e) => handleNavClick(e, '/')} className="z-50 pointer-events-auto">
                         <span className={`text-2xl font-medium tracking-wide transition-colors duration-300 ${logoColorClass}`}>luminia</span>
                    </a>
                    <button
                        className={`desktop-menu-toggle z-50 flex flex-col justify-center items-center w-12 h-12 pointer-events-auto ${buttonBlendClass} ${pseudoElementColorClass} ${isMenuOpen ? 'menu-open' : ''}`}
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                        aria-expanded={isMenuOpen}
                    >
                        <span className={`block w-10 h-1 ${menuLineColorClass}`}></span>
                        <span className={`block w-10 h-1 ${menuLineColorClass} mt-3`}></span>
                    </button>
                </div>
            </header>

            {/* Desktop Fullscreen Menu Panel */}
            <div className={`hidden lg:block fixed inset-0 bg-black z-40 transition-transform duration-700 ease-elegant ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
                {/* Background Logo */}
                <div className="absolute top-[calc(5%-50px)] left-0 w-full text-center z-0" aria-hidden="true">
                    <div className={isMenuOpen ? 'animate-float' : ''}>
                        <span
                            className="text-white text-[23vw] font-medium leading-none select-none transition-all duration-1000 ease-out"
                            style={{
                                opacity: isMenuOpen ? 0.1 : 0, // 90% transparent
                                transform: isMenuOpen ? 'translateY(0)' : '-translateY(100px)',
                                transitionDelay: '200ms',
                                transitionProperty: 'transform, opacity'
                            }}
                        >
                            luminia
                        </span>
                    </div>
                </div>
                
                <nav className="relative z-10 flex flex-col h-full w-full px-16">
                   <div className="flex flex-col h-full">
                        {/* Main navigation section */}
                        <div className="w-full max-w-7xl mx-auto mt-[28vh]">
                            <div className="grid grid-cols-2 gap-x-24">
                                <ul className="text-left">
                                    {leftNavItems.map((item, index) => (
                                        <li key={item.label} className="overflow-hidden py-1">
                                            <a
                                                href={item.href}
                                                onClick={handleNavClick}
                                                onMouseEnter={() => setHoveredLink(item.href)}
                                                onMouseLeave={() => setHoveredLink(null)}
                                                className="inline-block text-4xl font-normal text-white pb-4 -mb-4"
                                                style={{
                                                    transform: isMenuOpen ? 'translateY(0)' : 'translateY(100px)',
                                                    opacity: isMenuOpen ? (hoveredLink && hoveredLink !== item.href ? 0.2 : 1) : 0,
                                                    transition: `transform 1s ease-out ${250 + index * 75}ms, opacity 0.2s ease-out`,
                                                }}
                                            >
                                                {item.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                                <ul className="text-right">
                                    {rightNavItems.map((item, index) => (
                                        <li key={item.label} className="overflow-hidden py-1">
                                            <a
                                                href={item.href}
                                                onClick={handleNavClick}
                                                onMouseEnter={() => setHoveredLink(item.href)}
                                                onMouseLeave={() => setHoveredLink(null)}
                                                className="inline-block text-4xl font-normal text-white pb-4 -mb-4"
                                                style={{
                                                    transform: isMenuOpen ? 'translateY(0)' : 'translateY(100px)',
                                                    opacity: isMenuOpen ? (hoveredLink && hoveredLink !== item.href ? 0.2 : 1) : 0,
                                                    transition: `transform 1s ease-out ${250 + (index + leftNavItems.length) * 75}ms, opacity 0.2s ease-out`,
                                                }}
                                            >
                                                {item.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        
                    </div>
                </nav>
            </div>
        </>
    );
};

export default Header;