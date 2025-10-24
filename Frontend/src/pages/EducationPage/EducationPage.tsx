import React, { useEffect } from "react";
import Navbar from "../../components/layout/Navbar";
import Button from "../../components/Button/Button";

function EducationPage() {
    useEffect(() => {
        // Asegurar que la clase se añade al body cuando la página está montada
        document.body.classList.add('page-educacion');
        return () => document.body.classList.remove('page-educacion');
    }, []);

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="w-full py-24">
                <h1 className="text-4xl font-bold mb-6 text-center pt-8">Educación</h1>
                <p className="text-lg text-center text-gray-700 px-4 mb-16">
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