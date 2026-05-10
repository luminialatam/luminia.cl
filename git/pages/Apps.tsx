import React from 'react';
import PraxismarketingContent from '../components/PraxismarketingContent';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import ServicesHighlight from '../components/ServicesHighlight';

const Apps: React.FC = () => {
    return (
        <div className="bg-white text-black">
            <SEO
              title="Soluciones Digitales y Apps a Medida"
              description="Potenciamos la presencia online de empresas líderes con estrategias de marketing digital, SEO, desarrollo de aplicaciones y soluciones a medida."
              keywords="soluciones digitales, desarrollo de apps, marketing digital, SEO, crecimiento empresarial, transformación digital"
            />
            <PraxismarketingContent />
            <ServicesHighlight />
            <Footer />
        </div>
    );
};

export default Apps;