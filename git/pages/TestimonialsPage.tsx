import React from 'react';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';
import ImageHero from '../components/ImageHero';
import Breadcrumb from '../components/Breadcrumb';
import SEO from '../components/SEO';

const TestimonialsPage: React.FC = () => {
    return (
        <div className="bg-white text-black font-sans antialiased">
            <SEO
                title="Testimonios de Clientes"
                description="Descubre lo que nuestros clientes dicen sobre nosotros. Casos de éxito y experiencias de colaboración con Luminia en branding, web y IA."
                keywords="testimonios, opiniones de clientes, casos de éxito, reputación, satisfacción del cliente"
            />
            <ImageHero 
                imageUrl="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                title="Testimonios"
            />
            <div className="bg-gray-50 pt-20">
                <div className="max-w-7xl mx-auto px-6">
                    <Breadcrumb crumbs={[{ label: 'Inicio', path: '/' }, { label: 'Testimonios' }]} />
                </div>
            </div>
            <Testimonials noTopPadding />
            <Footer />
        </div>
    );
};

export default TestimonialsPage;