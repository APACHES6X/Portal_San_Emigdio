import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Eye, ArrowLeft, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { message, Spin, Popconfirm } from 'antd';
import { usePageTheme } from '../../hooks/usePageTheme';
import { audioService } from '../../services/audioService';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

interface AudioItem {
    id: string;
    title: string;
    description: string;
    url: string;
}

function AudiosDashboard() {
    const [audios, setAudios] = useState<AudioItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [modalLoading, setModalLoading] = useState(false);

    const navigate = useNavigate();
    usePageTheme('main-pages', 'pages-multimedia');

    useEffect(() => {
        loadAudios();
    }, []);

    const loadAudios = async () => {
        try {
            setLoading(true);
            const data = await audioService.getAll();
            const transformed = (data || []).map((a: any) => ({
                id: a.audioid?.toString() || a.id?.toString() || '',
                title: a.title || a.nombre || '',
                description: a.description || a.resumen || '',
                url: a.url || a.urlarchivo || ''
            }));
            setAudios(transformed);
        } catch (err) {
            console.error(err);
            message.error('Error al cargar audios');
        } finally {
            setLoading(false);
        }
    };

    const [showModal, setShowModal] = useState(false);
    const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('create');
    const [selectedAudio, setSelectedAudio] = useState<AudioItem | null>(null);
    const [formData, setFormData] = useState({ title: '', description: '', url: '' });

    const handleOpenModal = (mode: 'create' | 'edit' | 'view', audio?: AudioItem) => {
        setModalMode(mode);
        if (audio) {
            setSelectedAudio(audio);
            setFormData({ title: audio.title, description: audio.description, url: audio.url });
        } else {
            setFormData({ title: '', description: '', url: '' });
        }
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedAudio(null);
        setFormData({ title: '', description: '', url: '' });
    };

    const handleSubmit = async () => {
        if (!formData.title || !formData.url) {
            message.error('Por favor complete los campos requeridos');
            return;
        }

        setModalLoading(true);
        try {
            const payload: any = { title: formData.title, description: formData.description, url: formData.url };

            if (modalMode === 'create') {
                await audioService.create(payload);
                message.success('Audio creado exitosamente');
            } else if (modalMode === 'edit' && selectedAudio) {
                const id = parseInt(selectedAudio.id);
                await audioService.update(id, payload);
                message.success('Audio actualizado exitosamente');
            }

            await loadAudios();
            handleCloseModal();
        } catch (error) {
            console.error('Error:', error);
            message.error(modalMode === 'create' ? 'Error al crear el audio' : 'Error al actualizar el audio');
        } finally {
            setModalLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        try {
            const numId = parseInt(id);
            await audioService.delete(numId);
            await loadAudios();
            message.success('Audio eliminado exitosamente');
        } catch (error) {
            console.error('Error:', error);
            message.error('Error al eliminar el audio');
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

                        <h1 className="text-3xl font-bold text-gray-900">Audios</h1>

                        <button
                            onClick={() => handleOpenModal('create')}
                            className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
                        >
                            <Plus className="w-5 h-5 mr-2" />
                            Nuevo audio
                        </button>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-6 py-8">
                {audios.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">No hay audios disponibles.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-3 gap-6">
                        {audios.map((a) => (
                            <div
                                key={a.id}
                                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200"
                            >
                                <div className="p-6">
                                    <h2 className="text-xl font-bold text-gray-900 mb-4">{a.title}</h2>
                  
                                    <div className="space-y-3 mb-8">
                                        <div className="flex items-start">
                                            <span className="text-sm font-medium text-gray-500 w-32">Descripción:</span>
                                            <span className="text-sm text-gray-700 flex-1">{a.description}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <span className="text-sm font-medium text-gray-500 w-32">Ver:</span>
                                            <a className="text-sm text-blue-600 truncate flex-1" href={a.url} target="_blank" rel="noreferrer">Abrir audio</a>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => handleOpenModal('view', a)}
                                            className="flex-1 flex items-center justify-center px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                                        >
                                            <Eye className="w-4 h-4 mr-2" />
                                            Ver
                                        </button>
                                        <button
                                            onClick={() => handleOpenModal('edit', a)}
                                            className="p-2.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <Popconfirm
                                            title="¿Estás seguro de eliminar este audio?"
                                            description="Esta acción no se puede deshacer."
                                            onConfirm={() => handleDelete(a.id)}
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
                                {modalMode === 'create' && 'Nuevo Audio'}
                                {modalMode === 'edit' && 'Editar Audio'}
                                {modalMode === 'view' && 'Detalles del Audio'}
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
                                        <p className="text-gray-900 text-lg">{selectedAudio?.title}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-1">Descripción</label>
                                        <p className="text-gray-700">{selectedAudio?.description}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-1">Audio</label>
                                        <a className="text-blue-600" href={selectedAudio?.url} target="_blank" rel="noreferrer">Abrir audio</a>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-5">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Título *</label>
                                        <input
                                            type="text"
                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                                            placeholder="Ingrese el título del audio"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Descripción</label>
                                        <textarea
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                                            placeholder="Descripción del audio"
                                            rows={4}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">URL del audio *</label>
                                        <input
                                            type="text"
                                            value={formData.url}
                                            onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                                            placeholder="https://ejemplo.com/audio.mp3"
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

export default AudiosDashboard;