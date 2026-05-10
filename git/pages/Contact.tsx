import React from 'react';
import Footer from '../components/Footer';
import AnimatedWords from '../components/AnimatedWords';
import SEO from '../components/SEO';
import Breadcrumb from '../components/Breadcrumb';

const Contact: React.FC = () => {
    return (
        <div className="bg-white text-black">
            <SEO
                title="Contacto - Hablemos de tu Proyecto"
                description="Contacta a Luminia para iniciar tu próximo proyecto. Estamos listos para ayudarte a construir una marca más fuerte con nuestras soluciones de marketing digital e IA."
                keywords="contacto, agendar consulta, información, proyectos, marketing digital, IA"
            />
            <div className="container mx-auto px-6 pt-32 pb-20 min-h-screen">
                <Breadcrumb
                    crumbs={[{ label: 'Inicio', path: '/' }, { label: 'Contacto' }]}
                    className="mb-12 text-center"
                />
                <AnimatedWords 
                    as="h1" 
                    text="Hablemos" 
                    className="text-4xl md:text-6xl font-medium text-center mb-4" 
                />
                <AnimatedWords
                    as="p"
                    text="Cuéntanos sobre tu proyecto. Estamos listos para ayudarte a construir una marca más fuerte y alcanzar tus objetivos."
                    className="text-lg md:text-xl text-gray-600 text-center max-w-3xl mx-auto mb-24"
                />
                
                <div className="max-w-3xl mx-auto">
                    <form 
                        name="contact" 
                        method="POST" 
                        data-netlify="true"
                        className="contact-form"
                    >
                        <input type="hidden" name="form-name" value="contact" />

                        <div className="form-group">
                            <input type="text" id="name" name="name" className="form-input" placeholder=" " required />
                            <label htmlFor="name" className="form-label">Nombre</label>
                        </div>

                        <div className="form-group">
                            <input type="email" id="email" name="email" className="form-input" placeholder=" " required />
                            <label htmlFor="email" className="form-label">Email</label>
                        </div>
                        
                        <div className="form-group">
                            <input type="text" id="subject" name="subject" className="form-input" placeholder=" " required />
                            <label htmlFor="subject" className="form-label">Asunto</label>
                        </div>

                        <div className="form-group">
                            <textarea id="message" name="message" className="form-input" placeholder=" " rows={4} required></textarea>
                            <label htmlFor="message" className="form-label">Mensaje</label>
                        </div>

                        <div className="text-right mt-12">
                            <button type="submit" className="submit-button">
                                Enviar Mensaje
                                <span className="arrow">→</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Contact;