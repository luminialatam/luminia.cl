import React, { useState, useEffect, useRef } from 'react';
import SEO from '../components/SEO';

const navItems = [
  { id: 'gallery', href: '#/menu', title: 'Gallery', image: 'https://wp.pixelflakes.com/wp-content/uploads/2023/05/26-visualization-wilkinson-eyre-ottawa-parliamentary-precinct-ottawa.jpg' },
  { id: 'case-studies', href: '#/menu', title: 'Case Studies', image: 'https://wp.pixelflakes.com/wp-content/uploads/2023/05/18-visualization-confidential-13.jpg' },
  { id: 'about', href: '#/menu', title: 'About', image: 'https://wp.pixelflakes.com/wp-content/uploads/2023/05/02-visualization-tishman-speyer-workac-mission-rock-b-block-san-francisco.jpg' },
  { id: 'contact', href: '#/menu', title: 'Contact', image: 'https://wp.pixelflakes.com/wp-content/uploads/2023/05/visualisation-01-k-street.jpg' },
];

const MenuPage: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [animationClass, setAnimationClass] = useState('');
  const isInitialLoad = useRef(true);

  useEffect(() => {
    document.body.classList.add('pixelflakes-body');
    if (isMenuOpen) {
      document.body.classList.add('is-menu');
      setAnimationClass('opening');
      isInitialLoad.current = false;
    } else {
      document.body.classList.remove('is-menu');
      if (!isInitialLoad.current) {
        setAnimationClass('closing');
      }
    }
    return () => {
      document.body.classList.remove('pixelflakes-body', 'is-menu');
    };
  }, [isMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsMenuOpen(false);
  };
  
  const handleTransitionEnd = () => {
    if (animationClass === 'closing') {
      setAnimationClass('');
    }
  };

  return (
    <>
      <SEO title="Menu Demo" description="A demo of an interactive menu." />
      <div className="pixelflakes-container">
        
        <header className="pixelflakes-header">
          <a href="#/menu" onClick={(e) => { e.preventDefault(); setIsMenuOpen(false); }} aria-label="home" className="pixelflakes-logo is-active">
             <svg viewBox="0 0 188 17" fill="none" xmlns="http://www.w3.org/2000/svg" className="pixelflakes-wordmark"><path d="M23.7719 16.7556H20.0234L20.2288 11.7536L20.0278 0.289062H23.8374L23.6321 11.465L23.7719 16.7556Z" fill="currentColor"></path><path d="M46.2169 16.7548H41.7432L40.9263 15.0583L38.3967 11.1231L35.6269 15.2507L34.8929 16.7592H30.9609L36.2035 8.63086L30.9871 0.323242H35.4652L36.2778 2.01975L38.6719 5.73631L41.1098 1.87109L41.8437 0.323242H45.8718L40.8826 8.1499L46.2169 16.7548Z" fill="currentColor"></path><path d="M53.5273 0.463867L53.7239 11.7753L53.5273 16.5938H63.6543L63.8902 14.049L63.6893 13.7823L59.7093 13.9528L56.8695 13.9178L56.7996 11.4736L56.8346 9.76839L59.4078 9.73341L62.2519 9.80337L62.4878 7.25862L62.2869 7.02251L59.6787 7.09247L56.8695 7.02251L56.935 3.14417H59.8447L63.7242 3.27534L63.9558 0.734958L63.7548 0.463867H53.5273Z" fill="currentColor"></path><path d="M71.7422 0.463867L71.9432 11.7753L71.7422 16.5938H80.4668L80.7027 14.049L80.5017 13.7823H75.0843L75.0188 11.4736L75.2198 0.463867H71.7422Z" fill="currentColor"></path><path d="M103.156 0.4375L103.357 11.749L103.156 16.5674H111.881L112.117 14.0226L111.916 13.7559H106.498L106.433 11.4473L106.634 0.4375H103.156Z" fill="currentColor"></path><path d="M127.397 0.424234L127.362 0.310547H123.076L117.523 16.764H121.228L121.665 14.3767L122.063 13.148L124.719 13.0868L127.738 13.148L128.135 14.5253L128.572 16.764H132.408L127.397 0.424234ZM125.003 10.4109L122.818 10.3802L125.025 3.65109H125.261L127.165 10.3802L125.003 10.4109Z" fill="currentColor"></path><path d="M149.383 17.0003L148.88 16.6899C146.661 13.6598 144.813 11.0058 143.38 8.81954L143.328 11.443L143.463 16.7205H139.68L139.924 11.7316L139.684 0.262695H143.498L143.402 7.42473L147.579 1.86738L148.553 0.262695H152.651L146.792 8.02375C148.675 10.6472 150.724 13.2444 152.909 15.7411L152.957 15.8023L152.861 16.3532L152.756 16.3795C151.657 16.6361 150.546 16.8375 149.427 16.9829L149.383 17.0003Z" fill="currentColor"></path><path d="M170.138 16.7025H159.688L159.897 11.7135L159.692 0.249023H170.177L170.465 0.629423L170.208 3.3928L166.175 3.25288H163.436L163.375 6.80767L165.996 6.87325L168.674 6.80329L168.971 7.14871L168.718 9.91209L165.721 9.84213L163.314 9.8771L163.283 11.4249L163.344 13.703L166.031 13.7336L170.085 13.5631L170.374 13.9478L170.138 16.7025Z" fill="currentColor"></path><path d="M181.517 17.0004C179.936 16.9594 178.379 16.6027 176.938 15.951L176.82 15.8985L177.353 12.5536L177.886 12.217L177.978 12.2957C178.615 12.8491 179.34 13.2924 180.123 13.6074C181.626 14.202 183.033 14.237 183.784 13.568C183.957 13.4243 184.096 13.2437 184.191 13.0395C184.285 12.8353 184.333 12.6125 184.33 12.3875C184.332 12.1622 184.278 11.9401 184.172 11.741C184.067 11.5419 183.914 11.3719 183.727 11.2463C183.08 10.7992 182.389 10.4183 181.665 10.1094C180.882 9.75953 180.121 9.35936 179.389 8.9114C178.734 8.54932 178.19 8.01422 177.817 7.36432C177.444 6.71442 177.257 5.97463 177.275 5.22545C177.264 4.29253 177.535 3.3781 178.052 2.60199C178.606 1.8053 179.359 1.16882 180.237 0.756829C181.27 0.279418 182.403 0.0560424 183.54 0.105328C184.902 0.148237 186.246 0.435544 187.507 0.95358L187.633 1.00168L187.057 4.13671L186.388 4.40343L186.314 4.35097C185.372 3.58654 184.213 3.13966 183.002 3.07421C182.459 3.04631 181.924 3.22251 181.504 3.5683C181.335 3.70485 181.198 3.87726 181.103 4.0731C181.009 4.26894 180.959 4.48331 180.958 4.70075C180.958 4.91755 181.012 5.13086 181.115 5.32162C181.218 5.51237 181.366 5.67463 181.547 5.79386C182.181 6.24072 182.859 6.62164 183.57 6.93069C184.357 7.28459 185.123 7.68313 185.864 8.12437C186.526 8.49057 187.076 9.03047 187.455 9.68607C187.834 10.3417 188.027 11.0881 188.013 11.8453C188.019 12.7706 187.748 13.6765 187.236 14.4469C186.689 15.2535 185.934 15.897 185.051 16.3096C183.94 16.8041 182.732 17.0403 181.517 17.0004Z" fill="currentColor"></path><path d="M90.4959 16.7289H86.7475L86.9397 11.7531L86.7344 0.28418H96.5948L96.8832 0.668955L96.6298 3.42796L92.6279 3.29241H90.4872L90.426 6.11263L90.3867 10.3495L90.3561 11.4645L90.4959 16.7289Z" fill="currentColor"></path><path d="M7.01636 8.20268C7.7678 7.62552 8.14789 6.7248 8.14789 5.52676C8.1774 5.17214 8.13453 4.81523 8.02187 4.47772C7.90921 4.14022 7.72912 3.82918 7.49256 3.56353C6.90634 3.09711 6.1695 2.86219 5.42173 2.9033L3.83584 2.99949L3.77031 8.79296L3.70041 11.5126L3.84458 16.93H0L0.214069 11.8099L0 0.0349869L6.55326 0C8.3008 0 9.68135 0.437241 10.6338 1.35108C11.1157 1.81579 11.4935 2.37771 11.7421 2.9996C11.9906 3.62149 12.1043 4.28915 12.0755 4.95833C12.127 6.22413 11.842 7.48095 11.2498 8.60057C10.821 9.3229 10.2376 9.94112 9.54155 10.4107L9.44106 10.4807L7.06005 8.51749" fill="currentColor"></path></svg>
          </a>
          <button aria-label="menu" className="pixelflakes-burger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <div className="pixelflakes-burger-shape"></div>
              <div className="pixelflakes-burger-icon">
                  <div className="pixelflakes-burger-line"></div>
                  <div className="pixelflakes-burger-line"></div>
                  <div className="pixelflakes-burger-line"></div>
              </div>
          </button>
        </header>

        <div 
          className={`pixelflakes-menu ${animationClass}`}
          onTransitionEnd={handleTransitionEnd}
        >
            <nav className="pixelflakes-menu-nav">
                <ul className="pixelflakes-menu-items">
                    {navItems.map((item) => (
                        <li
                            key={item.id}
                            className={`pixelflakes-menu-item ${item.id === 'gallery' ? 'is-current' : ''}`}
                            onMouseEnter={() => setHoveredItem(item.id)}
                            onMouseLeave={() => setHoveredItem(null)}
                        >
                            <a href={item.href} onClick={handleLinkClick} className="pixelflakes-menu-link">
                                {item.id === 'gallery' && (
                                    <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="pixelflakes-arrow-svg">
                                        <path d="M0 6H12" stroke="currentColor"></path><path d="M6 0V12" stroke="currentColor"></path>
                                    </svg>
                                )}
                                <span className="pixelflakes-menu-title">{item.title}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            {navItems.map(item => (
                <div key={`img-${item.id}`} className={`pixelflakes-menu-image img-${item.id} ${hoveredItem === item.id ? 'is-hovered' : ''}`}>
                    <picture>
                        <img src={item.image} alt="" />
                    </picture>
                </div>
            ))}
            
            <div className="pixelflakes-menu-socials">
                <p>hola@luminia.cl</p>
            </div>
        </div>

        <div className="layout-block styles_fc_headingWrap__pL6us">
            <div className="styles_fc_heading__o2LS8">
                <div className="styles_fc_heading_wrap__6ev_j">
                    <div className="styles_heading__Wcjpz" style={{'--clipPath': 'inset(0% 0% 0% 0%)'} as React.CSSProperties}><h2>BECOME A<br/>FRANCHISE PARTNER</h2></div>
                    <div className="styles_heading__Wcjpz" style={{'--clipPath': 'inset(100% 0% 0% 0%)'} as React.CSSProperties}><h2>BECOME A<br/>FRANCHISE PARTNER</h2></div>
                    <div className="styles_heading__Wcjpz" style={{'--clipPath': 'inset(100% 0% 0% 0%)'} as React.CSSProperties}><h2>BECOME A<br/>FRANCHISE PARTNER</h2></div>
                    <div className="styles_heading__Wcjpz" style={{'--clipPath': 'inset(100% 0% 0% 0%)'} as React.CSSProperties}><h2>BECOME A<br/>FRANCHISE PARTNER</h2></div>
                    <div className="styles_heading__Wcjpz" style={{'--clipPath': 'inset(100% 0% 0% 0%)'} as React.CSSProperties}><h2>BECOME A<br/>FRANCHISE PARTNER</h2></div>
                    <a className="styles_fc_heading_link__2EgfY" href="#"></a>
                </div>
                <p className="styles_body__9Kn4J">Become a franchise partner and offer your customers sustainable enjoyment at the highest level.</p>
                <div className="styles_fc_heading__shape__VeOqb">
                    <div className="fcShape" style={{transform: 'scale(0, 0)'}}>
                        <svg width="676" height="676" viewBox="0 0 676 676" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M299.74 18.1232C319.523 -6.04105 356.477 -6.04108 376.26 18.1232L389.508 34.3042C402.955 50.7281 425.383 56.7379 445.241 49.2377L464.804 41.8484C494.019 30.8134 526.022 49.2899 531.073 80.1087L534.455 100.746C537.888 121.693 554.307 138.112 575.254 141.545L595.891 144.927C626.71 149.978 645.187 181.981 634.152 211.196L626.762 230.759C619.262 250.617 625.272 273.045 641.696 286.492L657.877 299.74C682.041 319.523 682.041 356.477 657.877 376.26L641.696 389.508C625.272 402.955 619.262 425.383 626.762 445.241L634.152 464.804C645.187 494.019 626.71 526.022 595.891 531.073L575.254 534.455C554.307 537.888 537.888 554.307 534.455 575.254L531.073 595.891C526.022 626.71 494.019 645.187 464.804 634.152L445.241 626.762C425.384 619.262 402.955 625.272 389.508 641.696L376.26 657.877C356.477 682.041 319.523 682.041 299.74 657.877L286.492 641.696C273.045 625.272 250.617 619.262 230.759 626.762L211.196 634.152C181.981 645.187 149.978 626.71 144.927 595.891L141.545 575.254C138.112 554.307 121.693 537.888 100.746 534.455L80.1088 531.073C49.29 526.022 30.8134 494.019 41.8484 464.804L49.2376 445.241C56.7379 425.383 50.7281 402.955 34.3042 389.508L18.1232 376.26C-6.04105 356.477 -6.04108 319.523 18.1232 299.74L34.3042 286.492C50.7281 273.045 56.7379 250.617 49.2377 230.759L41.8484 211.196C30.8134 181.981 49.2899 149.978 80.1087 144.927L100.746 141.545C121.693 138.112 138.112 121.693 141.545 100.746L144.927 80.1088C149.978 49.29 181.981 30.8134 211.196 41.8484L230.759 49.2376C250.617 56.7379 273.045 50.7281 286.492 34.3042L299.74 18.1232Z" fill="#B3E6FF"></path></svg>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </>
  );
};

export default MenuPage;