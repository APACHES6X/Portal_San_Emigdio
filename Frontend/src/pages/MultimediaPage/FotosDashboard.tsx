import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Eye, ArrowLeft, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { message, Spin, Popconfirm } from 'antd';
import { usePageTheme } from '../../hooks/usePageTheme';
import { fotoService } from '../../services/fotoService';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

interface FotoItem {
  id: string;
  title: string;
  description: string;
  url: string;
}

const FotosPage: React.FC = () => {
  const [fotos, setFotos] = useState<FotoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalLoading, setModalLoading] = useState(false);

  const navigate = useNavigate();
  usePageTheme('main-pages', 'pages-multimedia');

  useEffect(() => {
    loadFotos();
  }, []);

  const loadFotos = async () => {
    try {
      setLoading(true);
      const data = await fotoService.getAll();
      const transformed = (data || []).map((p: any) => ({
        id: p.photoid?.toString() || p.id?.toString() || '',
        title: p.title || p.nombre || '',
        description: p.description || p.resumen || '',
        url: p.url || p.urlarchivo || ''
      }));
      setFotos(transformed);
    } catch (err) {
      console.error(err);
      message.error('Error al cargar fotos');
    } finally {
      setLoading(false);
    }
  };

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('create');
  const [selectedFoto, setSelectedFoto] = useState<FotoItem | null>(null);
  const [formData, setFormData] = useState({ title: '', description: '', url: '' });

  const handleOpenModal = (mode: 'create' | 'edit' | 'view', foto?: FotoItem) => {
    setModalMode(mode);
    if (foto) {
      setSelectedFoto(foto);
      setFormData({ title: foto.title, description: foto.description, url: foto.url });
    } else {
      setFormData({ title: '', description: '', url: '' });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedFoto(null);
    setFormData({ title: '', description: '', url: '' });
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.url) {
      message.error('Por favor complete los campos requeridos');
      return;
    }

    setModalLoading(true);
    try {
      const payload: any = {
        title: formData.title,
        description: formData.description,
        url: formData.url
      };

      if (modalMode === 'create') {
        await fotoService.create(payload);
        message.success('Foto creada exitosamente');
      } else if (modalMode === 'edit' && selectedFoto) {
        const id = parseInt(selectedFoto.id);
        await fotoService.update(id, payload);
        message.success('Foto actualizada exitosamente');
      }

      await loadFotos();
      handleCloseModal();
    } catch (error) {
      console.error('Error:', error);
      message.error(modalMode === 'create' ? 'Error al crear la foto' : 'Error al actualizar la foto');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const numId = parseInt(id);
      await fotoService.delete(numId);
      await loadFotos();
      message.success('Foto eliminada exitosamente');
    } catch (error) {
      console.error('Error:', error);
      message.error('Error al eliminar la foto');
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

            <h1 className="text-3xl font-bold text-gray-900">Fotos</h1>

            <button
              onClick={() => handleOpenModal('create')}
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
            >
              <Plus className="w-5 h-5 mr-2" />
              Nueva foto
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {fotos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No hay fotos disponibles.</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {fotos.map((f) => (
              <div
                key={f.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200"
              >
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">{f.title}</h2>
                  
                  <div className="space-y-3 mb-8">
                    <div className="flex items-start">
                      <span className="text-sm font-medium text-gray-500 w-32">Descripción:</span>
                      <span className="text-sm text-gray-700 flex-1">{f.description}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-500 w-32">Ver:</span>
                      <a className="text-sm text-blue-600 truncate flex-1" href={f.url} target="_blank" rel="noreferrer">Abrir foto</a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenModal('view', f)}
                      className="flex-1 flex items-center justify-center px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Ver
                    </button>
                    <button
                      onClick={() => handleOpenModal('edit', f)}
                      className="p-2.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <Popconfirm
                      title="¿Estás seguro de eliminar esta foto?"
                      description="Esta acción no se puede deshacer."
                      onConfirm={() => handleDelete(f.id)}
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
                {modalMode === 'create' && 'Nueva Foto'}
                {modalMode === 'edit' && 'Editar Foto'}
                {modalMode === 'view' && 'Detalles de la Foto'}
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
                    <p className="text-gray-900 text-lg">{selectedFoto?.title}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Descripción</label>
                    <p className="text-gray-700">{selectedFoto?.description}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Foto</label>
                    <a className="text-blue-600" href={selectedFoto?.url} target="_blank" rel="noreferrer">Abrir foto</a>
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
                      placeholder="Ingrese el título de la foto"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Descripción</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Descripción de la foto"
                      rows={4}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">URL / Nombre del archivo *</label>
                    <input
                      type="text"
                      value={formData.url}
                      onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      placeholder="https://ejemplo.com/foto.jpg"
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
};

export default FotosPage;