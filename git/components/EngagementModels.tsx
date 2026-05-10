import React from 'react';

const ArrowIcon = () => (
    <svg className="w-8 h-8" viewBox="0 0 61 62" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M27.504 45.0836C27.3881 45.0832 27.2745 45.0507 27.176 44.9896C27.0775 44.9285 26.9979 44.8412 26.9461 44.7376C26.8942 44.6339 26.8722 44.5178 26.8824 44.4024C26.8927 44.2869 26.9347 44.1766 27.004 44.0836L36.731 31.0056L27.001 17.9276C26.9494 17.8617 26.9116 17.7862 26.8896 17.7055C26.8677 17.6248 26.8621 17.5405 26.8733 17.4576C26.8844 17.3746 26.912 17.2948 26.9545 17.2227C26.997 17.1507 27.0534 17.0878 27.1206 17.0379C27.1877 16.988 27.2641 16.952 27.3454 16.9321C27.4266 16.9122 27.511 16.9087 27.5936 16.9219C27.6762 16.9351 27.7554 16.9647 27.8264 17.009C27.8973 17.0532 27.9588 17.1112 28.007 17.1796L38.291 31.0056L28.007 44.8306C27.9491 44.9088 27.8737 44.9723 27.7869 45.0163C27.7001 45.0602 27.6043 45.0833 27.507 45.0836" />
        <path d="M30.266 61.2703C24.2799 61.2705 18.4281 59.4956 13.4508 56.17C8.4734 52.8444 4.59398 48.1175 2.30309 42.5871C0.0122044 37.0566 -0.587247 30.9711 0.580541 25.0999C1.74833 19.2288 4.63091 13.8358 8.86374 9.603C13.0966 5.37017 18.4896 2.48759 24.3607 1.3198C30.2318 0.15201 36.3174 0.751462 41.8478 3.04235C47.3782 5.33323 52.1051 9.21266 55.4307 14.19C58.7563 19.1674 60.5312 25.0192 60.531 31.0053C60.5218 39.0292 57.3302 46.7219 51.6564 52.3957C45.9826 58.0694 38.29 61.261 30.266 61.2703ZM30.266 1.99329C24.528 1.9931 18.9187 3.69445 14.1476 6.88221C9.37643 10.07 5.65773 14.601 3.46173 19.9022C1.26573 25.2034 0.691051 31.0368 1.81037 36.6646C2.92969 42.2925 5.69274 47.462 9.7501 51.5195C13.8075 55.577 18.9769 58.3403 24.6047 59.4598C30.2325 60.5793 36.0659 60.0048 41.3672 57.809C46.6685 55.6132 51.1996 51.8946 54.3876 47.1236C57.5755 42.3526 59.277 36.7434 59.277 31.0053C59.2683 23.3137 56.209 15.9396 50.7703 10.5007C45.3316 5.06183 37.9576 2.00229 30.266 1.99329Z" />
    </svg>
);

const EngagementCard: React.FC<{title: string, children: React.ReactNode}> = ({ title, children }) => (
    <div className="relative p-8 md:p-12 group">
        {/* Animated Borders */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gray-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-elegant origin-left" />
        <div className="absolute top-0 right-0 w-[1px] h-full bg-gray-300 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 ease-elegant origin-top delay-150" />
        <div className="absolute bottom-0 right-0 w-full h-[1px] bg-gray-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-elegant origin-right delay-300" />
        <div className="absolute bottom-0 left-0 w-[1px] h-full bg-gray-300 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 ease-elegant origin-bottom delay-[450ms]" />

        <h3 className="text-2xl md:text-3xl font-normal mb-4">{title}</h3>
        <p className="text-xl md:text-2xl text-gray-700 mb-8">{children}</p>
        <a href="https://scheduler.zoom.us/-alfa-charlie/book-a-call" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-black group/link">
            <div className="w-20 h-20 text-black group-hover/link:bg-black group-hover/link:text-white transition-colors duration-300 rounded-full border border-gray-300 flex items-center justify-center">
                <ArrowIcon />
            </div>
            <span className="text-lg font-normal tracking-wider uppercase underline-offset-4 group-hover/link:underline">Agenda una llamada</span>
        </a>
    </div>
);

const EngagementModels: React.FC = () => {
    return (
        <section className="py-20 md:pt-20 md:pb-28 px-6">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-5xl md:text-7xl font-light mb-16">Dos modelos de colaboración:</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <EngagementCard title="Por proyecto (tarifa fija)">
                        Grandes proyectos de diseño como talleres de estrategia de marca, desarrollo integral de identidad de marca y sitios web que sientan las bases para el éxito de tu marca.
                    </EngagementCard>
                    <EngagementCard title="Soporte de marca continuo (tarifa mensual)">
                        Nos convertimos en una extensión de tu equipo, brindando soporte creativo continuo para todo, desde presentaciones y packaging hasta el mantenimiento del sitio web.
                    </EngagementCard>
                </div>
            </div>
        </section>
    );
};

export default EngagementModels;