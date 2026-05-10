import React from 'react';
import ScrollAnimator from './ScrollAnimator';

const WomanKindCallout: React.FC = () => {
    // Note: handleNavClick is not needed here as this is a placeholder and not a real page.
    // If it were a real page, we would use the navigate event.

    return (
        <section className="py-20 md:pt-20 md:pb-28 px-6 bg-gray-50">
            <ScrollAnimator>
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
                    <div className="md:col-span-1">
                        <h3 className="text-4xl font-bold">Luminia</h3>
                    </div>
                    <div className="md:col-span-2">
                        <p className="text-2xl md:text-3xl !leading-snug">
                            Apoyamos a startups en sus primeras etapas. <a href="contacto" className="underline hover:opacity-70">Contáctenos</a>, y descubre nuestra iniciativa dedicada a impulsar a nuevas empresas visionarias que apuestan por la innovación..
                        </p>
                    </div>
                </div>
            </ScrollAnimator>
        </section>
    );
};

export default WomanKindCallout;