import React, { useEffect } from "react";
import Navbar from "../../components/layout/Navbar";

function EducationPage() {
    useEffect(() => {
        // Asegurar que la clase se añade al body cuando la página está montada
        document.body.classList.add('page-educacion');
        return () => document.body.classList.remove('page-educacion');
    }, []);

    return (
        <div>
            <Navbar />
            <h1 className="text-4xl font-bold mb-4 text-center py-24">Educación Ambiental</h1> 
            <p className="text-2xl font-bold text-center">Programas y recursos para aprender, inspirar y actuar por la naturaleza.</p>
        </div>
        
    );
}

export default EducationPage;