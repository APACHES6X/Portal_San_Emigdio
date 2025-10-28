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

                <div className="flex justify-center gap-6 mt-20">

                    
            
                    <Button label="Actividades" onClick={() => console.log('Actividades')} />

                    <Button label="Material Académico" onClick={() => console.log('Material Académico')} />

                    <Button label="Artículos Científicos" onClick={() => console.log('Material Académico')} />

                    <Button label="Capacitaciones" onClick={() => console.log('Capacitaciones')} />

                </div>
            </div>
        </div>
    );
}

export default EducationPage;