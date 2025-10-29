import React from "react";
import Navbar from "../../components/layout/Navbar";
import Button from "../../components/Button/Button";
import { usePageTheme } from "../../hooks/usePageTheme";

function EducationPage() {
    usePageTheme('main-pages', 'pages-educacion');

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="main-content">
                <h1 className="secciones-main-title">Educación</h1>
                <p className="secciones-main-subtitle">
                    Programas y recursos para aprender, inspirar y actuar por la naturaleza.
                </p>

                <div className="section-buttons">

                        
                    <div className="section-button">
                        <Button label="Actividades" onClick={() => console.log('Actividades')} />
                    </div>

                    <div className="section-button">
                        <Button label="Material Académico" onClick={() => console.log('Material Académico')} />
                    </div>

                    <div className="section-button">
                        <Button label="Artículos Científicos" onClick={() => console.log('Material Académico')} />
                    </div>

                    <div className="section-button">
                        <Button label="Capacitaciones" onClick={() => console.log('Capacitaciones')} />
                    </div>

                    </div>
            </div>

            <h1 className="secciones-main-title">Educación Destacada</h1>
            
            </div>
    );
}

export default EducationPage;