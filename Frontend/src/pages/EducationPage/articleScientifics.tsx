import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Eye, ArrowLeft, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { message, Spin, Popconfirm } from 'antd';
import { usePageTheme } from '../../hooks/usePageTheme';
import { articleService } from '../../services/articleService';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { Article } from '../../types/article';

interface Art {
    id: string;
    titulo: string;
    resumen: string | null;
    palabrasclave: string | null;
    revista: string | null;
    tipoarchivo: string | null;
    archivo: string | null;
    estado?: string;
}

export default function ArticleScientifics() {
    const [articulos, setArticulos] = useState<Art[]>([]);
    const [loading, setLoading] = useState(true);
    const [modalLoading, setModalLoading] = useState(false);

    const navigate = useNavigate();
    usePageTheme('main-pages', 'pages-educacion');

    useEffect(() => {
        loadArticulos();
    }, []);

    const loadArticulos = async () => {
        try {
            setLoading(true);
            const data = await articleService.getAll();
            const transformed = (data || []).map((a: any) => ({
                id: a.articuloid?.toString() || a.id?.toString() || '',
                titulo: a.titulo || '',
                resumen: a.resumen || '',
                palabrasclave: a.palabrasclave || '',
                revista: a.revista || '',
                tipoarchivo: a.tipoarchivo || '',
                archivo: a.urlarchivo || '',
                estado: a.estado || ''
            }));
            setArticulos(transformed);
        } catch (err) {
            console.error(err);
            message.error('Error al cargar artículos');
        } finally {
            setLoading(false);
        }
    };

    const [showModal, setShowModal] = useState(false);
    const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('create');
    const [selectedArticulo, setSelectedArticulo] = useState<Art | null>(null);
    const [formData, setFormData] = useState({
        titulo: '',
        resumen: '',
        palabrasclave: '',
        revista: '',
        tipoarchivo: '',
        archivo: ''
    });

    const handleOpenModal = (mode: 'create' | 'edit' | 'view', articulo?: Art) => {
        setModalMode(mode);
        if (articulo) {
            setSelectedArticulo(articulo);
            setFormData({
                titulo: articulo.titulo,
                resumen: articulo.resumen || '',
                palabrasclave: articulo.palabrasclave || '',
                revista: articulo.revista || '',
                tipoarchivo: articulo.tipoarchivo || '',
                archivo: articulo.archivo || ''
            });
        } else {
            setFormData({ titulo: '', resumen: '', palabrasclave: '', revista: '', tipoarchivo: '', archivo: '' });
        }
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedArticulo(null);
        setFormData({ titulo: '', resumen: '', palabrasclave: '', revista: '', tipoarchivo: '', archivo: '' });
    };

    const handleSubmit = async () => {
        if (!formData.titulo || !formData.resumen) {
            message.error('Por favor complete los campos requeridos');
            return;
        }

        setModalLoading(true);
        try {
            const payload: any = {
                titulo: formData.titulo,
                resumen: formData.resumen,
                palabrasclave: formData.palabrasclave,
                revista: formData.revista,
                tipoarchivo: formData.tipoarchivo,
                urlarchivo: formData.archivo
            };

            if (modalMode === 'create') {
                await articleService.create(payload);
                message.success('Artículo creado exitosamente');
            } else if (modalMode === 'edit' && selectedArticulo) {
                const id = parseInt(selectedArticulo.id);
                await articleService.update(id, payload);
                message.success('Artículo actualizado exitosamente');
            }

            await loadArticulos();
            handleCloseModal();
        } catch (error) {
            console.error('Error:', error);
            message.error(modalMode === 'create' ? 'Error al crear el artículo' : 'Error al actualizar el artículo');
        } finally {
            setModalLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        try {
            const numId = parseInt(id);
            await articleService.delete(numId);
            await loadArticulos();
            message.success('Artículo eliminado exitosamente');
        } catch (error) {
            console.error('Error:', error);
            message.error('Error al eliminar el artículo');
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Header */}
            <div className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex justify-between items-center">
                        <button 
                            onClick={() => navigate('/dashboard')}
                            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors">
                            <ArrowLeft className="w-5 h-5 mr-2" />
                            <span className="text-sm font-medium">Volver al dashboard</span>
                        </button>
            
                        <h1 className="text-3xl font-bold text-gray-900">Artículos Científicos</h1>
            
                        <button
                            onClick={() => handleOpenModal('create')}
                            className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
                        >
                            <Plus className="w-5 h-5 mr-2" />
                            Nuevo artículo
                        </button>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-6 py-8">
                {articulos.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">No hay artículos disponibles.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-3 gap-6">
                        {articulos.map((art) => (
                            <div
                                key={art.id}
                                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200"
                            >
                                <div className="p-6">
                                    <h2 className="text-xl font-bold text-gray-900 mb-4">{art.titulo}</h2>
                  
                                    <div className="space-y-3 mb-8">
                                        <div className="flex items-start">
                                            <span className="text-sm font-medium text-gray-500 w-32">Resumen:</span>
                                            <span className="text-sm text-gray-700 flex-1">{art.resumen}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <span className="text-sm font-medium text-gray-500 w-32">Revista:</span>
                                            <span className="text-sm text-gray-700 flex-1">{art.revista}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <span className="text-sm font-medium text-gray-500 w-32">Estado:</span>
                                            <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">{art.estado}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => handleOpenModal('view', art)}
                                            className="flex-1 flex items-center justify-center px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                                        >
                                            <Eye className="w-4 h-4 mr-2" />
                                            Ver
                                        </button>
                                        <button
                                            onClick={() => handleOpenModal('edit', art)}
                                            className="p-2.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <Popconfirm
                                            title="¿Estás seguro de eliminar este artículo?"
                                            description="Esta acción no se puede deshacer."
                                            onConfirm={() => handleDelete(art.id)}
                                            okText="Sí"
                                            cancelText="No"
                                        >
                                            <button
                                                className="p-2.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                                                title="Eliminar"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </Popconfirm>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center rounded-t-2xl">
                            <h2 className="text-2xl font-bold text-gray-900">
                                {modalMode === 'create' && 'Nuevo Artículo'}
                                {modalMode === 'edit' && 'Editar Artículo'}
                                {modalMode === 'view' && 'Detalles del Artículo'}
                            </h2>
                            <button
                                onClick={handleCloseModal}
                                className="text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="p-6">
                            {modalMode === 'view' ? (
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-1">Título</label>
                                        <p className="text-gray-900 text-lg">{selectedArticulo?.titulo}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-1">Resumen</label>
                                        <p className="text-gray-700">{selectedArticulo?.resumen}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-1">Revista</label>
                                        <p className="text-gray-700">{selectedArticulo?.revista}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-1">Archivo</label>
                                        <p className="text-gray-700">{selectedArticulo?.archivo}</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-5">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Título *</label>
                                        <input
                                            type="text"
                                            value={formData.titulo}
                                            onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                                            placeholder="Ingrese el título del artículo"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Resumen *</label>
                                        <textarea
                                            value={formData.resumen}
                                            onChange={(e) => setFormData({ ...formData, resumen: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                                            placeholder="Resumen del artículo"
                                            rows={4}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Revista</label>
                                        <input
                                            type="text"
                                            value={formData.revista}
                                            onChange={(e) => setFormData({ ...formData, revista: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                                            placeholder="Nombre de la revista"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Palabras clave</label>
                                        <input
                                            type="text"
                                            value={formData.palabrasclave}
                                            onChange={(e) => setFormData({ ...formData, palabrasclave: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                                            placeholder="palabra1, palabra2"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Tipo de archivo</label>
                                        <select
                                            value={formData.tipoarchivo}
                                            onChange={(e) => setFormData({ ...formData, tipoarchivo: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                                        >
                                            <option value="">Seleccione un tipo</option>
                                            <option value="PDF">PDF</option>
                                            <option value="DOCX">DOCX</option>
                                            <option value="HTML">HTML</option>
                                            <option value="Otro">Otro</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">URL / Nombre del archivo</label>
                                        <input
                                            type="text"
                                            value={formData.archivo}
                                            onChange={(e) => setFormData({ ...formData, archivo: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                                            placeholder="https://ejemplo.com/articulo.pdf"
                                        />
                                    </div>

                                    <div className="flex gap-3 pt-4">
                                        <button
                                            onClick={handleCloseModal}
                                            className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                                        >
                                            Cancelar
                                        </button>
                                        <button
                                            onClick={handleSubmit}
                                            disabled={modalLoading}
                                            className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {modalLoading ? 'Guardando...' : (modalMode === 'create' ? 'Crear' : 'Guardar Cambios')}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}