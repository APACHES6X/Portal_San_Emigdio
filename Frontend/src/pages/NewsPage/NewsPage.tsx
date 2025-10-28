import React from "react";
import Navbar from "../../components/layout/Navbar";
import Button from "../../components/Button/Button";
import { usePageTheme } from "../../hooks/usePageTheme";

function NewsPage() {
    usePageTheme('main-pages', 'pages-news');

    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="main-content">
                <h1 className="secciones-main-title">Noticias</h1>
                <p className="secciones-main-subtitle">
                    Programas y recursos para aprender, inspirar y actuar por la naturaleza.
                </p>
            </div>
        </div>
    );
}

export default NewsPage;

