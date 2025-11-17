export interface Article {
    articuloid: number;
    titulo: string;
    resumen: string | null;
    palabrasclave: string | null;
    revista: string | null;
    fechasubida: string;
    urlarchivo: string | null;
    tipoarchivo: string | null;
    estado: 'Pendiente' | 'Aprobado' | 'Rechazado';
}

export interface ArticleFormData extends Omit<Article, 'articuloid' | 'fechasubida'> {
    file?: File;
}