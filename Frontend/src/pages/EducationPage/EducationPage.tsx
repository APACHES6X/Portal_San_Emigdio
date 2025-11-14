import React, { useEffect, useState } from "react";
import Navbar from "../../components/layout/Navbar";
import { Carrusel, Destacadas } from "../../components/Card/Card";
import Button from "../../components/Button/Button";
import { usePageTheme } from "../../hooks/usePageTheme";
import { MaterialService } from "../../services/materialService";
import { MaterialEducativo } from "../../types/material";
import { message, Spin } from "antd";

import carrusel2 from '../../assets/images/carrusel/placeholder2.png';

function EducationPage() {
    usePageTheme('main-pages', 'pages-educacion');
    
    // Estado para materiales académicos
    const [materials, setMaterials] = useState<MaterialEducativo[]>([]);
    const [loadingMaterials, setLoadingMaterials] = useState(true);

    // Cargar materiales al montar el componente
    useEffect(() => {
        const loadMaterials = async () => {
            try {
                setLoadingMaterials(true);
                const data = await MaterialService.getAllMaterials();
                setMaterials(data);
            } catch (error) {
                console.error('Error al cargar materiales:', error);
                message.error('No se pudieron cargar los materiales académicos');
            } finally {
                setLoadingMaterials(false);
            }
        };

        loadMaterials();
    }, []);

    // Datos para Destacadas
    const noticiasDestacadas = [
        {
            id: 1,
            image: carrusel2,
            category: "Destacado",
            title: "Nuevo Programa Educativo para Escuelas",
            description: "Lanzamos nuestro programa educativo integral para instituciones educativas con visitas guiadas, material didáctico especializado y actividades interactivas diseñadas para diferentes niveles académicos. Un programa completo que busca conectar a los estudiantes con la naturaleza.",
            date: "15 de Diciembre, 2024",
        },
        {
            id: 2,
            image: "url",
            category: "Evento",
            title: "Conferencia Internacional de Conservación",
            description: "Participa en nuestra conferencia anual donde expertos mundialmente reconocidos compartirán las últimas investigaciones y estrategias para la conservación de ecosistemas. Incluye talleres prácticos y sesiones de networking.",
            date: "20 de Enero, 2025",
        },
        {
            id: 3,
            image: "url",
            category: "Logro",
            title: "Premio Nacional por Innovación Ambiental",
            description: "Hemos sido galardonados con el Premio Nacional de Innovación Ambiental por nuestro proyecto de reforestación urbana que ha transformado más de 50 hectáreas en la ciudad.",
            date: "5 de Noviembre, 2024",
        }
    ];

    // Datos para el Carrusel (mantenidos)
    const noticias = [
        {
            id: 1,
            image: carrusel2,
            category: "Educación",
            title: "Nuevo Programa Educativo",
            description: "Lanzamos nuestro programa educativo para escuelas con visitas guiadas y material didáctico especializado.",
            participants: "Publicado",
            people: "hace 2 días",
        },

        {
            id: 2,
            image: "url",
            category: "Capacitaciones",
            title: "Taller de Identificación de Aves Locales",
            description: "Curso teórico-práctico para aprender a identificar las principales especies de aves de nuestra región. Incluye salida de campo y guía de bolsillo.",
            participants: "Inscripciones abiertas",
            people: "Cupo limitado a 30 personas",
        },
        {
            id: 3,
            image: "url",
            category: "Material Académico",
            title: "Guías de Campo Actualizadas 2024",
            description: "Nueva edición de nuestras guías de campo con información actualizada sobre flora, fauna y ecosistemas locales. Disponible en formato digital e impreso.",
            participants: "Descarga gratuita",
            people: "Disponible en 3 idiomas",
        },
        {
            id: 4,
            image: "url",
            category: "Actividades",
            title: "Ruta Educativa para Niños: Descubriendo la Naturaleza",
            description: "Nueva ruta interactiva diseñada especialmente para niños de 5 a 12 años. Incluye estaciones educativas, juegos y actividades sensoriales.",
            participants: "Activo todos los fines de semana",
            people: "Ideal para familias",
        },
        {
            id: 5,
            image: "url",
            category: "Artículos Científicos",
            title: "Estudio sobre Conservación de Ecosistemas Acuáticos",
            description: "Investigación publicada en la revista Nature sobre estrategias efectivas para la conservación de humedales y cuerpos de agua en zonas urbanas.",
            participants: "Publicado en revista indexada",
            people: "Equipo de 8 investigadores",
        },
        {
            id: 6,
            image: "url",
            category: "Voluntariado",
            title: "Programa de Reforestación Comunitaria",
            description: "Únete a nuestro programa de voluntariado para la reforestación de áreas verdes urbanas. No se requiere experiencia previa.",
            participants: "Voluntarios necesarios",
            people: "Próxima jornada: 15 de enero",
        },
        {
            id: 7,
            image: "url",
            category: "Investigación",
            title: "Monitoreo de Especies en Peligro de Extinción",
            description: "Iniciamos proyecto de monitoreo continuo de especies endémicas en peligro de extinción usando tecnología de última generación.",
            participants: "Proyecto en ejecución",
            people: "Colaboración internacional",
        },   
    ];

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="main-content">
                <h1 className="secciones-main-title">Educación</h1>
                <p className="secciones-main-subtitle">
                    Últimas noticias, eventos y anuncios sobre nuestros programas y actividades.
                </p>

                <div className="flex justify-center gap-6 mt-20">
                    <Button label="Actividades" onClick={() => console.log('Actividades')} />
                    <Button label="Material Académico" onClick={() => console.log('Material Académico')} />
                    <Button label="Artículos Científicos" onClick={() => console.log('Artículos Científicos')} />
                    <Button label="Capacitaciones" onClick={() => console.log('Capacitaciones')} />

                </div>

                {/* SECCIÓN DESTACADAS - ARRIBA DEL CARRUSEL */}
                <h2 className="secciones-main-title">Actividad Destacadas</h2>
                <div>
                    <Destacadas destacadas={noticiasDestacadas} />
                </div>

                {/* SECCIÓN CARRUSEL - DEBAJO DE DESTACADAS */}
                <h2 className="secciones-main-title">Actividades</h2>
                <div>
                    <Carrusel cards={noticias} />
                </div>

                {/* SECCIÓN CARRUSEL - DEBAJO DE DESTACADAS */}
                <h2 className="secciones-main-title">Material Académico</h2>
                <div>
                    {loadingMaterials ? (
                        <div className="flex justify-center py-8">
                            <Spin size="large" tip="Cargando materiales académicos..." />
                        </div>
                    ) : materials.length > 0 ? (
                        <Carrusel cards={materials.map(material => ({
                            id: material.materialid,
                            image: material.urlarchivo || carrusel2,
                            category: material.tipo || "Material",
                            title: material.titulo,
                            description: material.descripcion || "Sin descripción",
                            participants: "Disponible",
                            people: "Material educativo",
                        }))} />
                    ) : (
                        <p className="text-center text-gray-500 py-8">
                            No hay materiales académicos disponibles en este momento.
                        </p>
                    )}
                </div>

                {/* SECCIÓN CARRUSEL - DEBAJO DE DESTACADAS */}
                <h2 className="secciones-main-title">Artículos Científicos</h2>
                <div>
                    <Carrusel cards={noticias} />
                </div>

                {/* SECCIÓN CARRUSEL - DEBAJO DE DESTACADAS */}
                <h2 className="secciones-main-title">Capacitaciones</h2>
                <div>
                    <Carrusel cards={noticias} />
                </div>

            </div>
        </div>
    );
}

export default EducationPage;