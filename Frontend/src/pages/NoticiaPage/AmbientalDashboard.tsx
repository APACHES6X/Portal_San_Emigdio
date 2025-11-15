import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Eye, ArrowLeft, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { message, Spin, Popconfirm } from 'antd';
import { usePageTheme } from '../../hooks/usePageTheme';
import { ambientalService } from '../../services/ambientalService';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

interface NoticiaAmbiental {
  id: string;
  titulo: string;
  contenido: string;
  autor: string;
}

function AmbientalDashboard() {
  const [noticias, setNoticias] = useState<NoticiaAmbiental[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalLoading, setModalLoading] = useState(false);

  const navigate = useNavigate();
  usePageTheme('main-pages', 'pages-noticias');

  useEffect(() => {
    loadNoticias();
  }, []);

  const loadNoticias = async () => {
    try {
      setLoading(true);
      const data = await ambientalService.getAll();
      const transformed = (data || []).map((n: any) => ({
        id: n.noticiaid?.toString() || n.id?.toString() || '',
        titulo: n.titulo || n.title || '',
        contenido: n.contenido || n.description || '',
        autor: n.autor || n.author || ''
      }));
      setNoticias(transformed);
    } catch (err) {
      console.error(err);
      message.error('Error al cargar noticias');
    } finally {
      setLoading(false);
    }
  };

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit' | 'view'>('create');
  const [selectedNoticia, setSelectedNoticia] = useState<NoticiaAmbiental | null>(null);
  const [formData, setFormData] = useState({ titulo: '', contenido: '', autor: '' });

  const handleOpenModal = (mode: 'create' | 'edit' | 'view', noticia?: NoticiaAmbiental) => {
    setModalMode(mode);
    if (noticia) {
      setSelectedNoticia(noticia);
      setFormData({ titulo: noticia.titulo, contenido: noticia.contenido, autor: noticia.autor });
    } else {
      setFormData({ titulo: '', contenido: '', autor: '' });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedNoticia(null);
    setFormData({ titulo: '', contenido: '', autor: '' });
  };

  const handleSubmit = async () => {
    if (!formData.titulo || !formData.contenido) {
      message.error('Por favor complete los campos requeridos');
      return;
    }

    setModalLoading(true);
    try {
      const payload: any = { titulo: formData.titulo, contenido: formData.contenido, autor: formData.autor };

      if (modalMode === 'create') {
        await ambientalService.create(payload);
        message.success('Noticia creada exitosamente');
      } else if (modalMode === 'edit' && selectedNoticia) {
        const id = parseInt(selectedNoticia.id);
        await ambientalService.update(id, payload);
        message.success('Noticia actualizada exitosamente');
      }

      await loadNoticias();
      handleCloseModal();
    } catch (error) {
      console.error('Error:', error);
      message.error(modalMode === 'create' ? 'Error al crear la noticia' : 'Error al actualizar la noticia');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const numId = parseInt(id);
      await ambientalService.delete(numId);
      await loadNoticias();
      message.success('Noticia eliminada exitosamente');
    } catch (error) {
      console.error('Error:', error);
      message.error('Error al eliminar la noticia');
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

            <h1 className="text-3xl font-bold text-gray-900">Noticias Ambientales</h1>

            <button
              onClick={() => handleOpenModal('create')}
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
            >
              <Plus className="w-5 h-5 mr-2" />
              Nueva noticia
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {noticias.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No hay noticias disponibles.</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {noticias.map((n) => (
              <div
                key={n.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200"
              >
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">{n.titulo}</h2>
                  
                  <div className="space-y-3 mb-8">
                    <div className="flex items-start">
                      <span className="text-sm font-medium text-gray-500 w-32">Contenido:</span>
                      <span className="text-sm text-gray-700 flex-1 line-clamp-3">{n.contenido}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-500 w-32">Autor:</span>
                      <span className="text-sm text-gray-700 flex-1">{n.autor}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenModal('view', n)}
                      className="flex-1 flex items-center justify-center px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Ver
                    </button>
                    <button
                      onClick={() => handleOpenModal('edit', n)}
                      className="p-2.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <Popconfirm
                      title="¿Estás seguro de eliminar esta noticia?"
                      description="Esta acción no se puede deshacer."
                      onConfirm={() => handleDelete(n.id)}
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
                {modalMode === 'create' && 'Nueva Noticia'}
                {modalMode === 'edit' && 'Editar Noticia'}
                {modalMode === 'view' && 'Detalles de la Noticia'}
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
                    <p className="text-gray-900 text-lg">{selectedNoticia?.titulo}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Contenido</label>
                    <p className="text-gray-700">{selectedNoticia?.contenido}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Autor</label>
                    <p className="text-gray-700">{selectedNoticia?.autor}</p>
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
                      placeholder="Ingrese el título de la noticia"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Contenido *</label>
                    <textarea
                      value={formData.contenido}
                      onChange={(e) => setFormData({ ...formData, contenido: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Contenido de la noticia"
                      rows={6}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Autor</label>
                    <input
                      type="text"
                      value={formData.autor}
                      onChange={(e) => setFormData({ ...formData, autor: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                      placeholder="Nombre del autor"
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

export default AmbientalDashboard;