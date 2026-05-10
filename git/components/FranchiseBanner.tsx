import React, { useState } from 'react';

const FranchiseBanner: React.FC = () => {
    const [isHovered, setIsHovered] = useState(false);

    // Style for the stacked heading text
    const getClipPath = (index: number) => {
        return isHovered ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)';
    };

    const getTransitionDelay = (index: number) => {
        return isHovered ? `${index * 50}ms` : '0ms';
    };

    return (
        <section 
            className="bg-white text-black relative overflow-hidden py-32 px-4 cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Decorative images that appear on hover */}
            <div className="absolute inset-0 w-full h-full pointer-events-none z-20">
                <div 
                    className="absolute top-[8%] left-[15%] md:left-[10%] w-32 h-40 md:w-48 md:h-56 transition-transform duration-700 ease-elegant"
                    style={{ transform: isHovered ? 'scale(1)' : 'scale(0)' }}
                >
                    <img 
                        src="https://luminia.cl/content/medios-de-comunicacion-social-color-luminia.png?auto=format%2Ccompress&fit=max&w=640" 
                        alt="Contactenos" 
                        className="w-full h-full object-contain transition-transform duration-700 ease-elegant"
                        style={{ transform: isHovered ? 'rotate(0.23deg)' : 'rotate(0deg)' }}
                    />
                </div>
                <div 
                    className="absolute top-[50%] right-[5%] md:right-[8%] w-32 h-40 md:w-44 md:h-52 transition-transform duration-700 ease-elegant delay-100"
                    style={{ transform: isHovered ? 'scale(1)' : 'scale(0)' }}
                >
                    <img 
                        src="https://luminia.cl/content/redes-sociales-luminia.png?auto=format%2Ccompress&fit=max&w=640"  
                        alt="luminia.cl" 
                        className="w-full h-full object-contain transition-transform duration-700 ease-elegant"
                        style={{ transform: isHovered ? 'rotate(-0.23deg)' : 'rotate(0deg)' }}
                    />
                </div>
            </div>

            {/* Main Content Block */}
            <div className="relative z-10 flex flex-col items-center text-center">
                <div className="relative">
                    {/* The animated heading */}
                    <div className="relative">
                        <h2 className="font-stroy text-clamp-franchise leading-none uppercase text-black" style={{ clipPath: 'inset(0% 0% 0% 0%)' }}>
                            INICIEMOS TU<br />NUEVO PROYECTO
                        </h2>
                        {[...Array(4)].map((_, i) => (
                             <h2 
                                key={i} 
                                className="absolute top-0 left-0 w-full h-full font-stroy text-clamp-franchise leading-none uppercase text-white transition-all duration-500 ease-elegant"
                                style={{ 
                                    clipPath: getClipPath(i + 1),
                                    transitionDelay: getTransitionDelay(i + 1),
                                    WebkitClipPath: getClipPath(i + 1),
                                }}
                            >
                                INICIEMOS TU<br />NUEVO PROYECTO
                            </h2>
                        ))}
                    </div>

                    {/* Shape that scales on hover */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92vh] h-[92vh] -z-10">
                        <div 
                            className="w-full h-full transition-transform duration-700 ease-elegant"
                            style={{ transform: isHovered ? 'scale(1)' : 'scale(0)' }}
                        >
                            <svg width="100%" height="100%" viewBox="0 0 676 676" fill="#000" xmlns="http://www.w3.org/2000/svg"><path d="M299.74 18.1232C319.523 -6.04105 356.477 -6.04108 376.26 18.1232L389.508 34.3042C402.955 50.7281 425.383 56.7379 445.241 49.2377L464.804 41.8484C494.019 30.8134 526.022 49.2899 531.073 80.1087L534.455 100.746C537.888 121.693 554.307 138.112 575.254 141.545L595.891 144.927C626.71 149.978 645.187 181.981 634.152 211.196L626.762 230.759C619.262 250.617 625.272 273.045 641.696 286.492L657.877 299.74C682.041 319.523 682.041 356.477 657.877 376.26L641.696 389.508C625.272 402.955 619.262 425.383 626.762 445.241L634.152 464.804C645.187 494.019 626.71 526.022 595.891 531.073L575.254 534.455C554.307 537.888 537.888 554.307 534.455 575.254L531.073 595.891C526.022 626.71 494.019 645.187 464.804 634.152L445.241 626.762C425.384 619.262 402.955 625.272 389.508 641.696L376.26 657.877C356.477 682.041 319.523 682.041 299.74 657.877L286.492 641.696C273.045 625.272 250.617 619.262 230.759 626.762L211.196 634.152C181.981 645.187 149.978 626.71 144.927 595.891L141.545 575.254C138.112 554.307 121.693 537.888 100.746 534.455L80.1088 531.073C49.29 526.022 30.8134 494.019 41.8484 464.804L49.2376 445.241C56.7379 425.383 50.7281 402.955 34.3042 389.508L18.1232 376.26C-6.04105 356.477 -6.04108 319.523 18.1232 299.74L34.3042 286.492C50.7281 273.045 56.7379 250.617 49.2377 230.759L41.8484 211.196C30.8134 181.981 49.2899 149.978 80.1087 144.927L100.746 141.545C121.693 138.112 138.112 121.693 141.545 100.746L144.927 80.1088C149.978 49.29 181.981 30.8134 211.196 41.8484L230.759 49.2376C250.617 56.7379 273.045 50.7281 286.492 34.3042L299.74 18.1232Z" /></svg>
                        </div>
                    </div>
                </div>

                <p className="text-xl text-black max-w-lg mx-auto mt-8">
                    Tecnología + creatividad para darle vida a tu marca.
                </p>
            </div>
            
            {/* Descriptive text blocks appearing on hover */}
            <div 
                className="absolute bottom-[10%] left-[15%] md:left-[10%] w-64 transition-transform duration-700 ease-elegant pointer-events-none"
                style={{ transform: isHovered ? 'scale(1)' : 'scale(0)' }}
            >
                <div 
                    className="transition-transform duration-700 ease-elegant"
                    style={{ transform: isHovered ? 'rotate(0.23deg)' : 'rotate(0)' }}
                >
                    <h3 className="text-2xl md:text-2xl font-light text-black text-left">
                        En luminia, transformamos tu marca en la primera y única elección de tus clientes.
                    </h3>
                </div>
            </div>
            <div 
                className="absolute top-[10%] right-[5%] md:right-[8%] w-56 transition-transform duration-700 ease-elegant delay-100 pointer-events-none"
                style={{ transform: isHovered ? 'scale(1)' : 'scale(0)' }}
            >
                <div 
                    className="transition-transform duration-700 ease-elegant"
                    style={{ transform: isHovered ? 'rotate(-0.23deg)' : 'rotate(0)' }}
                >
                     <h3 className="text-2xl md:text-2xl font-light text-black text-right">
                        Una conversación puede ser el inicio de tu próxima gran historia.
                    </h3>
                </div>
            </div>

            {/* Franchise Button */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
                <a href="#" className="relative inline-block group" onClick={e => e.preventDefault()}>
                    <div className="relative z-10 px-8 py-4 bg-white text-black text-lg border-2 border-black rounded-full transition-transform duration-300 ease-elegant group-hover:-translate-y-1 group-hover:-translate-x-1">
                        Envíanos un mensaje
                    </div>
                    <div className="absolute inset-0 bg-black rounded-full"></div>
                </a>
            </div>
        </section>
    );
};

export default FranchiseBanner;