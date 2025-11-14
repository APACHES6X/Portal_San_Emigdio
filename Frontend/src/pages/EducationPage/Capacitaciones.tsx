import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Eye, ArrowLeft, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { message, Spin, Popconfirm } from 'antd';
import { usePageTheme } from '../../hooks/usePageTheme';
import { trainingService } from '../../services/trainingService';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { Training } from '../../types/education';

interface Cap {
    id: string;
    title: string;
    description: string;
    instructor: string;
    type: string;
}

export default function Capacitaciones() {
    const [capacitaciones, setCapacitaciones] = useState<Cap[]>([]);
    const [loading, setLoading] = useState(true);
    const [modalLoading, setModalLoading] = useState(false);

    const navigate = useNavigate();
    usePageTheme('main-pages', 'pages-educacion');

    useEffect(() => {
        loadCapacitaciones();
    }, []);

    const loadCapacitaciones = async () => {
        try {
            setLoading(true);
            const data = await trainingService.getAll();
            const transformed = (data || []).map((t: Training) => ({
                id: t.id.toString(),
                title: t.title || '',
                description: t.description || '',
                instructor: t.instructor || '',
                type: t.type || ''
            }));
            setCapacitaciones(transformed);
        } catch (err) {
            console.error(err);
            message.error('Error al cargar capacitaciones');
        } finally {
            setLoading(false);
        }
    };

    const [showModal, setShowModal] = useState(false);
    const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('create');
    const [selectedCap, setSelectedCap] = useState<Cap | null>(null);
    const [formData, setFormData] = useState({ title: '', description: '', instructor: '', type: '' });

    const handleOpenModal = (mode: 'create' | 'edit' | 'view', cap?: Cap) => {
        setModalMode(mode);
        if (cap) {
            setSelectedCap(cap);
            setFormData({ title: cap.title, description: cap.description, instructor: cap.instructor, type: cap.type });
        } else {
            setFormData({ title: '', description: '', instructor: '', type: '' });
        }
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedCap(null);
        setFormData({ title: '', description: '', instructor: '', type: '' });
    };

    const handleSubmit = async () => {
        if (!formData.title || !formData.description) {
            message.error('Por favor complete todos los campos');
            return;
        }

        setModalLoading(true);
        try {
            const payload: any = {
                title: formData.title,
                description: formData.description,
                instructor: formData.instructor,
                type: formData.type
            };

            if (modalMode === 'create') {
                await trainingService.create(payload);
                message.success('Capacitación creada exitosamente');
            } else if (modalMode === 'edit' && selectedCap) {
                const id = parseInt(selectedCap.id);
                await trainingService.update(id, payload);
                message.success('Capacitación actualizada exitosamente');
            }

            await loadCapacitaciones();
            handleCloseModal();
        } catch (error) {
            console.error('Error:', error);
            message.error(modalMode === 'create' ? 'Error al crear la capacitación' : 'Error al actualizar la capacitación');
        } finally {
            setModalLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        try {
            const numId = parseInt(id);
            await trainingService.delete(numId);
            await loadCapacitaciones();
            message.success('Capacitación eliminada exitosamente');
        } catch (error) {
            console.error('Error:', error);
            message.error('Error al eliminar la capacitación');
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <div className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex justify-between items-center">
                        <button 
                            onClick={() => navigate('/dashboard')}
                            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors">
                            <ArrowLeft className="w-5 h-5 mr-2" />
                            <span className="text-sm font-medium">Volver al dashboard</span>
                        </button>

                        <h1 className="text-3xl font-bold text-gray-900">Capacitaciones</h1>

                        <button
                            onClick={() => handleOpenModal('create')}
                            className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
                        >
                            <Plus className="w-5 h-5 mr-2" />
                            Nueva capacitación
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-8">
                {capacitaciones.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">No hay capacitaciones disponibles.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-3 gap-6">
                        {capacitaciones.map((cap) => (
                            <div
                                key={cap.id}
                                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200"
                            >
                                <div className="p-6">
                                    <h2 className="text-xl font-bold text-gray-900 mb-4">{cap.title}</h2>

                                    <div className="space-y-3 mb-8">
                                        <div className="flex items-start">
                                            <span className="text-sm font-medium text-gray-500 w-32">Descripción:</span>
                                            <span className="text-sm text-gray-700 flex-1">{cap.description}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <span className="text-sm font-medium text-gray-500 w-32">Instructor:</span>
                                            <span className="text-sm text-gray-700 flex-1">{cap.instructor}</span>
                                        </div>
                                        <div className="flex items-center">
                                            <span className="text-sm font-medium text-gray-500 w-32">Tipo:</span>
                                            <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">{cap.type}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => handleOpenModal('view', cap)}
                                            className="flex-1 flex items-center justify-center px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                                        >
                                            <Eye className="w-4 h-4 mr-2" />
                                            Ver
                                        </button>
                                        <button
                                            onClick={() => handleOpenModal('edit', cap)}
                                            className="p-2.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <Popconfirm
                                            title="¿Estás seguro de eliminar esta capacitación?"
                                            description="Esta acción no se puede deshacer."
                                            onConfirm={() => handleDelete(cap.id)}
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

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center rounded-t-2xl">
                            <h2 className="text-2xl font-bold text-gray-900">
                                {modalMode === 'create' && 'Nueva Capacitación'}
                                {modalMode === 'edit' && 'Editar Capacitación'}
                                {modalMode === 'view' && 'Detalles de la Capacitación'}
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
                                        <p className="text-gray-900 text-lg">{selectedCap?.title}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-1">Descripción</label>
                                        <p className="text-gray-700">{selectedCap?.description}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-1">Instructor</label>
                                        <p className="text-gray-700">{selectedCap?.instructor}</p>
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
                                            placeholder="Ingrese el título"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Descripción *</label>
                                        <textarea
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                                            placeholder="Descripción"
                                            rows={4}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Instructor</label>
                                        <input
                                            type="text"
                                            value={formData.instructor}
                                            onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                                            placeholder="Nombre del instructor"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">Tipo</label>
                                        <select
                                            value={formData.type}
                                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                                        >
                                            <option value="">Seleccione un tipo</option>
                                            <option value="Video">Video</option>
                                            <option value="Galería">Galería</option>
                                        </select>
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